import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.scss'
})
export class ConfirmDialogComponent {
  title = input<string>('Confirmar Acción');
  message = input<string>('¿Está seguro de realizar esta acción?');
  confirmText = input<string>('Confirmar');
  cancelText = input<string>('Cancelar');
  severity = input<'info' | 'warning' | 'danger'>('warning');

  confirmed = output<void>();
  cancelled = output<void>();

  iconClass(): string {
    switch (this.severity()) {
      case 'danger':  return 'ph-warning-octagon text-red-600';
      case 'info':    return 'ph-info text-blue-600';
      default:        return 'ph-warning text-yellow-600';
    }
  }

  bgClass(): string {
    switch (this.severity()) {
      case 'danger':  return 'bg-red-100';
      case 'info':    return 'bg-blue-100';
      default:        return 'bg-yellow-100';
    }
  }

  btnClass(): string {
    switch (this.severity()) {
      case 'danger':  return 'bg-red-600 hover:bg-red-700';
      case 'info':    return 'bg-brand-primary hover:bg-brand-accent';
      default:        return 'bg-brand-primary hover:bg-brand-accent';
    }
  }
}