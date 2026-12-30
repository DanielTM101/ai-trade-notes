# AI Trade & Research Note Summariser

Full-stack demo: ASP.NET Core (.NET 10), EF Core with SQLite, and React (Vite).

## Features
- Versioned REST API under `/api/v1/notes` (`GET`, `POST`, `DELETE`, and `/summary`)
- OAuth 2.0 sign-in with Auth0 (authorisation code flow with PKCE)
- EF Core migrations with SQLite persistence
- Swappable summariser: offline mock (`UseOpenAi=false`) or OpenAI (`UseOpenAi=true`) generating summaries, sentiment flags, and detected tickers

## Run locally
Needs the .NET 10 SDK, Node.js 20.19+ or 22.12+, and an Auth0 account.
Set up your Auth0 application and API, then copy `frontend/.env.example` to `frontend/.env.local` (or `frontend/.env`) and fill in your values.

### Backend
```bash
cd backend
dotnet user-secrets set "Auth0:Domain" "your-tenant.us.auth0.com"
dotnet user-secrets set "Auth0:Audience" "api://ai-trade-notes"

# Optional: enable real OpenAI summaries (defaults to offline mock)
dotnet user-secrets set "UseOpenAi" "true"
dotnet user-secrets set "OpenAI:ApiKey" "sk-your-key-here"

dotnet ef database update
dotnet run
```
By default the API listens on `http://localhost:5279`.

### Frontend
In a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`. See `docs/USER_GUIDE.md` for how to use the app.

## Limitations
- All signed-in users share and can delete every note (no user isolation or roles)
- No automated tests yet
