import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { DisplayElement } from '../models/DisplayElement';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DefinitionService {
  private definitionsCache: DisplayElement[] | null = null;

  constructor(private http: HttpClient) {}

  public async getAll(): Promise<DisplayElement[]> {
    if (this.definitionsCache) {
      return this.definitionsCache;
    }
    const url = `${environment.supabaseUrl}/rest/v1/definitions?select=*&order=name.asc`;
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${environment.supabaseKey}`,
      Accept: 'application/json',
    });

    try {
      const definitions = await firstValueFrom(
        this.http.get<DisplayElement[]>(url, { headers }),
      );
      this.definitionsCache = (definitions ?? []).sort(
        (a: DisplayElement, b: DisplayElement) => {
          return a.name > b.name ? 1 : -1;
        },
      );
      return this.definitionsCache;
    } catch (error) {
      console.error(
        'Supabase Definition-Daten konnten nicht geladen werden:',
        error,
      );
      return [];
    }
  }
}
