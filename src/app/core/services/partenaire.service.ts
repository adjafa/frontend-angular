import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Partenaire } from '../models/partenaire.model';

@Injectable({ providedIn: 'root' })
export class PartenaireService {
  private apiUrl = 'http://localhost:3000/api/partenaires';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Partenaire[]> {
    return this.http.get<Partenaire[]>(this.apiUrl);
  }

  create(partenaire: Partenaire): Observable<Partenaire> {
    return this.http.post<Partenaire>(this.apiUrl, partenaire);
  }

  update(id: number, partenaire: Partenaire): Observable<Partenaire> {
    return this.http.put<Partenaire>(`${this.apiUrl}/${id}`, partenaire);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}