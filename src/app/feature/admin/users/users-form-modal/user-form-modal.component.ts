import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../../../../core/models/user.model';

@Component({
  selector: 'app-user-form-modal',
  imports: [FormsModule],
  templateUrl: './user-form-modal.component.html',
  styleUrl: './user-form-modal.component.scss'
})
export class UserFormModalComponent {
  saved = output<Omit<User, 'id' | 'active'>>();
  cancelled = output<void>();

  model = {
    name: '',
    email: '',
    clientName: 'INTIS SAC (Interno)',
    area: '',
    cargo: '',
    role: 'Solicitante' as User['role'],
    date: new Date().toISOString().split('T')[0]
  };

  submit() {
    this.saved.emit({ ...this.model });
  }
}