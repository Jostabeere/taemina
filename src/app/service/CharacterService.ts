import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Character } from '../models/character/Character';
import { CharacterType } from '../models/character/CharacterType';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CharacterService {
  private charactersCache: Character[] | null = null;

  constructor(private http: HttpClient) {}

  public async getAllCharacters(): Promise<Character[]> {
    if (this.charactersCache) {
      return this.charactersCache;
    }
    const url = `${environment.supabaseUrl}/rest/v1/characters?select=*`;
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${environment.supabaseKey}`,
      Accept: 'application/json',
    });

    try {
      const characters = await firstValueFrom(
        this.http.get<Character[]>(url, { headers }),
      );
      this.charactersCache = characters ?? [];
      return this.charactersCache;
    } catch (error) {
      console.error(
        'Supabase Character-Daten konnten nicht geladen werden:',
        error,
      );
      return [];
    }
  }

  async getCharacterByCharacterType(
    characterTypeString: string,
  ): Promise<Character | undefined> {
    if (characterTypeString) {
      const chars = await this.getAllCharacters();
      return chars.find(
        (c) => c.characterType.toString() == characterTypeString,
      );
    }
    return undefined;
  }

  async getCharacterName(
    characterType: CharacterType,
  ): Promise<Character | undefined> {
    if (characterType) {
      const chars = await this.getAllCharacters();
      const character = chars.find(
        (c) => c.characterType.toString() == characterType,
      );
      if (character) {
        return character;
      }
    }
    return undefined;
  }

  getCharacterTitle(character: Character): string {
    const firstName = character.name;
    const middleName = character.specialName
      ? "'" + character.specialName + "'"
      : '';
    const lastName = character.lastName;

    return firstName + ' ' + middleName + ' ' + lastName;
  }

  getCharacterSubtitles(character: Character): string[] {
    const subtitles: string[] = [];
    character.meanings.forEach((meaning) => {
      subtitles.push(
        meaning.property +
          ' (' +
          meaning.language +
          '): "' +
          meaning.translation +
          '"',
      );
    });
    return subtitles;
  }
}
