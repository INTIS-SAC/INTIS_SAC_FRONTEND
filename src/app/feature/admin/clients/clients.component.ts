import { Component, inject } from '@angular/core';
import { ClientService } from '../../../core/services/client.service';

@Component({
  selector: 'app-clients',
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss'
})
export class ClientsComponent {
  clientService = inject(ClientService);

  newClient() {
    alert('Función de guardar nuevo cliente en desarrollo');
  }
}