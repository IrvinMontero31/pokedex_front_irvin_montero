import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Pokemon } from '../../models/pokemon.model';
import { SIN_IMAGEN, usarImagenGenerica } from '../../utils/imagen';
import { colorTipo } from '../../utils/tipos';

@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [],
  templateUrl: './pokemon-card.component.html',
  styleUrl: './pokemon-card.component.css'
})
export class PokemonCardComponent {
  @Input({ required: true }) pokemon!: Pokemon;
  @Input() activo = false;
  @Output() elegir = new EventEmitter<void>();

  readonly sinImagen = SIN_IMAGEN;
  readonly usarImagenGenerica = usarImagenGenerica;
  readonly colorTipo = colorTipo;
}