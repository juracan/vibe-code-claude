// path: vibe-demo/api/Vibe.Api/Services/IVibeService.cs
using Vibe.Api.Models;

namespace Vibe.Api.Services;

public interface IVibeService
{
    Task<IEnumerable<Models.Vibe>> GetAllVibesAsync();
    Task<Models.Vibe?> GetVibeByIdAsync(int id);
    Task<Models.Vibe> CreateVibeAsync(Models.Vibe vibe);
    Task<Models.Vibe?> UpdateVibeAsync(int id, Models.Vibe vibe);
    Task<bool> DeleteVibeAsync(int id);
}