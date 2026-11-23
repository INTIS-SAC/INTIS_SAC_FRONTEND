import { Component, inject, signal, computed } from '@angular/core';
import { ResourceService } from '../../../core/services/resource.service';
import { CredentialService } from '../../../core/services/credential.service';
import { AuditService } from '../../../core/services/audit.service';
import { ResourceFormModalComponent } from '../../tech/resources/resource-form-modal/resource-form-modal.component';
import { Resource } from '../../../core/models/resource.model';

@Component({
  selector: 'app-resources',
  imports: [ResourceFormModalComponent],
  templateUrl: './resources.component.html',
  styleUrl: './resources.component.scss'
})
export class ResourcesComponent {
  resourceService = inject(ResourceService);
  private credentialService = inject(CredentialService);
  private audit = inject(AuditService);

  showModal = signal(false);

  totalResources = computed(() => this.resourceService.resources().length);
  highCrit = computed(() =>
    this.resourceService.resources().filter(r => r.crit === 'Alta').length
  );

  openModal() { this.showModal.set(true); }
  closeModal() { this.showModal.set(false); }

  onSaved(res: Omit<Resource, 'id'>) {
    const created = this.resourceService.add(res);
    this.credentialService.add({
      resId: created.id,
      resName: created.name,
      user: 'Por asignar',
      pass: 'N/A',
      expiryDays: 90
    });
    this.audit.log(`Técnico registró nuevo recurso: ${created.name}`);
    this.closeModal();
  }
}