import { Injectable, signal } from '@angular/core';
import { Credential } from '../models/credential.model';

@Injectable({ providedIn: 'root' })
export class CredentialService {
  private _creds = signal<Credential[]>([
    { id: 1, resId: 1, resName: 'Firewall Perimetral HQ', user: 'admin_fw', pass: 'S3cur3P@ssw0rd2024!', expiryDays: 12 },
    { id: 2, resId: 2, resName: 'Servidor AD Central', user: 'administrator', pass: 'C0mpl3x#2024Admin', expiryDays: 45 },
    { id: 3, resId: 3, resName: 'CCTV Recepción', user: 'admin', pass: 'Cam123456', expiryDays: 2 }
  ]);
  readonly credentials = this._creds.asReadonly();

  add(cred: Omit<Credential, 'id'>): void {
    const id = Math.max(...this._creds().map(c => c.id), 0) + 1;
    this._creds.update(list => [...list, { ...cred, id }]);
  }

  find(id: number): Credential | undefined {
    return this._creds().find(c => c.id === id);
  }
}