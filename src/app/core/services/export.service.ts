import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ExportService {
  private apiUrl = 'http://localhost:3000/api/exports';

  constructor(private http: HttpClient) {}

  exportEtudiantsPdf(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/etudiants/pdf`, { responseType: 'blob' });
  }

  exportEtudiantsExcel(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/etudiants/excel`, { responseType: 'blob' });
  }

  exportCourriersPdf(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/courriers/pdf`, { responseType: 'blob' });
  }

  exportCourriersExcel(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/courriers/excel`, { responseType: 'blob' });
  }

  exportPersonnelPdf(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/personnel/pdf`, { responseType: 'blob' });
  }

  exportPersonnelExcel(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/personnel/excel`, { responseType: 'blob' });
  }

  telechargerFichier(blob: Blob, nomFichier: string): void {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nomFichier;
    a.click();
    window.URL.revokeObjectURL(url);
  }
}