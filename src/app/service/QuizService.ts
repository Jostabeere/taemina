import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { QuizQuestion } from '../models/quiz/QuizQuestion';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class QuizService {
  private quizCache: QuizQuestion[] | null = null;

  constructor(private http: HttpClient) {}

  public async getAll(): Promise<QuizQuestion[]> {
    if (this.quizCache) {
      return this.quizCache;
    }
    const url = `${environment.supabaseUrl}/rest/v1/quizdata?select=*`;
    const headers = new HttpHeaders({
      apikey: environment.supabaseKey,
      Authorization: `Bearer ${environment.supabaseKey}`,
      Accept: 'application/json',
    });

    try {
      const data = await firstValueFrom(
        this.http.get<QuizQuestion[]>(url, { headers }),
      );
      this.quizCache = data ?? [];
      return this.quizCache;
    } catch (error) {
      console.error('Supabase QuizData konnten nicht geladen werden:', error);
      return [];
    }
  }
}
