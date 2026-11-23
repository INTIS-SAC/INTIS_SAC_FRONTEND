import { Injectable, signal } from '@angular/core';
import { Client } from '../models/client.model';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private _clients = signal<Client[]>([
    { id: 1, name: 'INTIS SAC (Interno)', sector: 'Tecnología', areas: 'TI, Soporte, RRHH, Administración', active: true },
    { id: 2, name: 'Cliente A Corp', sector: 'Finanzas', areas: 'Operaciones, Sistemas, Caja', active: true },
    { id: 3, name: 'Empresa B S.A.', sector: 'Retail', areas: 'Ventas, Logística, Almacén', active: true }
  ]);
  readonly clients = this._clients.asReadonly();
}