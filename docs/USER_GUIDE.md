# AI Trade Notes: User Guide

The app turns a market note, trade idea or post-trade review into a short AI summary, a sentiment flag and a list of detected tickers, and saves your history to SQLite.

## Sign in
Open the app (`http://localhost:5173`) and select **Log in** (or **Create account** to register). Enter your details on the Auth0 sign-in page. You are returned to the app with your email or name shown in the top bar. Select **Log out** when finished.

## Add a note
1. Type a title (optional—defaults to *Untitled note*).
2. Write or paste the note (at least 10 characters).
3. Select **Save & summarise** and wait for the button to return to normal.

## Read the result
| Item | Meaning |
|---|---|
| Summary | A short AI-generated version of the note |
| Sentiment | `Bullish`, `Bearish` or `Neutral` badge |
| Tickers | Stock or market symbols detected in the text |
| Original text | The full raw note you submitted |

## Find and remove notes
Your saved notes appear under **Your notes** with the newest entries first. Select **Delete** on a note card to remove it permanently from the database.

## Check before relying on a result
Summaries, sentiment and tickers are generated automatically and can be wrong. Always read the original text before acting. This is a demo: do not paste real client or confidential information.

## If something goes wrong
| You see | Try this |
|---|---|
| `API returned 401` | Log out, then log in again to refresh your Auth0 token |
| `API returned 404` | Confirm the frontend is calling `/api/v1/notes` rather than `/api/notes` |
| `The RawContent field is required` (400) | Ensure the note body is at least 10 characters long |
| `Failed to fetch` | Confirm the backend server is running (`dotnet run` on `http://localhost:5279`) |
| `AI Brief: ...` shown on older notes | Those were created while `UseOpenAi` was off; delete them and resubmit with OpenAI enabled |
