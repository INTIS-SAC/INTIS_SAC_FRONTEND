import { Component, inject } from '@angular/core';
import { AuditService } from '../../../core/services/audit.service';

@Component({
  selector: 'app-audit-log',
  templateUrl: './audit-log.component.html',
  styleUrl: './audit-log.component.scss'
})
export class AuditLogComponent {
  audit = inject(AuditService);
}