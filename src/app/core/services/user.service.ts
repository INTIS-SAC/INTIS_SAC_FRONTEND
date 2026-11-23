import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UserService {
  private _users = signal<User[]>([
    { id: 1, name: 'Carlos Mendoza', email: 'cmendoza@intis.com', area: 'TI', cargo: 'Admin Redes', role: 'Administrador', date: '2022-01-10', active: true },
    { id: 2, name: 'Ana Silva', email: 'asilva@intis.com', area: 'Soporte', cargo: 'Técnico L2', role: 'Técnico', date: '2023-05-15', active: true },
    { id: 3, name: 'Luis Rivas', email: 'lrivas@clientea.com', area: 'Operaciones', cargo: 'Gerente', role: 'Solicitante', date: '2021-11-20', active: true }
  ]);
  readonly users = this._users.asReadonly();

  constructor(private http: HttpClient) {}

  // MOCK – reemplazar con GET
  // list(): Observable<User[]> { return this.http.get<User[]>(`${environment.apiUrl}/users`); }

  add(user: Omit<User, 'id' | 'active'>): void {
    const id = Math.max(...this._users().map(u => u.id), 0) + 1;
    this._users.update(list => [...list, { ...user, id, active: true }]);
  }
}