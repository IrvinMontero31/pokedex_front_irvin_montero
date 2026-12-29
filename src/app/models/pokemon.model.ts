import { Entrenador } from './entrenador.model';

export interface Pokemon {
  id: number;
  nombre: string;
  tipo: string;
  tipoSecundario: string | null;
  nivel: number;
  hp: number;
  hpMax: number;
  fechaCaptura: string | null;
  imagen: string | null;
  descripcion: string | null;
  entrenador: Entrenador;
}

export interface PokemonNuevo {
  nombre: string;
  tipo: string;
  tipoSecundario: string | null;
  nivel: number;
  hpMax: number | null;
  fechaCaptura: string | null;
  imagen: string | null;
  descripcion: string | null;
  entrenadorId: number;
}