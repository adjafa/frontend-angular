import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CompteRendu } from '../models/compte-rendu.model';

@Injectable({ providedIn: 'root' })
export class CompteRenduService {
  private apiUrl = 'http://localhost:3000/api/comptes-rendus';

  constructor(private http: HttpClient) {}

  getAll(): Observable<CompteRendu[]> {
    return this.http.get<CompteRendu[]>(this.apiUrl);
  }

  getByType(type: string): Observable<CompteRendu[]> {
    return this.http.get<CompteRendu[]>(`${this.apiUrl}/type/${type}`);
  }

  create(cr: CompteRendu): Observable<CompteRendu> {
    return this.http.post<CompteRendu>(this.apiUrl, cr);
  }

  update(id: number, cr: CompteRendu): Observable<CompteRendu> {
    return this.http.put<CompteRendu>(`${this.apiUrl}/${id}`, cr);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}