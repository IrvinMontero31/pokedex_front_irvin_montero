import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { EntrenadorCardComponent } from './components/entrenador-card/entrenador-card.component';
import { PokemonCardComponent } from './components/pokemon-card/pokemon-card.component';
import { PokemonDetalleComponent } from './components/pokemon-detalle/pokemon-detalle.component';
import { PokemonFormComponent } from './components/pokemon-form/pokemon-form.component';
import { Entrenador } from './models/entrenador.model';
import { Pokemon } from './models/pokemon.model';
import { PokemonService } from './services/pokemon.service';

@Component({
  selector: 'app-root',
  standalone: true,
    imports: [
    FormsModule,
    EntrenadorCardComponent,
    PokemonCardComponent,
    PokemonDetalleComponent,
    PokemonFormComponent
  ],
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
  tipo = '';
  busqueda = '';
  orden = '';
  mostrarFormulario = false;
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

  get equipo(): Pokemon[] {
    return this.elegido ? this.equipoDe(this.elegido) : this.pokemones;
  }

  get tiposDisponibles(): string[] {
    const tipos = this.equipo.flatMap((p) => [p.tipo, p.tipoSecundario ?? '']);
    return [...new Set(tipos)].filter((t) => t !== '').sort();
  }

  get visibles(): Pokemon[] {
    const texto = this.busqueda.trim().toLowerCase();
    const lista = this.equipo.filter(
      (p) =>
        (this.tipo === '' || p.tipo === this.tipo || p.tipoSecundario === this.tipo) &&
        p.nombre.toLowerCase().includes(texto)
    );

    if (this.orden === 'mayor') lista.sort((a, b) => b.nivel - a.nivel);
    if (this.orden === 'menor') lista.sort((a, b) => a.nivel - b.nivel);
    return lista;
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
    this.limpiarFiltros();
    this.vista = 'equipo';
  }

  limpiarFiltros(): void {
    this.tipo = '';
    this.busqueda = '';
    this.orden = '';
  }

    agregar(nuevo: Pokemon): void {
    this.pokemones = [...this.pokemones, nuevo];

    if (this.elegido) {
      this.elegido = nuevo.entrenador;
    }

    this.limpiarFiltros();
    this.seleccionadoId = nuevo.id;
    this.mostrarFormulario = false;
  }

}