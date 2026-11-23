import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Resource } from '../../../../core/models/resource.model';

@Component({
  selector: 'app-resource-form-modal',
  imports: [FormsModule],
  templateUrl: './resource-form-modal.component.html',
  styleUrl: './resource-form-modal.component.scss'
})
export class ResourceFormModalComponent {
  saved = output<Omit<Resource, 'id'>>();
  cancelled = output<void>();

  model = {
    name: '',
    clientId: 2,
    clientName: 'Cliente A Corp',
    type: 'Red' as Resource['type'],
    crit: 'Alta' as Resource['crit']
  };

  submit() {
    this.saved.emit({ ...this.model });
  }
}