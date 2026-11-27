import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../../src/environments/environment';
import { User, CreateUserDto } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);

  readonly users = signal<User[]>([]);
  readonly loading = signal(false);

  load(): void {
    this.loading.set(true);
    this.http.get<User[]>(`${environment.apiUrl}/users`).subscribe({
      next: (data) => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error cargando usuarios', err);
        this.loading.set(false);
      },
    });
  }

  add(dto: CreateUserDto): Observable<User> {
    return this.http
      .post<User>(`${environment.apiUrl}/users`, dto)
      .pipe(tap(u => this.users.update(list => [...list, u])));
  }

  update(id: number, dto: Partial<CreateUserDto>): Observable<User> {
    return this.http
      .put<User>(`${environment.apiUrl}/users/${id}`, dto)
      .pipe(
        tap(u =>
          this.users.update(list => list.map(x => (x.id === id ? u : x)))
        )
      );
  }

  remove(id: number): Observable<void> {
    return this.http
      .delete<void>(`${environment.apiUrl}/users/${id}`)
      .pipe(
        tap(() =>
          this.users.update(list => list.filter(x => x.id !== id))
        )
      );
  }
}