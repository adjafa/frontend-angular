import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Stage } from '../models/stage.model';

@Injectable({ providedIn: 'root' })
export class StageService {
  private apiUrl = 'http://localhost:3000/api/stages';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Stage[]> {
    return this.http.get<Stage[]>(this.apiUrl);
  }

  getByEtudiant(etudiantId: number): Observable<Stage[]> {
    return this.http.get<Stage[]>(`${this.apiUrl}/etudiant/${etudiantId}`);
  }

  create(stage: Stage): Observable<Stage> {
    return this.http.post<Stage>(this.apiUrl, stage);
  }

  update(id: number, stage: Stage): Observable<Stage> {
    return this.http.put<Stage>(`${this.apiUrl}/${id}`, stage);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}