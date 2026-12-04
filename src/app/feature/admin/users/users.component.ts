import { Component, inject, signal, OnInit } from '@angular/core';
import { UserService } from '../../../core/services/user.service';
import { UserFormModalComponent } from './users-form-modal/user-form-modal.component';
import { CreateUserDto } from '../../../core/models/user.model';

@Component({
  selector: 'app-users',
  imports: [UserFormModalComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent implements OnInit {
  userService = inject(UserService);
  showModal = signal(false);

  ngOnInit() {
    this.userService.load();
  }

  openModal() {
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
  }

  onSaved(dto: CreateUserDto) {
    this.userService.add(dto).subscribe({
      next: () => this.closeModal(),
      error: (err) => {
        console.error('Error al crear usuario', err);
        alert('No se pudo crear el usuario: ' + (err.error?.message ?? err.message));
      },
    });
  }
}