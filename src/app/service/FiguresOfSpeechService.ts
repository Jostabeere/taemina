import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { DisplayElement } from '../models/DisplayElement';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FiguresOfSpeechService {
  private figuresCache: DisplayElement[] | null = null;

  constructor(private http: HttpClient) {}

  public async getAll(): Promise<DisplayElement[]> {
    if (this.figuresCache) {
      return this.figuresCache;
    }
    const url = `${environment.supabaseUrl}/rest/v1/figuresofspeech?select=*&order=name.asc`;
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${environment.supabaseKey}`,
      Accept: 'application/json',
    });

    try {
      const data = await firstValueFrom(
        this.http.get<DisplayElement[]>(url, { headers }),
      );
      this.figuresCache = (data ?? []).sort((a, b) =>
        a.name > b.name ? 1 : -1,
      );
      return this.figuresCache;
    } catch (error) {
      console.error(
        'Supabase FiguresOfSpeech-Daten konnten nicht geladen werden:',
        error,
      );
      return [];
    }
  }
}
