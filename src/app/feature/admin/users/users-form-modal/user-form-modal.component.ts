import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateUserDto, UserRole } from '../../../../core/models/user.model';

@Component({
  selector: 'app-user-form-modal',
  imports: [FormsModule],
  templateUrl: './user-form-modal.component.html',
})
export class UserFormModalComponent {
  @Output() saved = new EventEmitter<CreateUserDto>();
  @Output() cancelled = new EventEmitter<void>();

  loading = signal(false);
  error = signal<string | null>(null);

  roles: UserRole[] = ['Administrador', 'Técnico', 'Auditor', 'Solicitante'];

  form: CreateUserDto = {
    name: '',
    email: '',
    password: '',
    clientName: '',
    area: '',
    cargo: '',
    role: 'Solicitante',
    date: new Date().toISOString().substring(0, 10),
  };

  onSubmit() {
    this.error.set(null);

    if (!this.form.name || !this.form.email || this.form.password.length < 6) {
      this.error.set('Nombre, correo y contraseña (mín 6) son obligatorios.');
      return;
    }

    this.loading.set(true);
    this.saved.emit(this.form);
  }

  onCancel() {
    this.cancelled.emit();
  }
}