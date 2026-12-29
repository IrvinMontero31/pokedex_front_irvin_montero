import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Entrenador } from '../../models/entrenador.model';

@Component({
  selector: 'app-entrenador-card',
  standalone: true,
  imports: [],
  templateUrl: './entrenador-card.component.html',
  styleUrl: './entrenador-card.component.css'
})
export class EntrenadorCardComponent {
  @Input({ required: true }) entrenador!: Entrenador;
  @Input() total = 0;
  @Input() nivelMaximo = 0;
  @Input() posicion = '';

  @Output() anterior = new EventEmitter<void>();
  @Output() siguiente = new EventEmitter<void>();
  @Output() escoger = new EventEmitter<void>();

  readonly sinImagen = 'assets/sin-imagen.svg';

  usarImagenGenerica(evento: Event): void {
    const imagen = evento.target as HTMLImageElement;
    if (!imagen.src.endsWith(this.sinImagen)) {
      imagen.src = this.sinImagen;
    }
  }
}