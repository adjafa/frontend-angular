import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Courrier } from '../../core/models/courrier.model';
import { Budget } from '../../core/models/budget.model';
import { CourrierService } from '../../core/services/courrier.service';
import { BudgetService } from '../../core/services/budget.service';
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
import { ExportService } from '../../core/services/export.service';

@Component({
  selector: 'app-administration',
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
  templateUrl: './administration.component.html',
  styleUrls: ['./administration.component.scss']
})
export class AdministrationComponent implements OnInit {

  courrierColumns: string[] = ['numero', 'type', 'objet', 'expediteur', 'dateCourrier', 'statut', 'actions'];
  courrierDataSource = new MatTableDataSource<Courrier>([]);
  @ViewChild('courrierPaginator') courrierPaginator!: MatPaginator;

  budgetColumns: string[] = ['annee', 'type', 'montantPrevu', 'montantRealise', 'actions'];
  budgetDataSource = new MatTableDataSource<Budget>([]);
  @ViewChild('budgetPaginator') budgetPaginator!: MatPaginator;

  personnelColumns: string[] = ['nom', 'prenom', 'email', 'telephone', 'role', 'actions'];
  personnelDataSource = new MatTableDataSource<any>([]);
  @ViewChild('personnelPaginator') personnelPaginator!: MatPaginator;
  @ViewChild('personnelSort') personnelSort!: MatSort;

  private apiUrl = 'http://localhost:3000/api';

  constructor(
    private courrierService: CourrierService,
    private budgetService: BudgetService,
    private http: HttpClient,
    private snackBar: MatSnackBar,
    private exportService: ExportService
  ) {}

  ngOnInit(): void {
    this.loadCourriers();
    this.loadBudgets();
    this.loadPersonnel();
  }

  loadCourriers(): void {
    this.courrierService.getAll().subscribe({
      next: (data) => {
        this.courrierDataSource.data = data;
        this.courrierDataSource.paginator = this.courrierPaginator;
      },
      error: () => this.snackBar.open('Erreur courriers', 'Fermer', { duration: 3000 })
    });
  }

  loadBudgets(): void {
    this.budgetService.getAll().subscribe({
      next: (data) => {
        this.budgetDataSource.data = data;
        this.budgetDataSource.paginator = this.budgetPaginator;
      },
      error: () => this.snackBar.open('Erreur budgets', 'Fermer', { duration: 3000 })
    });
  }

  loadPersonnel(): void {
    this.http.get<any[]>(`${this.apiUrl}/utilisateurs`).subscribe({
      next: (data) => {
        this.personnelDataSource.data = data;
        this.personnelDataSource.paginator = this.personnelPaginator;
        this.personnelDataSource.sort = this.personnelSort;
      },
      error: () => this.snackBar.open('Erreur chargement personnel', 'Fermer', { duration: 3000 })
    });
  }

  applyFilterPersonnel(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.personnelDataSource.filter = filterValue.trim().toLowerCase();
  }

  applyFilterCourrier(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.courrierDataSource.filter = filterValue.trim().toLowerCase();
  }

  applyFilterBudget(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.budgetDataSource.filter = filterValue.trim().toLowerCase();
  }

  deleteCourrier(id: number): void {
    if (confirm('Supprimer ce courrier ?')) {
      this.courrierService.delete(id).subscribe({
        next: () => {
          this.snackBar.open('Courrier supprime', 'Fermer', { duration: 3000 });
          this.loadCourriers();
        },
        error: () => this.snackBar.open('Erreur', 'Fermer', { duration: 3000 })
      });
    }
  }

  deleteBudget(id: number): void {
    if (confirm('Supprimer ce budget ?')) {
      this.budgetService.delete(id).subscribe({
        next: () => {
          this.snackBar.open('Budget supprime', 'Fermer', { duration: 3000 });
          this.loadBudgets();
        },
        error: () => this.snackBar.open('Erreur', 'Fermer', { duration: 3000 })
      });
    }
  }

  deletePersonnel(id: number): void {
    if (confirm('Supprimer ce membre du personnel ?')) {
      this.http.delete(`${this.apiUrl}/utilisateurs/${id}`).subscribe({
        next: () => {
          this.snackBar.open('Personnel supprime', 'Fermer', { duration: 3000 });
          this.loadPersonnel();
        },
        error: () => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
      });
    }
  }

  getRoleLabel(role: any): string {
    const nom = role?.nom || role;
    const labels: any = {
      'ADMIN': 'Administrateur',
      'ADMINISTRATIF': 'Administratif',
      'ENSEIGNANT': 'Enseignant',
      'APPUI_INSERTION': 'Appui Insertion',
      'ETUDIANT': 'Etudiant',
      'TUTEUR': 'Tuteur'
    };
    return labels[nom] || nom || '';
  }

  getRoleColor(role: any): string {
    const nom = role?.nom || role;
    const colors: any = {
      'ADMIN': 'red',
      'ADMINISTRATIF': 'blue',
      'ENSEIGNANT': 'green',
      'APPUI_INSERTION': 'orange',
      'ETUDIANT': 'purple',
      'TUTEUR': 'teal'
    };
    return colors[nom] || 'gray';
  }

  getStatutColor(statut: string): string {
    const colors: any = {
      'RECU': 'blue',
      'TRAITE': 'green',
      'EN_ATTENTE': 'orange',
      'ARCHIVE': 'purple'
    };
    return colors[statut] || 'gray';
  }

  exportCourriersPDF(): void {
    this.exportService.exportCourriersPdf().subscribe({
      next: (blob) => this.exportService.telechargerFichier(blob, 'courriers.pdf'),
      error: () => this.snackBar.open('Erreur export PDF', 'Fermer', { duration: 3000 })
    });
  }

  exportCourriersExcel(): void {
    this.exportService.exportCourriersExcel().subscribe({
      next: (blob) => this.exportService.telechargerFichier(blob, 'courriers.xlsx'),
      error: () => this.snackBar.open('Erreur export Excel', 'Fermer', { duration: 3000 })
    });
  }

  exportPersonnelPDF(): void {
    this.exportService.exportPersonnelPdf().subscribe({
      next: (blob) => this.exportService.telechargerFichier(blob, 'personnel.pdf'),
      error: () => this.snackBar.open('Erreur export PDF', 'Fermer', { duration: 3000 })
    });
  }

  exportPersonnelExcel(): void {
    this.exportService.exportPersonnelExcel().subscribe({
      next: (blob) => this.exportService.telechargerFichier(blob, 'personnel.xlsx'),
      error: () => this.snackBar.open('Erreur export Excel', 'Fermer', { duration: 3000 })
    });
  }
}