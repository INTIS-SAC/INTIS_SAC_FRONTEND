import { Component, inject, signal } from '@angular/core';
import { UserService } from '../../../core/services/user.service';
import { UserFormModalComponent } from '../../../feature/admin/users/users-form-modal/user-form-modal.component';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-users',
  imports: [UserFormModalComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent {
  userService = inject(UserService);
  showModal = signal(false);

  openModal() { this.showModal.set(true); }
  closeModal() { this.showModal.set(false); }

  onSaved(user: Omit<User, 'id' | 'active'>) {
    this.userService.add(user);
    this.closeModal();
  }
}