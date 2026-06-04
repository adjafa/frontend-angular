import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-insertion',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatSnackBarModule,
    MatTabsModule,
    MatChipsModule
  ],
  templateUrl: './insertion.component.html',
  styleUrls: ['./insertion.component.scss']
})
export class InsertionComponent implements OnInit {

  stageColumns: string[] = ['etudiant', 'entreprise', 'dateDebut', 'dateFin', 'statut', 'actions'];
  stageDataSource = new MatTableDataSource<any>([]);
  @ViewChild('stagePaginator') stagePaginator!: MatPaginator;

  partenaireColumns: string[] = ['nom', 'secteur', 'contact', 'actions'];
  partenaireDataSource = new MatTableDataSource<any>([]);
  @ViewChild('partenairePaginator') partenairePaginator!: MatPaginator;

  stats = {
    autoEmploi: 0,
    emploiSalarie: 0,
    enStage: 0,
    partenaires: 0
  };

  private apiUrl = 'http://localhost:3000/api';

  constructor(
    private http: HttpClient,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadStages();
    this.loadPartenaires();
    this.loadStats();
  }

  loadStages(): void {
    this.http.get<any[]>(`${this.apiUrl}/stages`).subscribe({
      next: (data) => {
        this.stageDataSource.data = data;
        this.stageDataSource.paginator = this.stagePaginator;
        this.stats.enStage = data.filter(s => s.statut === 'EN_COURS').length;
      },
      error: () => this.snackBar.open('Erreur chargement stages', 'Fermer', { duration: 3000 })
    });
  }

  loadPartenaires(): void {
    this.http.get<any[]>(`${this.apiUrl}/partenaires`).subscribe({
      next: (data) => {
        this.partenaireDataSource.data = data;
        this.partenaireDataSource.paginator = this.partenairePaginator;
        this.stats.partenaires = data.length;
      },
      error: () => this.snackBar.open('Erreur chargement partenaires', 'Fermer', { duration: 3000 })
    });
  }

  loadStats(): void {
    this.http.get<any[]>(`${this.apiUrl}/insertion/statistiques`).subscribe({
      next: (data: any) => {
        this.stats.autoEmploi = data.autoEmploi || 0;
        this.stats.emploiSalarie = data.emploiSalarie || 0;
      },
      error: () => {}
    });
  }

  applyFilterStage(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.stageDataSource.filter = filterValue.trim().toLowerCase();
  }

  applyFilterPartenaire(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.partenaireDataSource.filter = filterValue.trim().toLowerCase();
  }

  deleteStage(id: number): void {
    if (confirm('Supprimer ce stage ?')) {
      this.http.delete(`${this.apiUrl}/stages/${id}`).subscribe({
        next: () => {
          this.snackBar.open('Stage supprimé', 'Fermer', { duration: 3000 });
          this.loadStages();
        },
        error: () => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
      });
    }
  }

  deletePartenaire(id: number): void {
    if (confirm('Supprimer ce partenaire ?')) {
      this.http.delete(`${this.apiUrl}/partenaires/${id}`).subscribe({
        next: () => {
          this.snackBar.open('Partenaire supprimé', 'Fermer', { duration: 3000 });
          this.loadPartenaires();
        },
        error: () => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
      });
    }
  }

  getStatutColor(statut: string): string {
    const colors: any = {
      'EN_COURS': 'green',
      'TERMINE': 'blue',
      'ABANDONNE': 'red'
    };
    return colors[statut] || 'gray';
  }
}
