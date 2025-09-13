// path: vibe-demo/api/Vibe.Api/Services/VibeService.cs
using System.Text.Json;
using Vibe.Api.Models;

namespace Vibe.Api.Services;

public class VibeService : IVibeService
{
    private readonly string _dataFilePath;
    private readonly SemaphoreSlim _semaphore;
    private readonly JsonSerializerOptions _jsonOptions;

    public VibeService(IWebHostEnvironment environment)
    {
        _dataFilePath = Path.Combine(environment.ContentRootPath, "Data", "data.json");
        _semaphore = new SemaphoreSlim(1, 1);
        _jsonOptions = new JsonSerializerOptions
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            WriteIndented = true
        };

        EnsureDataFileExists();
    }

    private void EnsureDataFileExists()
    {
        var directory = Path.GetDirectoryName(_dataFilePath);
        if (!Directory.Exists(directory))
        {
            Directory.CreateDirectory(directory!);
        }

        if (!File.Exists(_dataFilePath))
        {
            File.WriteAllText(_dataFilePath, "[]");
        }
    }

    private async Task<List<Models.Vibe>> ReadVibesAsync()
    {
        var json = await File.ReadAllTextAsync(_dataFilePath);
        return JsonSerializer.Deserialize<List<Models.Vibe>>(json, _jsonOptions) ?? new List<Models.Vibe>();
    }

    private async Task WriteVibesAsync(List<Models.Vibe> vibes)
    {
        var json = JsonSerializer.Serialize(vibes, _jsonOptions);
        await File.WriteAllTextAsync(_dataFilePath, json);
    }

    public async Task<IEnumerable<Models.Vibe>> GetAllVibesAsync()
    {
        await _semaphore.WaitAsync();
        try
        {
            return await ReadVibesAsync();
        }
        finally
        {
            _semaphore.Release();
        }
    }

    public async Task<Models.Vibe?> GetVibeByIdAsync(int id)
    {
        await _semaphore.WaitAsync();
        try
        {
            var vibes = await ReadVibesAsync();
            return vibes.FirstOrDefault(v => v.Id == id);
        }
        finally
        {
            _semaphore.Release();
        }
    }

    public async Task<Models.Vibe> CreateVibeAsync(Models.Vibe vibe)
    {
        await _semaphore.WaitAsync();
        try
        {
            var vibes = await ReadVibesAsync();
            var newId = vibes.Any() ? vibes.Max(v => v.Id) + 1 : 1;
            vibe.Id = newId;
            vibes.Add(vibe);
            await WriteVibesAsync(vibes);
            return vibe;
        }
        finally
        {
            _semaphore.Release();
        }
    }

    public async Task<Models.Vibe?> UpdateVibeAsync(int id, Models.Vibe vibe)
    {
        await _semaphore.WaitAsync();
        try
        {
            var vibes = await ReadVibesAsync();
            var existingVibe = vibes.FirstOrDefault(v => v.Id == id);
            if (existingVibe == null)
                return null;

            existingVibe.Date = vibe.Date;
            existingVibe.Rating = vibe.Rating;
            existingVibe.Note = vibe.Note;

            await WriteVibesAsync(vibes);
            return existingVibe;
        }
        finally
        {
            _semaphore.Release();
        }
    }

    public async Task<bool> DeleteVibeAsync(int id)
    {
        await _semaphore.WaitAsync();
        try
        {
            var vibes = await ReadVibesAsync();
            var vibeToRemove = vibes.FirstOrDefault(v => v.Id == id);
            if (vibeToRemove == null)
                return false;

            vibes.Remove(vibeToRemove);
            await WriteVibesAsync(vibes);
            return true;
        }
        finally
        {
            _semaphore.Release();
        }
    }
}