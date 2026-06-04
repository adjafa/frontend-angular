import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTabsModule } from '@angular/material/tabs';
import { MatExpansionModule } from '@angular/material/expansion';
import { ExportService } from '../../../../core/services/export.service';

@Component({
  selector: 'app-etudiant-list',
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
    MatChipsModule,
    MatTooltipModule,
    MatTabsModule,
    MatExpansionModule
  ],
  templateUrl: './etudiant-list.component.html',
  styleUrls: ['./etudiant-list.component.scss']
})
export class EtudiantListComponent implements OnInit {

  displayedColumns: string[] = ['ine', 'nom', 'prenom', 'dateNaissance', 'formation', 'promo', 'anneeDebut', 'actions'];
  dataSource = new MatTableDataSource<any>([]);
  @ViewChild('etudiantPaginator') paginator!: MatPaginator;
  @ViewChild('etudiantSort') sort!: MatSort;
  totalEtudiants = 0;
  loading = true;

  diplomeColumns: string[] = ['etudiant', 'intitule', 'niveau', 'anneeObtention', 'etablissement', 'actions'];
  diplomeDataSource = new MatTableDataSource<any>([]);
  @ViewChild('diplomePaginator') diplomePaginator!: MatPaginator;

  autreFormationColumns: string[] = ['etudiant', 'intitule', 'type', 'annee', 'duree', 'actions'];
  autreFormationDataSource = new MatTableDataSource<any>([]);
  @ViewChild('autreFormationPaginator') autreFormationPaginator!: MatPaginator;

  private apiUrl = 'http://localhost:3000/api';

  constructor(
    private http: HttpClient,
    private snackBar: MatSnackBar,
    private exportService: ExportService
  ) {}

  ngOnInit(): void {
    this.loadEtudiants();
    this.loadDiplomes();
    this.loadAutresFormations();
  }

  loadEtudiants(): void {
    this.loading = true;
    this.http.get<any[]>(`${this.apiUrl}/etudiants`).subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.totalEtudiants = data.length;
        this.loading = false;
      },
      error: () => {
        this.snackBar.open('Erreur chargement étudiants', 'Fermer', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  loadDiplomes(): void {
    this.http.get<any[]>(`${this.apiUrl}/diplomes`).subscribe({
      next: (data) => {
        this.diplomeDataSource.data = data;
        this.diplomeDataSource.paginator = this.diplomePaginator;
      },
      error: () => this.snackBar.open('Erreur chargement diplômes', 'Fermer', { duration: 3000 })
    });
  }

  loadAutresFormations(): void {
    this.http.get<any[]>(`${this.apiUrl}/autres-formations`).subscribe({
      next: (data) => {
        this.autreFormationDataSource.data = data;
        this.autreFormationDataSource.paginator = this.autreFormationPaginator;
      },
      error: () => this.snackBar.open('Erreur chargement autres formations', 'Fermer', { duration: 3000 })
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  applyFilterDiplome(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.diplomeDataSource.filter = filterValue.trim().toLowerCase();
  }

  applyFilterAutreFormation(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.autreFormationDataSource.filter = filterValue.trim().toLowerCase();
  }

  deleteEtudiant(id: number): void {
    if (confirm('Supprimer cet étudiant ?')) {
      this.http.delete(`${this.apiUrl}/etudiants/${id}`).subscribe({
        next: () => {
          this.snackBar.open('Etudiant supprimé', 'Fermer', { duration: 3000 });
          this.loadEtudiants();
        },
        error: () => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
      });
    }
  }

  deleteDiplome(id: number): void {
    if (confirm('Supprimer ce diplôme ?')) {
      this.http.delete(`${this.apiUrl}/diplomes/${id}`).subscribe({
        next: () => {
          this.snackBar.open('Diplôme supprimé', 'Fermer', { duration: 3000 });
          this.loadDiplomes();
        },
        error: () => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
      });
    }
  }

  deleteAutreFormation(id: number): void {
    if (confirm('Supprimer cette formation ?')) {
      this.http.delete(`${this.apiUrl}/autres-formations/${id}`).subscribe({
        next: () => {
          this.snackBar.open('Formation supprimée', 'Fermer', { duration: 3000 });
          this.loadAutresFormations();
        },
        error: () => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
      });
    }
  }

  getAge(dateNaissance: string): number {
    const today = new Date();
    const birth = new Date(dateNaissance);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age;
  }

  getNiveauColor(niveau: string): string {
    const colors: any = {
      'LICENCE': 'blue',
      'MASTER': 'purple',
      'DOCTORAT': 'red',
      'BTS': 'green',
      'DUT': 'orange',
      'BAC': 'teal'
    };
    return colors[niveau?.toUpperCase()] || 'gray';
  }

  exportEtudiantsPDF(): void {
    this.exportService.exportEtudiantsPdf().subscribe({
      next: (blob) => this.exportService.telechargerFichier(blob, 'etudiants.pdf'),
      error: () => this.snackBar.open('Erreur export PDF', 'Fermer', { duration: 3000 })
    });
  }

  exportEtudiantsExcel(): void {
    this.exportService.exportEtudiantsExcel().subscribe({
      next: (blob) => this.exportService.telechargerFichier(blob, 'etudiants.xlsx'),
      error: () => this.snackBar.open('Erreur export Excel', 'Fermer', { duration: 3000 })
    });
  }
}