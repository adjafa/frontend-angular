import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Courrier } from '../models/courrier.model';

@Injectable({ providedIn: 'root' })
export class CourrierService {
  private apiUrl = 'http://localhost:3000/api/courriers';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Courrier[]> {
    return this.http.get<Courrier[]>(this.apiUrl);
  }

  getByType(type: string): Observable<Courrier[]> {
    return this.http.get<Courrier[]>(`${this.apiUrl}/type/${type}`);
  }

  create(courrier: Courrier): Observable<Courrier> {
    return this.http.post<Courrier>(this.apiUrl, courrier);
  }

  update(id: number, courrier: Courrier): Observable<Courrier> {
    return this.http.put<Courrier>(`${this.apiUrl}/${id}`, courrier);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}