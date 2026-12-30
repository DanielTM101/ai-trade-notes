using Asp.Versioning;
using backend.Data;
using backend.DTOs;
using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[ApiVersion(1.0)]
[Route("api/v{version:apiVersion}/notes")]
[Authorize] // every endpoint needs a signed-in user
public class NotesController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly ISummarizerService _summarizer;

    public NotesController(AppDbContext db, ISummarizerService summarizer)
    {
        _db = db;
        _summarizer = summarizer;
    }

    // GET: api/v1/notes?sentiment=Bullish
    [HttpGet]
    public async Task<ActionResult<IEnumerable<ResearchNote>>> GetAll(
        [FromQuery] string? sentiment, CancellationToken ct)
    {
        var query = _db.ResearchNotes.AsNoTracking();
        if (!string.IsNullOrWhiteSpace(sentiment) && sentiment != "All")
            query = query.Where(n => n.Sentiment == sentiment);

        return Ok(await query.OrderByDescending(n => n.CreatedAtUtc).ToListAsync(ct));
    }

    // GET: api/v1/notes/summary (runs the stored procedure)
    [HttpGet("summary")]
    public async Task<ActionResult<IEnumerable<SentimentCount>>> Summary(CancellationToken ct)
    {
        var rows = await _db.Database
            .SqlQuery<SentimentCount>($"EXEC dbo.GetSentimentSummary")
            .ToListAsync(ct);
        return Ok(rows);
    }

    // GET: api/v1/notes/5
    [HttpGet("{id:int}")]
    public async Task<ActionResult<ResearchNote>> GetById(int id, CancellationToken ct)
    {
        var note = await _db.ResearchNotes.FindAsync(new object[] { id }, ct);
        return note is null ? NotFound() : Ok(note);
    }

    // POST: api/v1/notes
    [HttpPost]
    public async Task<ActionResult<ResearchNote>> Create(
        [FromBody] CreateNoteRequest request, CancellationToken ct)
    {
        var aiResult = await _summarizer.AnalyzeAsync(request.RawContent, ct);

        var note = new ResearchNote
        {
            Title = request.Title.Trim(),
            RawContent = request.RawContent.Trim(),
            AiSummary = aiResult.Summary,
            Sentiment = aiResult.Sentiment,
            DetectedTickers = aiResult.Tickers,
            CreatedAtUtc = DateTime.UtcNow
        };

        _db.ResearchNotes.Add(note);
        await _db.SaveChangesAsync(ct);
        return CreatedAtAction(nameof(GetById), new { version = "1", id = note.Id }, note);
    }

    // DELETE: api/v1/notes/5
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken ct)
    {
        var note = await _db.ResearchNotes.FindAsync(new object[] { id }, ct);
        if (note is null) return NotFound();

        _db.ResearchNotes.Remove(note);
        await _db.SaveChangesAsync(ct);
        return NoContent();
    }
}
