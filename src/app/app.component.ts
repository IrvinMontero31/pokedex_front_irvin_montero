import { Component, OnInit, inject } from '@angular/core';
import { Pokemon } from './models/pokemon.model';
import { PokemonService } from './services/pokemon.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private pokemonService = inject(PokemonService);

  pokemones: Pokemon[] = [];
  error = '';

  ngOnInit(): void {
    this.pokemonService.listar().subscribe({
      next: (datos) => (this.pokemones = datos),
      error: () => (this.error = 'No se pudo conectar con el servidor')
    });
  }
}