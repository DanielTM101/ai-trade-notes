# AI Trade & Research Note Summarizer

Full-stack demo: ASP.NET Core (.NET 10), EF Core with SQL Server, and React (Vite).

## Features
- Versioned REST API under /api/v1
- OAuth 2.0 sign-in with Auth0 (authorization code flow with PKCE)
- EF Core migrations and a stored procedure for sentiment counts
- Swappable analyser: offline mock (default) or OpenAI with structured output

## Run locally
Needs .NET 10 SDK, SQL Server LocalDB, Node.js 20.19+ or 22.12+ and an Auth0 account.
Set up Auth0 as described in the build guide, then copy frontend/.env.example to
frontend/.env.local and fill it in.

    cd backend
    dotnet user-secrets set "Auth0:Domain" "your-tenant.uk.auth0.com"
    dotnet user-secrets set "Auth0:Audience" "https://ai-trade-notes-api"
    dotnet ef database update
    dotnet run --urls http://localhost:5000

In a second terminal:

    cd frontend
    npm install
    npm run dev

See docs/USER_GUIDE.md for how to use the app.

## Limitations
- All signed-in users share and can delete every note (no roles)
- No automated tests yet
