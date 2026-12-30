# Note Summarizer: User Guide

The app turns a market note, trade note or client email into a short summary, a
sentiment flag and a list of tickers, and keeps a history.

## Sign in
Open the app and select **Sign in**. Enter your details on the sign-in page. You are
returned to the app with your name shown at the top. Select **Sign out** when finished.

## Add a note
1. Type a title (up to 150 characters).
2. Paste the note (at least 10 characters).
3. Select **Analyse note** and wait for the button to return to normal.

## Read the result
| Item | Meaning |
|---|---|
| Sentiment | Bullish (positive), Bearish (negative) or Neutral |
| Summary | A short version of the note |
| Tickers | Stock symbols found in the text |
| Date and time | When the note was saved, in your local time |

## Find and remove notes
Use the **Sentiment** list to show one type. The counts beside it cover all notes.
Newest notes appear first. **Delete** removes a note immediately and cannot be undone.

## Check before relying on a result
Summaries, sentiment and tickers are generated automatically and can be wrong. Read
the original text before acting. This is a demo: do not paste real client or
confidential information.

## If something goes wrong
| You see | Try this |
|---|---|
| Request failed (401) | Sign out, then sign in again |
| Failed to fetch | The server is not running; ask whoever runs the app |
| Summary unavailable | The model did not answer; delete the note and add it again |
