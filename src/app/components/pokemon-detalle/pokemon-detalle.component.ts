import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Pokemon } from '../../models/pokemon.model';
import { SIN_IMAGEN, usarImagenGenerica } from '../../utils/imagen';
import { colorTipo } from '../../utils/tipos';

@Component({
  selector: 'app-pokemon-detalle',
  standalone: true,
  imports: [],
  templateUrl: './pokemon-detalle.component.html',
  styleUrl: './pokemon-detalle.component.css'
})
export class PokemonDetalleComponent {
  @Input({ required: true }) pokemon!: Pokemon;
  @Input() ocupado = false;
  @Output() subirNivel = new EventEmitter<void>();
  @Output() eliminar = new EventEmitter<void>();

  readonly sinImagen = SIN_IMAGEN;
  readonly usarImagenGenerica = usarImagenGenerica;
  readonly colorTipo = colorTipo;

  get porcentajeHp(): number {
    return Math.round((this.pokemon.hp / this.pokemon.hpMax) * 100);
  }

  get colorHp(): string {
    if (this.porcentajeHp > 50) return '#2f8f5b';
    if (this.porcentajeHp > 20) return '#d99a00';
    return '#c0392b';
  }
}