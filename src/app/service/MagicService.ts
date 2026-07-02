import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Specialization } from '../models/Specialization';
import { MagicType } from '../models/magic/MagicType';
import { Character } from '../models/character/Character';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class MagicService {
  private magicDataCache: Specialization[] | null = null;

  constructor(private http: HttpClient) {}

  public async getMagicData(): Promise<Specialization[]> {
    if (this.magicDataCache) {
      return this.magicDataCache;
    }
    const url = `${environment.supabaseUrl}/rest/v1/specializationdata?select=*`;
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${environment.supabaseKey}`,
      Accept: 'application/json',
    });

    try {
      const data = await firstValueFrom(
        this.http.get<Specialization[]>(url, { headers }),
      );
      this.magicDataCache = data ?? [];
      return this.magicDataCache;
    } catch (error) {
      console.error(
        'Supabase Specialization-Daten konnten nicht geladen werden:',
        error,
      );
      return [];
    }
  }

  public async getMagicIcon(magic: MagicType): Promise<string> {
    const magicData = await this.getMagicData();
    const specialization = magicData.find((m) => m.magic == magic);
    if (specialization) {
      return specialization.icon;
    }
    return '';
  }

  public async getMagicIconByCharacter(character: Character): Promise<string> {
    if (character.magic) {
      const magicData = await this.getMagicData();
      const specialization = magicData.find((m) => m.magic == character.magic);
      if (specialization) {
        return specialization.icon;
      }
    }

    return '';
  }

  public async getSpecializationByMagic(
    magic: MagicType,
  ): Promise<Specialization | undefined> {
    const magicData = await this.getMagicData();
    return magicData.find((m) => m.magic == magic);
  }

  public async getSpecialization(
    character: Character,
  ): Promise<Specialization | undefined> {
    if (character.magic) {
      const magicData = await this.getMagicData();
      return magicData.find((m) => m.magic == character.magic);
    }
    return undefined;
  }
}
