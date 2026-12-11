using System.Collections.Concurrent;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.RateLimiting;

var builder = WebApplication.CreateBuilder(args);
builder.Logging.ClearProviders();
builder.Logging.AddSimpleConsole(o => { o.SingleLine = true; o.TimestampFormat = "yyyy-MM-ddTHH:mm:ssZ "; });
builder.Logging.SetMinimumLevel(LogLevel.Information);

var options = StorefrontOptions.FromEnvironment();
builder.WebHost.UseUrls(options.ListenUrl);
builder.WebHost.ConfigureKestrel(k =>
{
    k.AddServerHeader = false;
    k.Limits.MaxRequestBodySize = 64 * 1024;
    k.Limits.RequestHeadersTimeout = TimeSpan.FromSeconds(10);
});

builder.Services.ConfigureHttpJsonOptions(j =>
{
    j.SerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.SnakeCaseLower;
    j.SerializerOptions.UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow;
});

builder.Services.AddRateLimiter(r =>
{
    r.RejectionStatusCode = 429;
    r.GlobalLimiter = PartitionedRateLimiter.Create<HttpContext, string>(http =>
        RateLimitPartition.GetFixedWindowLimiter(
            http.Request.Headers["CF-Connecting-IP"].FirstOrDefault() ?? http.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions { PermitLimit = 120, Window = TimeSpan.FromMinutes(1), QueueLimit = 0 }));
});

var catalog = StorefrontCatalog.CreateDefault();
var orders = new InMemoryOrderStore();
var provisioner = new LicenseProvisionerClient(options);

var app = builder.Build();
app.UseRateLimiter();
app.Use(async (ctx, next) =>
{
    ctx.Response.Headers.CacheControl = "no-store";
    ctx.Response.Headers.XContentTypeOptions = "nosniff";
    ctx.Response.Headers["Referrer-Policy"] = "no-referrer";
    await next(ctx);
});
app.UseDefaultFiles();
app.UseStaticFiles();

const string OrderCookieName = "qiling_order_access";

app.MapGet("/healthz", () => Results.Ok(new
{
    status = "ok",
    service = "qiling-storefront",
    sandbox_payment_enabled = options.AllowSandboxPayment,
    qiling_gate_webhook_configured = !string.IsNullOrWhiteSpace(options.QilingGateWebhookUrl)
}));

app.MapGet("/api/catalog", () => Results.Ok(new { offers = catalog.Offers }));

app.MapPost("/api/checkout", (CheckoutRequest req, HttpContext http) =>
{
    if (string.IsNullOrWhiteSpace(req.OfferId) || string.IsNullOrWhiteSpace(req.IdempotencyKey) ||
        req.IdempotencyKey.Length is < 8 or > 128)
        return Results.BadRequest(new { code = "request_invalid" });

    var offer = catalog.Offers.FirstOrDefault(o => o.OfferId == req.OfferId);
    if (offer is null) return Results.NotFound(new { code = "offer_not_found" });

    var (order, accessToken) = orders.CreateOrGet(offer, req.IdempotencyKey, req.BuyerReference ?? "web:anonymous");
    http.Response.Cookies.Append(OrderCookieName, accessToken, new CookieOptions
    {
        HttpOnly = true,
        Secure = http.Request.IsHttps,
        SameSite = SameSiteMode.Lax,
        Path = "/api/orders/",
        MaxAge = TimeSpan.FromDays(7),
        IsEssential = true
    });

    return Results.Ok(new
    {
        order = order.ToPublicView(),
        payment = new
        {
            mode = options.AllowSandboxPayment ? "sandbox" : "external_webhook",
            sandbox_confirm_endpoint = options.AllowSandboxPayment ? $"/api/orders/{order.OrderId}/sandbox-pay" : null
        }
    });
});

app.MapGet("/api/orders/{orderId}", (string orderId, HttpContext http) =>
{
    var token = http.Request.Cookies[OrderCookieName];
    if (!orders.TryAuthorize(orderId, token, out var order))
        return Results.Json(new { code = "order_access_required" }, statusCode: 401);
    return Results.Ok(new { order = order!.ToPublicView() });
});

app.MapGet("/api/orders/{orderId}/delivery", (string orderId, HttpContext http) =>
{
    var token = http.Request.Cookies[OrderCookieName];
    if (!orders.TryAuthorize(orderId, token, out var order))
        return Results.Json(new { code = "order_access_required" }, statusCode: 401);
    if (order!.Status != "delivered")
        return Results.Json(new { code = "delivery_not_ready" }, statusCode: 409);

    var reveal = orders.RevealOnce(orderId);
    if (reveal is null)
        return Results.Json(new { code = "delivery_already_revealed" }, statusCode: 410);

    return Results.Ok(new { delivery = reveal });
});

app.MapPost("/api/orders/{orderId}/delivery/acknowledge", (string orderId, AcknowledgeRequest req, HttpContext http) =>
{
    var token = http.Request.Cookies[OrderCookieName];
    if (!orders.TryAuthorize(orderId, token, out _))
        return Results.Json(new { code = "order_access_required" }, statusCode: 401);
    if (!orders.Acknowledge(orderId, req.RevealId))
        return Results.BadRequest(new { code = "reveal_invalid" });
    return Results.Ok(new { acknowledged = true });
});

// Generic HMAC-SHA256 payment webhook (X-Signature: hex(HMAC_SHA256(secret, timestamp + "." + rawBody)), X-Timestamp: unix)
app.MapPost("/api/webhooks/payment", async (HttpContext http) =>
{
    if (string.IsNullOrWhiteSpace(options.PaymentWebhookSecret))
        return Results.Json(new { code = "webhook_not_configured" }, statusCode: 503);

    var sig = http.Request.Headers["X-Signature"].FirstOrDefault();
    var tsText = http.Request.Headers["X-Timestamp"].FirstOrDefault();
    if (string.IsNullOrWhiteSpace(sig) || !long.TryParse(tsText, out var ts))
        return Results.Json(new { code = "signature_missing" }, statusCode: 401);

    var now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    if (Math.Abs(now - ts) > 300)
        return Results.Json(new { code = "timestamp_out_of_window" }, statusCode: 401);

    using var ms = new MemoryStream();
    await http.Request.Body.CopyToAsync(ms, http.RequestAborted);
    var bodyBytes = ms.ToArray();
    if (!VerifyHmac(options.PaymentWebhookSecret, $"{ts}.{Encoding.UTF8.GetString(bodyBytes)}", sig))
        return Results.Json(new { code = "signature_invalid" }, statusCode: 401);

    var evt = JsonSerializer.Deserialize<PaymentWebhookEvent>(bodyBytes, new JsonSerializerOptions
    {
        PropertyNamingPolicy = JsonNamingPolicy.SnakeCaseLower,
        UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow
    });
    if (evt is null || string.IsNullOrWhiteSpace(evt.OrderId) || evt.Status != "paid")
        return Results.BadRequest(new { code = "payload_invalid" });

    var code = await provisioner.ProvisionLicenseKeyAsync(evt.OrderId, evt.ProductId, http.RequestAborted);
    if (!orders.MarkDelivered(evt.OrderId, evt.ProviderTradeNo, code))
        return Results.NotFound(new { code = "order_not_found" });

    return Results.Ok(new { processed = true });
});

// Local sandbox payment trigger (disabled unless STOREFRONT_ALLOW_SANDBOX_PAYMENT=true)
app.MapPost("/api/orders/{orderId}/sandbox-pay", async (string orderId, HttpContext http) =>
{
    if (!options.AllowSandboxPayment)
        return Results.NotFound(new { code = "sandbox_disabled" });
    var token = http.Request.Cookies[OrderCookieName];
    if (!orders.TryAuthorize(orderId, token, out var order))
        return Results.Json(new { code = "order_access_required" }, statusCode: 401);

    var code = await provisioner.ProvisionLicenseKeyAsync(order!.OrderId, order.ProductId, http.RequestAborted);
    orders.MarkDelivered(order.OrderId, "sandbox_" + RandomNumberGenerator.GetHexString(12).ToLowerInvariant(), code);
    return Results.Ok(new { order = orders.Get(orderId)!.ToPublicView() });
});

app.Run();

static bool VerifyHmac(string secret, string message, string hexSig)
{
    try
    {
        var provided = Convert.FromHexString(hexSig.Trim());
        var expected = HMACSHA256.HashData(Encoding.UTF8.GetBytes(secret), Encoding.UTF8.GetBytes(message));
        return provided.Length == expected.Length && CryptographicOperations.FixedTimeEquals(provided, expected);
    }
    catch (FormatException) { return false; }
}

public sealed record StorefrontOptions(
    string ListenUrl,
    bool AllowSandboxPayment,
    string? PaymentWebhookSecret,
    string? QilingGateWebhookUrl,
    string? QilingGateWebhookSecret)
{
    public static StorefrontOptions FromEnvironment() => new(
        Environment.GetEnvironmentVariable("STOREFRONT_LISTEN_URL") ?? "http://127.0.0.1:8090",
        string.Equals(Environment.GetEnvironmentVariable("STOREFRONT_ALLOW_SANDBOX_PAYMENT") ?? "true", "true", StringComparison.OrdinalIgnoreCase),
        Environment.GetEnvironmentVariable("STOREFRONT_PAYMENT_WEBHOOK_SECRET"),
        Environment.GetEnvironmentVariable("QILING_GATE_PROVISION_WEBHOOK_URL"),
        Environment.GetEnvironmentVariable("QILING_GATE_PROVISION_WEBHOOK_SECRET"));
}

public sealed record OfferItem(string OfferId, string ProductId, string DisplayName, string Edition, int DurationDays, int MaxDevices, string Currency, long AmountMinor);
public sealed record CheckoutRequest(string OfferId, string IdempotencyKey, string? BuyerReference = null);
public sealed record AcknowledgeRequest(string RevealId);
public sealed record PaymentWebhookEvent(string OrderId, string ProductId, string ProviderTradeNo, string Status);
public sealed record DeliveryReveal(string RevealId, string ActivationCode);

public sealed class StorefrontCatalog
{
    public IReadOnlyList<OfferItem> Offers { get; }
    private StorefrontCatalog(IReadOnlyList<OfferItem> offers) => Offers = offers;
    public static StorefrontCatalog CreateDefault() => new([
        new("starter_monthly", "app.desktop.pro", "Desktop Pro Suite (30 Days)", "Standard", 30, 2, "USD", 1900),
        new("team_yearly", "app.desktop.pro", "Desktop Pro Suite (365 Days)", "Team", 365, 5, "USD", 14900),
    ]);
}

public sealed class OrderRecord
{
    public required string OrderId { get; init; }
    public required string OfferId { get; init; }
    public required string ProductId { get; init; }
    public required string Currency { get; init; }
    public required long AmountMinor { get; init; }
    public required string BuyerReference { get; init; }
    public required byte[] AccessTokenDigest { get; init; }
    public string Status { get; set; } = "waiting_payment";
    public string? ProviderTradeNo { get; set; }
    public string? ActivationCode { get; set; }
    public string? RevealId { get; set; }
    public bool Revealed { get; set; }
    public bool Acknowledged { get; set; }
    public DateTimeOffset UpdatedAtUtc { get; set; } = DateTimeOffset.UtcNow;

    public object ToPublicView() => new
    {
        order_id = OrderId,
        offer_id = OfferId,
        product_id = ProductId,
        currency = Currency,
        amount_minor = AmountMinor,
        status = Status,
        updated_at_utc = UpdatedAtUtc
    };
}

public sealed class InMemoryOrderStore
{
    private readonly object _gate = new();
    private readonly Dictionary<string, OrderRecord> _orders = new(StringComparer.Ordinal);
    private readonly Dictionary<string, (string OrderId, string PlainToken)> _idempotency = new(StringComparer.Ordinal);

    public (OrderRecord Order, string AccessToken) CreateOrGet(OfferItem offer, string idempotencyKey, string buyerRef)
    {
        lock (_gate)
        {
            if (_idempotency.TryGetValue(idempotencyKey, out var existing))
                return (_orders[existing.OrderId], existing.PlainToken);

            var orderId = "ord_" + RandomNumberGenerator.GetHexString(16).ToLowerInvariant();
            var token = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32)).TrimEnd('=').Replace('+', '-').Replace('/', '_');
            var record = new OrderRecord
            {
                OrderId = orderId,
                OfferId = offer.OfferId,
                ProductId = offer.ProductId,
                Currency = offer.Currency,
                AmountMinor = offer.AmountMinor,
                BuyerReference = buyerRef,
                AccessTokenDigest = SHA256.HashData(Encoding.ASCII.GetBytes(token))
            };
            _orders[orderId] = record;
            _idempotency[idempotencyKey] = (orderId, token);
            return (record, token);
        }
    }

    public bool TryAuthorize(string orderId, string? token, out OrderRecord? order)
    {
        lock (_gate)
        {
            order = null;
            if (string.IsNullOrWhiteSpace(token) || !_orders.TryGetValue(orderId, out var found)) return false;
            var digest = SHA256.HashData(Encoding.ASCII.GetBytes(token));
            if (!CryptographicOperations.FixedTimeEquals(digest, found.AccessTokenDigest)) return false;
            order = found;
            return true;
        }
    }

    public OrderRecord? Get(string orderId) { lock (_gate) return _orders.GetValueOrDefault(orderId); }

    public bool MarkDelivered(string orderId, string tradeNo, string activationCode)
    {
        lock (_gate)
        {
            if (!_orders.TryGetValue(orderId, out var order)) return false;
            if (order.Status == "delivered") return true;
            order.Status = "delivered";
            order.ProviderTradeNo = tradeNo;
            order.ActivationCode = activationCode;
            order.UpdatedAtUtc = DateTimeOffset.UtcNow;
            return true;
        }
    }

    public DeliveryReveal? RevealOnce(string orderId)
    {
        lock (_gate)
        {
            if (!_orders.TryGetValue(orderId, out var order) || order.Status != "delivered" || order.Revealed || order.ActivationCode is null)
                return null;
            order.Revealed = true;
            order.RevealId = "rev_" + RandomNumberGenerator.GetHexString(12).ToLowerInvariant();
            order.UpdatedAtUtc = DateTimeOffset.UtcNow;
            return new DeliveryReveal(order.RevealId, order.ActivationCode);
        }
    }

    public bool Acknowledge(string orderId, string revealId)
    {
        lock (_gate)
        {
            if (!_orders.TryGetValue(orderId, out var order) || order.RevealId != revealId) return false;
            order.Acknowledged = true;
            order.ActivationCode = null; // Destroy plaintext key after buyer confirmation.
            order.UpdatedAtUtc = DateTimeOffset.UtcNow;
            return true;
        }
    }
}

public sealed class LicenseProvisionerClient(StorefrontOptions options)
{
    private static readonly HttpClient Http = new() { Timeout = TimeSpan.FromSeconds(10) };

    public async Task<string> ProvisionLicenseKeyAsync(string orderId, string productId, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(options.QilingGateWebhookUrl) || string.IsNullOrWhiteSpace(options.QilingGateWebhookSecret))
        {
            // Local sandbox/demo key generator when no upstream QilingGate instance is configured.
            var raw = RandomNumberGenerator.GetHexString(20);
            return $"QL-{raw[..5]}-{raw[5..10]}-{raw[10..15]}-{raw[15..20]}";
        }

        var body = JsonSerializer.Serialize(new { action = "issue", order_id = orderId, product_id = productId });
        var ts = DateTimeOffset.UtcNow.ToUnixTimeSeconds().ToString();
        var sig = Convert.ToHexString(HMACSHA256.HashData(
            Encoding.UTF8.GetBytes(options.QilingGateWebhookSecret),
            Encoding.UTF8.GetBytes($"{ts}.{body}"))).ToLowerInvariant();

        using var req = new HttpRequestMessage(HttpMethod.Post, options.QilingGateWebhookUrl)
        {
            Content = new StringContent(body, Encoding.UTF8, "application/json")
        };
        req.Headers.Add("X-Qiling-Timestamp", ts);
        req.Headers.Add("X-Qiling-Signature", sig);
        using var resp = await Http.SendAsync(req, ct);
        resp.EnsureSuccessStatusCode();
        using var doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync(ct));
        return doc.RootElement.GetProperty("license_key").GetString()
            ?? throw new InvalidOperationException("upstream_license_key_missing");
    }
}
