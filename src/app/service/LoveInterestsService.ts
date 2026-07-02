import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { LoveInterest } from '../models/character/LoveInterest';
import { CharacterType } from '../models/character/CharacterType';
import { environment } from '../../environments/environment';

interface LoveInterestRow {
  characterType: string;
  lovedCharacterType: string;
  interestLevel: number;
  notes?: string;
}

@Injectable({ providedIn: 'root' })
export class LoveInterestsService {
  private loveInterestsCache: Map<string, LoveInterest[]> = new Map();

  constructor(private http: HttpClient) {}

  public async getLoveInterestsByCharacterType(
    characterType: string,
  ): Promise<LoveInterest[]> {
    // Check cache first
    if (this.loveInterestsCache.has(characterType)) {
      return this.loveInterestsCache.get(characterType) || [];
    }

    const url = `${environment.supabaseUrl}/rest/v1/loveInterests?characterType=eq.${characterType}`;
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${environment.supabaseKey}`,
      Accept: 'application/json',
    });

    try {
      const loveInterestRows = await firstValueFrom(
        this.http.get<LoveInterestRow[]>(url, { headers }),
      );

      if (!loveInterestRows || loveInterestRows.length === 0) {
        this.loveInterestsCache.set(characterType, []);
        return [];
      }

      const loveInterests = loveInterestRows.map(
        (row) =>
          new LoveInterest(
            CharacterType[row.lovedCharacterType as keyof typeof CharacterType],
            row.interestLevel,
            row.notes || '',
          ),
      );

      this.loveInterestsCache.set(characterType, loveInterests);
      return loveInterests;
    } catch (error) {
      console.error(
        `Supabase LoveInterests für ${characterType} konnten nicht geladen werden:`,
        error,
      );
      return [];
    }
  }
}
