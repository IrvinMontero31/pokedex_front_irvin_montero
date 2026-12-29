import { IMAGENES } from '../../utils/imagenes';
import { HttpErrorResponse } from '@angular/common/http';
import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Entrenador } from '../../models/entrenador.model';
import { Pokemon } from '../../models/pokemon.model';
import { PokemonService } from '../../services/pokemon.service';
import { TIPOS } from '../../utils/tipos';

@Component({
  selector: 'app-pokemon-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './pokemon-form.component.html',
  styleUrl: './pokemon-form.component.css'
})
export class PokemonFormComponent implements OnInit, AfterViewInit {
  private pokemonService = inject(PokemonService);

  @Input({ required: true }) entrenadores: Entrenador[] = [];
  @Input() entrenadorInicial: number | null = null;
  @Output() guardado = new EventEmitter<Pokemon>();
  @Output() cancelar = new EventEmitter<void>();

  @ViewChild('ventana') ventana!: ElementRef<HTMLDialogElement>;

  readonly tipos = TIPOS;
  readonly imagenes = IMAGENES;
  readonly hoy = new Date().toLocaleDateString('en-CA');

  nombre = '';
  tipo = '';
  tipoSecundario = '';
  nivel: number | null = null;
  hpMax: number | null = null;
  fechaCaptura = '';
  entrenadorId: number | null = null;
  imagen = '';
  descripcion = '';

  errores: Record<string, string> = {};
  mensaje = '';
  guardando = false;

  ngOnInit(): void {
    this.entrenadorId = this.entrenadorInicial;
  }

  ngAfterViewInit(): void {
    this.ventana.nativeElement.showModal();
  }


  get nombreEntrenador(): string {
    return this.entrenadores.find((e) => e.id === this.entrenadorInicial)?.nombre ?? '';
  }

    nombreImagen(ruta: string): string {
    return ruta.split('/').pop()!.split('.')[0];
  }


  guardar(): void {
    this.mensaje = '';
    this.errores = this.validar();

    if (Object.keys(this.errores).length > 0) {
      return;
    }

    this.guardando = true;
    this.pokemonService
      .registrar({
        nombre: this.nombre.trim(),
        tipo: this.tipo,
        tipoSecundario: this.tipoSecundario || null,
        nivel: this.nivel!,
        hpMax: this.hpMax,
        fechaCaptura: this.fechaCaptura || null,
        imagen: this.imagen.trim() || null,
        descripcion: this.descripcion.trim() || null,
        entrenadorId: this.entrenadorId!
      })
      .subscribe({
        next: (nuevo) => this.guardado.emit(nuevo),
        error: (respuesta: HttpErrorResponse) => {
          this.guardando = false;
          this.errores = respuesta.error?.errores ?? {};
          this.mensaje = respuesta.error?.mensaje ?? 'No se pudo conectar con el servidor';
        }
      });
  }

  private validar(): Record<string, string> {
    const errores: Record<string, string> = {};

    if (this.nombre.trim() === '') errores['nombre'] = 'El nombre es obligatorio';
    if (this.tipo === '') errores['tipo'] = 'El tipo es obligatorio';
    if (this.tipo !== '' && this.tipo === this.tipoSecundario) {
      errores['tipoSecundario'] = 'Debe ser diferente al primer tipo';
    }
    if (this.nivel === null) {
      errores['nivel'] = 'El nivel es obligatorio';
    } else if (!Number.isInteger(this.nivel) || this.nivel < 1 || this.nivel > 100) {
      errores['nivel'] = 'Debe ser un número entero de 1 a 100';
    }
    if (this.entrenadorId === null) errores['entrenadorId'] = 'El entrenador es obligatorio';

    return errores;
  }
}