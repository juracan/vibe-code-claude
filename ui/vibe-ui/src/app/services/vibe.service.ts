// path: vibe-demo/ui/vibe-ui/src/app/services/vibe.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vibe } from '../models/vibe';

@Injectable({
  providedIn: 'root'
})
export class VibeService {
  private readonly apiUrl = 'https://localhost:5001/api/vibes';

  constructor(private http: HttpClient) {}

  getVibes(): Observable<Vibe[]> {
    return this.http.get<Vibe[]>(this.apiUrl);
  }

  getVibe(id: number): Observable<Vibe> {
    return this.http.get<Vibe>(`${this.apiUrl}/${id}`);
  }

  createVibe(vibe: Omit<Vibe, 'id'>): Observable<Vibe> {
    return this.http.post<Vibe>(this.apiUrl, vibe);
  }

  updateVibe(id: number, vibe: Omit<Vibe, 'id'>): Observable<Vibe> {
    return this.http.put<Vibe>(`${this.apiUrl}/${id}`, vibe);
  }

  deleteVibe(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}