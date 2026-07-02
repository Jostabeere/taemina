import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Pet } from '../models/animal/Pet';
import { environment } from '../../environments/environment';

interface PetRow {
  characterType: string;
  petName: string;
  petDescription?: string;
  petIcon?: string;
  petImage?: string;
}

@Injectable({ providedIn: 'root' })
export class PetsService {
  private petsCache: Map<string, Pet[]> = new Map();

  constructor(private http: HttpClient) {}

  public async getPetsByCharacterType(characterType: string): Promise<Pet[]> {
    // Check cache first
    if (this.petsCache.has(characterType)) {
      return this.petsCache.get(characterType) || [];
    }

    const url = `${environment.supabaseUrl}/rest/v1/pets?characterType=eq.${characterType}`;
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${environment.supabaseKey}`,
      Accept: 'application/json',
    });

    try {
      const petRows = await firstValueFrom(
        this.http.get<PetRow[]>(url, { headers }),
      );

      if (!petRows || petRows.length === 0) {
        this.petsCache.set(characterType, []);
        return [];
      }

      const pets = petRows.map(
        (row) =>
          new Pet(
            row.petName,
            row.petIcon || '',
            row.petDescription || '',
            row.petImage || '',
          ),
      );

      this.petsCache.set(characterType, pets);
      return pets;
    } catch (error) {
      console.error(
        `Supabase Pets für ${characterType} konnten nicht geladen werden:`,
        error,
      );
      return [];
    }
  }
}
