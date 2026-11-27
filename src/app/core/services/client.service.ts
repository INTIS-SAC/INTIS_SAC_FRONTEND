import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../../src/environments/environment';
import { Client, CreateClientDto } from '../models/client.model';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private http = inject(HttpClient);

  readonly clients = signal<Client[]>([]);
  readonly loading = signal(false);

  load(): void {
    this.loading.set(true);
    this.http.get<Client[]>(`${environment.apiUrl}/clients`).subscribe({
      next: (data) => {
        this.clients.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error cargando clientes', err);
        this.loading.set(false);
      },
    });
  }

  add(dto: CreateClientDto): Observable<Client> {
    return this.http
      .post<Client>(`${environment.apiUrl}/clients`, dto)
      .pipe(tap(c => this.clients.update(list => [...list, c])));
  }

  remove(id: number): Observable<void> {
    return this.http
      .delete<void>(`${environment.apiUrl}/clients/${id}`)
      .pipe(tap(() => this.clients.update(list => list.filter(c => c.id !== id))));
  }
}