export const SIN_IMAGEN = 'assets/sin-imagen.svg';

export function usarImagenGenerica(evento: Event): void {
  const imagen = evento.target as HTMLImageElement;
  if (!imagen.src.endsWith(SIN_IMAGEN)) {
    imagen.src = SIN_IMAGEN;
  }
}