import { Injectable, signal } from '@angular/core';
import { AuditEntry } from '../models/audit.model';

@Injectable({ providedIn: 'root' })
export class AuditService {
  private _entries = signal<AuditEntry[]>([
    { id: 0, time: new Date().toLocaleTimeString(), message: 'Sistema iniciado. Módulo de bóveda listo.', severity: 'info' }
  ]);
  readonly entries = this._entries.asReadonly();

  log(message: string, severity: AuditEntry['severity'] = 'info'): void {
    const id = Date.now();
    this._entries.update(list => [
      ...list,
      { id, time: new Date().toLocaleTimeString(), message, severity }
    ]);
  }
}