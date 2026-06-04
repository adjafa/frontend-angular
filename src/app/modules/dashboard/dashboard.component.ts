import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  user: any;
  loading = true;
  today = new Date();

  stats = {
    etudiants: 0,
    courriers: 0,
    compteRendus: 0,
    stages: 0
  };

  private apiUrl = 'http://localhost:3000/api';

  constructor(
    private authService: AuthService,
    private http: HttpClient
  ) {
    this.user = this.authService.getCurrentUser();
  }

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.http.get<any[]>(`${this.apiUrl}/etudiants`).subscribe({
      next: (data) => this.stats.etudiants = data.length,
      error: () => this.stats.etudiants = 0
    });

    this.http.get<any[]>(`${this.apiUrl}/courriers`).subscribe({
      next: (data) => this.stats.courriers = data.length,
      error: () => this.stats.courriers = 0
    });

    this.http.get<any[]>(`${this.apiUrl}/comptes-rendus`).subscribe({
      next: (data) => this.stats.compteRendus = data.length,
      error: () => this.stats.compteRendus = 0
    });

    this.http.get<any[]>(`${this.apiUrl}/stages`).subscribe({
      next: (data) => {
        this.stats.stages = data.length;
        this.loading = false;
      },
      error: () => {
        this.stats.stages = 0;
        this.loading = false;
      }
    });
  }

  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 18) return 'Bon après-midi';
    return 'Bonsoir';
  }

  getRoleLabel(): string {
    const role = this.user.role;
    const labels: any = {
      'ADMIN': 'Administrateur',
      'ADMINISTRATIF': 'Personnel Administratif',
      'ENSEIGNANT': 'Enseignant',
      'APPUI_INSERTION': 'Appui à l\'Insertion',
      'ETUDIANT': 'Etudiant'
    };
    return labels[role || ''] || role || '';
  }
}