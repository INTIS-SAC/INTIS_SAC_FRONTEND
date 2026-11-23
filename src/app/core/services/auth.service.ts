import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, of, delay } from 'rxjs';
import { environment } from '../../../../src/environments/environment';

export type AppRole = 'admin' | 'tech';

interface LoginResponse {
  token: string;
  user: { id: number; name: string; role: AppRole };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _token = signal<string | null>(localStorage.getItem('intis_token'));
  private _role = signal<AppRole>((localStorage.getItem('intis_role') as AppRole) || 'admin');
  private _userName = signal<string>(localStorage.getItem('intis_user') || 'Admin User');

  readonly isAuthenticated = computed(() => !!this._token());
  readonly role = this._role.asReadonly();
  readonly userName = this._userName.asReadonly();
  readonly token = this._token.asReadonly();

  constructor(private http: HttpClient) {}

  // MOCK – reemplazar con this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, {user, pass})
  login(user: string, pass: string): Observable<LoginResponse> {
    const mockRole: AppRole = user.toLowerCase().includes('tec') ? 'tech' : 'admin';
    const mock: LoginResponse = {
      token: 'mock-jwt-' + Date.now(),
      user: { id: 1, name: user, role: mockRole }
    };
    return of(mock).pipe(
      delay(500),
      tap(res => {
        this._token.set(res.token);
        this._role.set(res.user.role);
        this._userName.set(res.user.name);
        localStorage.setItem('intis_token', res.token);
        localStorage.setItem('intis_role', res.user.role);
        localStorage.setItem('intis_user', res.user.name);
      })
    );
  }

  setRole(role: AppRole): void {
    this._role.set(role);
    localStorage.setItem('intis_role', role);
  }

  logout(): void {
    this._token.set(null);
    localStorage.removeItem('intis_token');
    localStorage.removeItem('intis_role');
    localStorage.removeItem('intis_user');
  }
}