import { Injectable, signal } from '@angular/core';
import { Resource } from '../models/resource.model';

@Injectable({ providedIn: 'root' })
export class ResourceService {
  private _resources = signal<Resource[]>([
    { id: 1, name: 'Firewall Perimetral HQ', clientId: 1, clientName: 'INTIS SAC', type: 'Red', crit: 'Alta' },
    { id: 2, name: 'Servidor AD Central', clientId: 2, clientName: 'Cliente A Corp', type: 'Sistemas', crit: 'Alta' },
    { id: 3, name: 'CCTV Recepción', clientId: 3, clientName: 'Empresa B S.A.', type: 'Cámaras', crit: 'Media' }
  ]);
  readonly resources = this._resources.asReadonly();

  add(res: Omit<Resource, 'id'>): Resource {
    const id = Math.max(...this._resources().map(r => r.id), 0) + 1;
    const full: Resource = { ...res, id };
    this._resources.update(list => [...list, full]);
    return full;
  }
}