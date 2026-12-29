import { Component, OnInit, inject } from '@angular/core';
import { forkJoin } from 'rxjs';
import { EntrenadorCardComponent } from './components/entrenador-card/entrenador-card.component';
import { PokemonCardComponent } from './components/pokemon-card/pokemon-card.component';
import { PokemonDetalleComponent } from './components/pokemon-detalle/pokemon-detalle.component';
import { Entrenador } from './models/entrenador.model';
import { Pokemon } from './models/pokemon.model';
import { PokemonService } from './services/pokemon.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EntrenadorCardComponent, PokemonCardComponent, PokemonDetalleComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private pokemonService = inject(PokemonService);

  entrenadores: Entrenador[] = [];
  pokemones: Pokemon[] = [];
  indice = 0;
  vista: 'inicio' | 'equipo' = 'inicio';
  elegido: Entrenador | null = null;
  seleccionadoId: number | null = null;
  cargando = true;
  error = '';

  ngOnInit(): void {
    forkJoin({
      entrenadores: this.pokemonService.listarEntrenadores(),
      pokemones: this.pokemonService.listar()
    }).subscribe({
      next: (datos) => {
        this.entrenadores = datos.entrenadores;
        this.pokemones = datos.pokemones;
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se pudo conectar con el servidor';
        this.cargando = false;
      }
    });
  }

  get entrenador(): Entrenador {
    return this.entrenadores[this.indice];
  }

  get visibles(): Pokemon[] {
    const elegido = this.elegido;
    return elegido ? this.equipoDe(elegido) : this.pokemones;
  }

  get seleccionado(): Pokemon | null {
    return this.visibles.find((p) => p.id === this.seleccionadoId) ?? this.visibles[0] ?? null;
  }

  equipoDe(entrenador: Entrenador): Pokemon[] {
    return this.pokemones.filter((p) => p.entrenador.id === entrenador.id);
  }

  nivelMaximo(entrenador: Entrenador): number {
    return Math.max(0, ...this.equipoDe(entrenador).map((p) => p.nivel));
  }

  cambiar(paso: number): void {
    const total = this.entrenadores.length;
    this.indice = (this.indice + paso + total) % total;
  }

  abrirEquipo(entrenador: Entrenador | null): void {
    this.elegido = entrenador;
    this.seleccionadoId = null;
    this.vista = 'equipo';
  }
}