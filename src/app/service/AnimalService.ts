import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Animal } from '../models/animal/Animal';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AnimalService {
  constructor(private http: HttpClient) {}

  public async getAllAnimals(): Promise<Animal[]> {
    const url = `${environment.supabaseUrl}/rest/v1/animals?select=*&order=name.asc`;
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${environment.supabaseKey}`,
      Accept: 'application/json',
      'Content-Type': 'application/json',
    });

    try {
      const animals = await firstValueFrom(
        this.http.get<Animal[]>(url, { headers }),
      );
      return (animals ?? []).sort((a, b) => (a.name > b.name ? 1 : -1));
    } catch (error) {
      console.error(
        'Supabase Animal-Daten konnten nicht geladen werden:',
        error,
      );
      return [];
    }
  }
}
