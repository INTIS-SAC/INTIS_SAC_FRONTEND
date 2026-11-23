import { Pipe, PipeTransform } from '@angular/core';

/**
 * Ofusca un valor mostrando solo puntos (•).
 * Uso: {{ cred.pass | passwordObfuscate }}
 *      {{ cred.pass | passwordObfuscate:12 }}   // longitud personalizada
 */
@Pipe({
  name: 'passwordObfuscate',
  standalone: true
})
export class PasswordObfuscatePipe implements PipeTransform {
  transform(value: string | null | undefined, length = 12): string {
    if (value == null) return '';
    return '•'.repeat(Math.max(0, length));
  }
}