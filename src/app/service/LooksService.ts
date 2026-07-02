import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Looks } from '../models/character/Looks';
import { CharacterColor } from '../models/character/CharacterColor';
import { environment } from '../../environments/environment';

interface LooksRow {
  characterType: string;
  hairColor: string;
  hairColorDesc: string;
  eyeColor: string;
  eyeColorDesc: string;
  skinColor?: string;
  skinColorDesc?: string;
  accessory?: string;
  body?: string;
  face?: string;
}

@Injectable({ providedIn: 'root' })
export class LooksService {
  private looksCache: Map<string, Looks> = new Map();

  constructor(private http: HttpClient) {}

  public async getLooksByCharacterType(
    characterType: string,
  ): Promise<Looks | undefined> {
    // Check cache first
    if (this.looksCache.has(characterType)) {
      return this.looksCache.get(characterType);
    }

    const url = `${environment.supabaseUrl}/rest/v1/looks?characterType=eq.${characterType}`;
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${environment.supabaseKey}`,
      Accept: 'application/json',
    });

    try {
      const looksRows = await firstValueFrom(
        this.http.get<LooksRow[]>(url, { headers }),
      );

      if (!looksRows || looksRows.length === 0) {
        return undefined;
      }

      const row = looksRows[0];
      const looks = new Looks(
        new CharacterColor(row.hairColor, row.hairColorDesc),
        new CharacterColor(row.eyeColor, row.eyeColorDesc),
        row.skinColor
          ? new CharacterColor(row.skinColor, row.skinColorDesc || '')
          : undefined,
        row.accessory,
        row.body,
        row.face,
      );

      this.looksCache.set(characterType, looks);
      return looks;
    } catch (error) {
      console.error(
        `Supabase Looks für ${characterType} konnten nicht geladen werden:`,
        error,
      );
      return undefined;
    }
  }
}
