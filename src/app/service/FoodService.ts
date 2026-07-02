import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Food } from '../models/food/Food';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FoodService {
  private foodsCache: Food[] | null = null;

  constructor(private http: HttpClient) {}

  /**
   * Fetch all foods from Supabase and sort them alphabetically.
   * @returns a list of foods.
   */
  public async getAll(): Promise<Food[]> {
    if (this.foodsCache) {
      return this.foodsCache;
    }
    const url = `${environment.supabaseUrl}/rest/v1/foods?select=*&order=name.asc`;
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${environment.supabaseKey}`,
      Accept: 'application/json',
    });

    try {
      const foods = await firstValueFrom(
        this.http.get<Food[]>(url, { headers }),
      );
      this.foodsCache = (foods ?? []).sort((a: Food, b: Food) => {
        return a.name > b.name ? 1 : -1;
      });
      return this.foodsCache;
    } catch (error) {
      console.error('Supabase Food-Daten konnten nicht geladen werden:', error);
      return [];
    }
  }
}
