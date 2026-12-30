using System.ComponentModel.DataAnnotations;

namespace backend.Models;

public class ResearchNote
{
    public int Id { get; set; }

    [MaxLength(150)]
    public string Title { get; set; } = string.Empty;
    public string RawContent { get; set; } = string.Empty;
    public string AiSummary { get; set; } = string.Empty;

    [MaxLength(10)]
    public string Sentiment { get; set; } = "Neutral"; // Bullish, Bearish, Neutral
    public string DetectedTickers { get; set; } = string.Empty;
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}
