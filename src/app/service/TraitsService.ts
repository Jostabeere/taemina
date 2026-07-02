import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Trait } from '../models/character/Trait';
import { Extent } from '../models/character/Extent';
import { environment } from '../../environments/environment';

interface TraitRow {
  characterType: string;
  trait: string;
  extent: string;
  icon: string;
  positive: boolean;
}

@Injectable({ providedIn: 'root' })
export class TraitsService {
  private traitsCache: Map<string, Trait[]> = new Map();

  constructor(private http: HttpClient) {}

  public async getTraitsByCharacterType(
    characterType: string,
  ): Promise<Trait[]> {
    // Check cache first
    if (this.traitsCache.has(characterType)) {
      return this.traitsCache.get(characterType) || [];
    }

    const url = `${environment.supabaseUrl}/rest/v1/traits?characterType=eq.${characterType}`;
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${environment.supabaseKey}`,
      Accept: 'application/json',
    });

    try {
      const traitRows = await firstValueFrom(
        this.http.get<TraitRow[]>(url, { headers }),
      );

      const traits = (traitRows || []).map(
        (row) =>
          new Trait(
            Extent[row.extent as keyof typeof Extent],
            row.trait,
            row.icon,
            row.positive,
          ),
      );

      this.traitsCache.set(characterType, traits);
      return traits;
    } catch (error) {
      console.error(
        `Supabase Traits für ${characterType} konnten nicht geladen werden:`,
        error,
      );
      return [];
    }
  }
}
