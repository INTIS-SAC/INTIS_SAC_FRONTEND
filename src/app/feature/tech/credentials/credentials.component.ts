import { Component, inject, signal } from '@angular/core';
import { CredentialService } from '../../../core/services/credential.service';
import { AuditService } from '../../../core/services/audit.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { AuditLogComponent } from '../../../shared/components/audit-log/audit-log.component';

@Component({
  selector: 'app-credentials',
  imports: [ConfirmDialogComponent, AuditLogComponent],
  templateUrl: './credentials.component.html',
  styleUrl: './credentials.component.scss'
})
export class CredentialsComponent {
  credService = inject(CredentialService);
  private audit = inject(AuditService);

  revealedId = signal<number | null>(null);
  pendingId = signal<number | null>(null);

  requestReveal(id: number) {
    this.pendingId.set(id);
  }

  cancelReveal() {
    this.pendingId.set(null);
  }

  confirmReveal() {
    const id = this.pendingId();
    if (id == null) return;
    const cred = this.credService.find(id);
    if (!cred) return;

    this.revealedId.set(id);
    this.audit.log(
      `ALERTA: Técnico solicitó revelar credencial del recurso "${cred.resName}". Acción registrada.`,
      'warning'
    );
    this.pendingId.set(null);

    setTimeout(() => {
      this.revealedId.set(null);
      this.audit.log(`Sistema: Credencial de "${cred.resName}" ofuscada nuevamente por timeout.`, 'info');
    }, 10000);
  }

  isRevealed(id: number): boolean {
    return this.revealedId() === id;
  }
}