import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Formation } from '../../core/models/formation.model';
import { FormationService } from '../../core/services/formation.service';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-formation-list',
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
    MatSortModule,
    MatSnackBarModule,
    MatTabsModule,
    MatChipsModule,
    MatTooltipModule
  ],
  templateUrl: './formation-list.component.html',
  styleUrls: ['./formation-list.component.scss']
})
export class FormationListComponent implements OnInit {

  // Formations
  displayedColumns: string[] = ['titre', 'typeFormation', 'niveau', 'dateDebut', 'dateFin', 'nombreFemmes', 'nombreHommes', 'actions'];
  dataSource = new MatTableDataSource<Formation>([]);
  @ViewChild('formationPaginator') paginator!: MatPaginator;
  @ViewChild('formationSort') sort!: MatSort;

  // Formateurs
  formateurColumns: string[] = ['nom', 'prenom', 'email', 'telephone', 'typeFormateur', 'actions'];
  formateurDataSource = new MatTableDataSource<any>([]);
  @ViewChild('formateurPaginator') formateurPaginator!: MatPaginator;
  @ViewChild('formateurSort') formateurSort!: MatSort;

  // Emploi du temps
  emploiColumns: string[] = ['jour', 'heureDebut', 'heureFin', 'matiere', 'formateur', 'salle', 'actions'];
  emploiDataSource = new MatTableDataSource<any>([]);
  @ViewChild('emploiPaginator') emploiPaginator!: MatPaginator;

  private apiUrl = 'http://localhost:3000/api';

  constructor(
    private formationService: FormationService,
    private http: HttpClient,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadFormations();
    this.loadFormateurs();
    this.loadEmploisDuTemps();
  }

  loadFormations(): void {
    this.formationService.getAll().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: () => this.snackBar.open('Erreur chargement formations', 'Fermer', { duration: 3000 })
    });
  }

  loadFormateurs(): void {
    this.http.get<any[]>(`${this.apiUrl}/formateurs`).subscribe({
      next: (data) => {
        this.formateurDataSource.data = data;
        this.formateurDataSource.paginator = this.formateurPaginator;
        this.formateurDataSource.sort = this.formateurSort;
      },
      error: () => this.snackBar.open('Erreur chargement formateurs', 'Fermer', { duration: 3000 })
    });
  }

  loadEmploisDuTemps(): void {
    this.http.get<any[]>(`${this.apiUrl}/emplois-du-temps`).subscribe({
      next: (data) => {
        this.emploiDataSource.data = data;
        this.emploiDataSource.paginator = this.emploiPaginator;
      },
      error: () => this.snackBar.open('Erreur chargement emplois du temps', 'Fermer', { duration: 3000 })
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  applyFilterFormateur(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.formateurDataSource.filter = filterValue.trim().toLowerCase();
  }

  deleteFormation(id: number): void {
    if (confirm('Supprimer cette formation ?')) {
      this.formationService.delete(id).subscribe({
        next: () => {
          this.snackBar.open('Formation supprimee', 'Fermer', { duration: 3000 });
          this.loadFormations();
        },
        error: () => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
      });
    }
  }

  deleteFormateur(id: number): void {
    if (confirm('Supprimer ce formateur ?')) {
      this.http.delete(`${this.apiUrl}/formateurs/${id}`).subscribe({
        next: () => {
          this.snackBar.open('Formateur supprime', 'Fermer', { duration: 3000 });
          this.loadFormateurs();
        },
        error: () => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
      });
    }
  }

  deleteEmploi(id: number): void {
    if (confirm('Supprimer cet emploi du temps ?')) {
      this.http.delete(`${this.apiUrl}/emplois-du-temps/${id}`).subscribe({
        next: () => {
          this.snackBar.open('Emploi du temps supprime', 'Fermer', { duration: 3000 });
          this.loadEmploisDuTemps();
        },
        error: () => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
      });
    }
  }

  getTypeFormateurColor(type: string): string {
    const colors: any = {
      'ENSEIGNANT': 'blue',
      'ENSEIGNANT_ASSOCIE': 'green',
      'TUTEUR': 'orange',
      'RESPONSABLE': 'purple'
    };
    return colors[type] || 'gray';
  }

  getTypeFormateurLabel(type: string): string {
    const labels: any = {
      'ENSEIGNANT': 'Enseignant',
      'ENSEIGNANT_ASSOCIE': 'Enseignant associé',
      'TUTEUR': 'Tuteur',
      'RESPONSABLE': 'Responsable'
    };
    return labels[type] || type || '';
  }
}