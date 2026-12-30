using System.ComponentModel.DataAnnotations;

namespace backend.DTOs;

public class CreateNoteRequest
{
    [Required, MaxLength(150)]
    public string Title { get; set; } = string.Empty;

    [Required, MinLength(10)]
    public string RawContent { get; set; } = string.Empty;
}
