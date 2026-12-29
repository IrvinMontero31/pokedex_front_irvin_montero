export const COLORES_TIPO: Record<string, string> = {
  Normal: '#6b6b52',
  Fuego: '#b93a12',
  Agua: '#1d4ed8',
  Planta: '#15703a',
  Eléctrico: '#8a5a00',
  Hielo: '#0e6a80',
  Lucha: '#991b1b',
  Veneno: '#86198f',
  Tierra: '#85400f',
  Volador: '#4f46e5',
  Psíquico: '#be185d',
  Bicho: '#4a6b10',
  Roca: '#6e5826',
  Fantasma: '#5b21b6',
  Dragón: '#4338ca'
};

export const TIPOS = Object.keys(COLORES_TIPO);

export function colorTipo(tipo: string): string {
  return COLORES_TIPO[tipo] ?? '#475569';
}