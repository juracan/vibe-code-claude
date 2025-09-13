// path: vibe-demo/api/Vibe.Api/Models/Vibe.cs
namespace Vibe.Api.Models;

public class Vibe
{
    public int Id { get; set; }
    public string Date { get; set; } = string.Empty;
    public int Rating { get; set; }
    public string? Note { get; set; }
}