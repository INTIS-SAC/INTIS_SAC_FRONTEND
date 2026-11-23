import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  user = '';
  pass = '';
  loading = signal(false);
  error = signal(false);

  onSubmit() {
    if (this.user.length < 3) {
      this.error.set(true);
      return;
    }
    this.loading.set(true);
    this.auth.login(this.user, this.pass).subscribe({
      next: () => {
        this.loading.set(false);
        const home = this.auth.role() === 'admin' ? '/users' : '/resources';
        this.router.navigate([home]);
      },
      error: () => {
        this.loading.set(false);
        this.error.set(true);
      }
    });
  }
}