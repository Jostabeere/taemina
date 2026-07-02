import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

interface CharacterToMagicSubject {
  characterType: string;
  magicSubject: string;
}

@Injectable({ providedIn: 'root' })
export class CharacterToMagicSubjectService {
  private cache: Map<string, string[]> = new Map();

  constructor(private http: HttpClient) {}

  public async getMagicSubjectsByCharacterType(
    characterType: string,
  ): Promise<string[]> {
    if (this.cache.has(characterType)) {
      return this.cache.get(characterType) ?? [];
    }

    const url = `${environment.supabaseUrl}/rest/v1/CharacterToMagicSubjects?characterType=eq.${characterType}&select=magicSubject`;
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${environment.supabaseKey}`,
      Accept: 'application/json',
    });

    try {
      const data = await firstValueFrom(
        this.http.get<CharacterToMagicSubject[]>(url, { headers }),
      );
      const subjects = (data ?? []).map((item) => item.magicSubject);
      this.cache.set(characterType, subjects);
      return subjects;
    } catch (error) {
      console.error(
        `Magic Subjects für ${characterType} konnten nicht geladen werden:`,
        error,
      );
      return [];
    }
  }
}
