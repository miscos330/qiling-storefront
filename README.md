# Qiling Storefront

Self-hosted digital software license storefront and marketing site designed to pair with [QilingGate](https://github.com/miscos330/qiling-gate).

## Components

- `backend/QilingStorefront.Server` (.NET 8 Minimal API):
  - Product catalog (`GET /api/catalog`) and idempotent checkout (`POST /api/checkout`)
  - `HttpOnly; SameSite=Lax` order access cookies + `localStorage` recovery + bounded auto-polling
  - Generic HMAC-SHA256 payment webhook (`POST /api/webhooks/payment`) with ±300s replay window
  - Optional local sandbox payment endpoint (`STOREFRONT_ALLOW_SANDBOX_PAYMENT=true`) for instant testing
  - Upstream license provisioning adapter for QilingGate (`POST /v2/hooks/provision`)
  - One-time license key reveal (`GET /api/orders/{id}/delivery`) with buyer acknowledgement & plaintext purge
- `frontend/` (Next.js 15 + React 19 + Tailwind CSS):
  - Clean product website, release changelog, download portal, and built-in content admin UI

## Quick Start (Backend + Embedded Checkout Demo)

```bash
cp .env.example .env
dotnet run --project backend/QilingStorefront.Server/QilingStorefront.Server.csproj
# Open http://127.0.0.1:8090/
```

## Quick Start (Next.js Marketing & Content Portal)

```bash
cd frontend
npm install
npm run dev
```

## License

Apache License 2.0 — see [LICENSE](./LICENSE).
