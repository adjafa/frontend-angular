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
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-communication',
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
    MatChipsModule,
    MatDialogModule
  ],
  templateUrl: './communication.component.html',
  styleUrls: ['./communication.component.scss']
})
export class CommunicationComponent implements OnInit {
  compteRenduColumns: string[] = ['titre', 'type', 'date', 'redacteur', 'actions'];
  compteRenduDataSource = new MatTableDataSource<any>([]);
  @ViewChild('compteRenduPaginator') compteRenduPaginator!: MatPaginator;

  private apiUrl = 'http://localhost:3000/api';

  constructor(
    private http: HttpClient,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadCompteRendus();
  }

  loadCompteRendus(): void {
    this.http.get<any[]>(`${this.apiUrl}/comptes-rendus`).subscribe({
      next: (data) => {
        this.compteRenduDataSource.data = data;
        this.compteRenduDataSource.paginator = this.compteRenduPaginator;
      },
      error: () => this.snackBar.open('Erreur chargement comptes rendus', 'Fermer', { duration: 3000 })
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.compteRenduDataSource.filter = filterValue.trim().toLowerCase();
  }

  deleteCompteRendu(id: number): void {
    if (confirm('Supprimer ce compte rendu ?')) {
      this.http.delete(`${this.apiUrl}/comptes-rendus/${id}`).subscribe({
        next: () => {
          this.snackBar.open('Compte rendu supprimé', 'Fermer', { duration: 3000 });
          this.loadCompteRendus();
        },
        error: () => this.snackBar.open('Erreur suppression', 'Fermer', { duration: 3000 })
      });
    }
  }

  getTypeColor(type: string): string {
    const colors: any = {
      'REUNION': 'blue',
      'SEMINAIRE': 'green',
      'WEBINAIRE': 'orange',
      'CONSEIL': 'purple',
      'RENCONTRE': 'teal'
    };
    return colors[type] || 'gray';
  }
}
