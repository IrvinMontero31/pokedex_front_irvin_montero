import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Entrenador } from '../models/entrenador.model';
import { Pokemon, PokemonNuevo } from '../models/pokemon.model';

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private http = inject(HttpClient);
  private api = 'http://localhost:8080/api';

  listar(): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>(`${this.api}/pokemon`);
  }

  listarEntrenadores(): Observable<Entrenador[]> {
    return this.http.get<Entrenador[]>(`${this.api}/entrenadores`);
  }

  registrar(datos: PokemonNuevo): Observable<Pokemon> {
    return this.http.post<Pokemon>(`${this.api}/pokemon`, datos);
  }

  actualizarNivel(id: number, nivel: number): Observable<Pokemon> {
    return this.http.patch<Pokemon>(`${this.api}/pokemon/${id}/nivel`, { nivel });
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/pokemon/${id}`);
  }
}