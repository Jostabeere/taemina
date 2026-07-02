import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { Meaning } from '../models/character/Meaning';

interface MeaningRow {
  characterType: string;
  property: string;
  language: string;
  translation: string;
}

@Injectable({ providedIn: 'root' })
export class MeaningService {
  private cache: Map<string, Meaning[]> = new Map();

  constructor(private http: HttpClient) {}

  public async getMeaningsByCharacterType(
    characterType: string,
  ): Promise<Meaning[]> {
    if (this.cache.has(characterType)) {
      return this.cache.get(characterType) ?? [];
    }

    const url = `${environment.supabaseUrl}/rest/v1/Meanings?characterType=eq.${characterType}&select=property,language,translation`;
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${environment.supabaseKey}`,
      Accept: 'application/json',
    });

    try {
      const data = await firstValueFrom(
        this.http.get<MeaningRow[]>(url, { headers }),
      );
      const meanings = (data ?? []).map(
        (item) =>
          new Meaning(item.property, item.language || '', item.translation),
      );
      this.cache.set(characterType, meanings);
      return meanings;
    } catch (error) {
      console.error(
        `Meanings für ${characterType} konnten nicht geladen werden:`,
        error,
      );
      return [];
    }
  }
}
