import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
})
export class ModalComponent {
  title = input<string>('');
  size = input<'sm' | 'md' | 'lg' | 'xl' | '2xl'>('md');
  closable = input<boolean>(true);

  closed = output<void>();

  onBackdropClick() {
    if (this.closable()) this.closed.emit();
  }

  onCloseClick() {
    this.closed.emit();
  }

  sizeClass(): string {
    switch (this.size()) {
      case 'sm': return 'sm:max-w-sm';
      case 'lg': return 'sm:max-w-lg';
      case 'xl': return 'sm:max-w-xl';
      case '2xl': return 'sm:max-w-2xl';
      default: return 'sm:max-w-md';
    }
  }
}