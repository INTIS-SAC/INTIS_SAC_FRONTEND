import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../../core/services/client.service';
import { CreateClientDto } from '../../../core/models/client.model';

@Component({
  selector: 'app-clients',
  imports: [FormsModule],
  templateUrl: './clients.component.html',
})
export class ClientsComponent implements OnInit {
  clientService = inject(ClientService);
  showModal = signal(false);
  form: CreateClientDto = { name: '', sector: '', areas: '' };

  ngOnInit() {
    this.clientService.load();
  }

  openModal() { this.showModal.set(true); }
  closeModal() { this.showModal.set(false); }

  onSave() {
    if (!this.form.name || !this.form.sector) return;
    this.clientService.add(this.form).subscribe({
      next: () => {
        this.form = { name: '', sector: '', areas: '' };
        this.closeModal();
      },
      error: (err) => alert('Error: ' + err.message),
    });
  }
}