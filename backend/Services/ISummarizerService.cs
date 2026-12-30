using System.Text.RegularExpressions;

namespace backend.Services;

public record SummaryResult(string Summary, string Sentiment, string Tickers);

public interface ISummarizerService
{
    Task<SummaryResult> AnalyzeAsync(string rawContent, CancellationToken ct = default);
}

public class SmartMockSummarizerService : ISummarizerService
{
    private static readonly string[] NotTickers =
        { "THE", "AND", "FOR", "WITH", "USD", "GBP", "CEO", "CFO", "EPS", "AI", "UK", "US" };

    public async Task<SummaryResult> AnalyzeAsync(
        string rawContent, CancellationToken ct = default)
    {
        await Task.Delay(300, ct); // simulate network latency

        var found = Regex.Matches(rawContent, @"\b[A-Z]{2,5}\b")
            .Select(m => m.Value)
            .Where(w => !NotTickers.Contains(w))
            .Distinct();
        var tickers = string.Join(", ", found);
        if (tickers.Length == 0) tickers = "None detected";

        // Whole words only, so "mission" does not count as "miss"
        bool Has(string words) =>
            Regex.IsMatch(rawContent, $@"\b({words})\b", RegexOptions.IgnoreCase);

        var sentiment =
            Has("beat|beats|surge|surged|upgrade|upgraded|buy") ? "Bullish" :
            Has("miss|missed|drop|dropped|risk|sell|downgrade|downgraded") ? "Bearish" :
            "Neutral";

        var clean = rawContent.Trim().ReplaceLineEndings(" ");
        var summary = clean.Length <= 140 ? clean : clean[..137] + "...";

        return new SummaryResult($"AI Brief: {summary}", sentiment, tickers);
    }
}
