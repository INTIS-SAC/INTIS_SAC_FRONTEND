import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  pass = '';
  loading = signal(false);
  error = signal(false);

  onSubmit() {
    if (this.loading()) return;

    if (!this.email.includes('@') || this.pass.length < 6) {
      this.error.set(true);
      return;
    }

    this.loading.set(true);
    this.error.set(false);

    this.auth.login(this.email, this.pass).subscribe({
      next: () => {
        this.loading.set(false);
        const role = this.auth.role();
        // ✅ FIX: todos los no-Administradores van a /resources
        const home = role === 'Administrador' ? '/users' : '/resources';
        this.router.navigate([home]);
      },
      error: (err) => {
        console.error('Login error:', err);
        this.loading.set(false);
        this.error.set(true);
      },
    });
  }
}