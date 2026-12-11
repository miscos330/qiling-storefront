FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY backend/QilingStorefront.Server/ backend/QilingStorefront.Server/
RUN dotnet publish backend/QilingStorefront.Server/QilingStorefront.Server.csproj -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/publish .
ENV STOREFRONT_LISTEN_URL=http://0.0.0.0:8090
EXPOSE 8090
ENTRYPOINT ["dotnet", "QilingStorefront.Server.dll"]
