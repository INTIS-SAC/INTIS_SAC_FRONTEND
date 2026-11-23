import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService, AppRole } from '../../../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent {
  auth = inject(AuthService);
  private router = inject(Router);

  onRoleChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value as AppRole;
    this.auth.setRole(value);
    // Redirigir según rol
    this.router.navigate([value === 'admin' ? '/users' : '/resources']);
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}