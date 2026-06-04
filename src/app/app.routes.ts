import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { MainLayoutComponent } from './core/layout/main-layout.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./modules/auth/components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./modules/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'administration',
        canActivate: [roleGuard(['ADMIN', 'ADMINISTRATIF'])],
        loadComponent: () => import('./modules/administration/administration.component').then(m => m.AdministrationComponent)
      },
      {
        path: 'communication',
        loadComponent: () => import('./modules/communication/communication.component').then(m => m.CommunicationComponent)
      },
      {
        path: 'insertion',
        canActivate: [roleGuard(['ADMIN', 'APPUI_INSERTION'])],
        loadComponent: () => import('./modules/insertion/insertion.component').then(m => m.InsertionComponent)
      },
      {
        path: 'etudiants',
        loadComponent: () => import('./modules/etudiants/components/etudiant-list/etudiant-list.component').then(m => m.EtudiantListComponent)
      },
      {
        path: 'formations',
        loadComponent: () => import('./modules/formations/formation-list.component').then(m => m.FormationListComponent)
      }
    ]
  },
  { path: '**', redirectTo: 'login' }
];