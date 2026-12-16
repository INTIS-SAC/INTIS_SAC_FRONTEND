import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { MainLayoutComponent } from './shared/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./feature/auth/login/login.component').then(m => m.LoginComponent),
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'users', pathMatch: 'full' },

      // ─── ADMIN ───
      {
        path: 'users',
        loadComponent: () =>
          import('./feature/admin/users/users.component').then(m => m.UsersComponent),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] },
      },
      {
        path: 'clients',
        loadComponent: () =>
          import('./feature/admin/clients/clients.component').then(m => m.ClientsComponent),
        canActivate: [roleGuard],
        data: { roles: ['Administrador'] },
      },

      // ─── TÉCNICO + ADMIN + AUDITOR + SOLICITANTE ───
      {
        path: 'resources',
        loadComponent: () =>
          import('./feature/tech/resources/resources.component').then(m => m.ResourcesComponent),
        canActivate: [roleGuard],
        // ✅ FIX: Auditor y Solicitante incluidos
        data: { roles: ['Administrador', 'Técnico', 'Auditor', 'Solicitante'] },
      },

      // ─── TÉCNICO + ADMIN ───
      {
        path: 'credentials',
        loadComponent: () =>
          import('./feature/tech/credentials/credentials.component').then(m => m.CredentialsComponent),
        canActivate: [roleGuard],
        data: { roles: ['Administrador', 'Técnico'] },
      },
    ],
  },
  { path: '**', redirectTo: '' },
];