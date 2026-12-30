namespace backend.Models;

// One row returned by the stored procedure (not a table)
public record SentimentCount(string Sentiment, int Total);
