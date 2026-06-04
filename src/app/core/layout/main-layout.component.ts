import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent {
  menuItems = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard', roles: ['ADMIN', 'ADMINISTRATIF', 'ENSEIGNANT', 'APPUI_INSERTION', 'ETUDIANT'] },
    { label: 'Administration', icon: 'admin_panel_settings', route: '/administration', roles: ['ADMIN', 'ADMINISTRATIF'] },
    { label: 'Communication', icon: 'forum', route: '/communication', roles: ['ADMIN', 'ADMINISTRATIF', 'ENSEIGNANT'] },
    { label: 'Insertion', icon: 'work', route: '/insertion', roles: ['ADMIN', 'APPUI_INSERTION'] },
    { label: 'Etudiants', icon: 'school', route: '/etudiants', roles: ['ADMIN', 'ADMINISTRATIF', 'ENSEIGNANT'] },
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  getUserRole(): string {
    return this.authService.getUserRole() || '';
  }

  getUserName(): string {
    return this.authService.getUserName() || 'Utilisateur';
  }

  hasAccess(roles: string[]): boolean {
    return roles.includes(this.getUserRole());
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}