// path: vibe-demo/api/Vibe.Api/Controllers/VibesController.cs
using Microsoft.AspNetCore.Mvc;
using Vibe.Api.Models;
using Vibe.Api.Services;

namespace Vibe.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class VibesController : ControllerBase
{
    private readonly IVibeService _vibeService;

    public VibesController(IVibeService vibeService)
    {
        _vibeService = vibeService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Models.Vibe>>> GetVibes()
    {
        var vibes = await _vibeService.GetAllVibesAsync();
        return Ok(vibes);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Models.Vibe>> GetVibe(int id)
    {
        var vibe = await _vibeService.GetVibeByIdAsync(id);
        if (vibe == null)
        {
            return NotFound();
        }
        return Ok(vibe);
    }

    [HttpPost]
    public async Task<ActionResult<Models.Vibe>> CreateVibe(Models.Vibe vibe)
    {
        if (vibe.Rating < 1 || vibe.Rating > 5)
        {
            return BadRequest("Rating must be between 1 and 5");
        }

        var createdVibe = await _vibeService.CreateVibeAsync(vibe);
        return CreatedAtAction(nameof(GetVibe), new { id = createdVibe.Id }, createdVibe);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<Models.Vibe>> UpdateVibe(int id, Models.Vibe vibe)
    {
        if (vibe.Rating < 1 || vibe.Rating > 5)
        {
            return BadRequest("Rating must be between 1 and 5");
        }

        var updatedVibe = await _vibeService.UpdateVibeAsync(id, vibe);
        if (updatedVibe == null)
        {
            return NotFound();
        }
        return Ok(updatedVibe);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteVibe(int id)
    {
        var deleted = await _vibeService.DeleteVibeAsync(id);
        if (!deleted)
        {
            return NotFound();
        }
        return NoContent();
    }
}