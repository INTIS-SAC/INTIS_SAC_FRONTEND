import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../../src/environments/environment';

export type AppRole = 'admin' | 'tech' | 'auditor' | 'solicitante';

interface BackendUser {
  id: number;
  name: string;
  email: string;
  role: AppRole;
  clientName?: string;
  area?: string;
}

interface LoginResponse {
  access_token: string;
  user: BackendUser;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _token = signal<string | null>(localStorage.getItem('intis_token'));
  private _role = signal<AppRole | null>(
    (localStorage.getItem('intis_role') as AppRole | null) ?? null
  );
  private _userName = signal<string>(localStorage.getItem('intis_user') ?? '');

  readonly isAuthenticated = computed(() => !!this._token());
  readonly role = this._role.asReadonly();
  readonly userName = this._userName.asReadonly();
  readonly token = this._token.asReadonly();

  constructor(private http: HttpClient) {}

  checkAuth(): boolean {
    return !!this._token();
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/auth/login`, { email, password })
      .pipe(
        tap(res => {
          this._token.set(res.access_token);
          this._role.set(res.user.role);
          this._userName.set(res.user.name);
          localStorage.setItem('intis_token', res.access_token);
          localStorage.setItem('intis_role', res.user.role);
          localStorage.setItem('intis_user', res.user.name);
        })
      );
  }

  /** Solo para dev/demo */
  setRole(role: AppRole): void {
    this._role.set(role);
    localStorage.setItem('intis_role', role);
  }

  logout(): void {
    this._token.set(null);
    this._role.set(null);
    this._userName.set('');
    localStorage.removeItem('intis_token');
    localStorage.removeItem('intis_role');
    localStorage.removeItem('intis_user');
  }
}