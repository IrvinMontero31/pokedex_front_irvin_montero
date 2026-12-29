import { readdirSync, writeFileSync } from 'node:fs';

const nombres = readdirSync('src/assets/pokemon')
  .filter((archivo) => /\.(png|gif|webp|jpe?g)$/i.test(archivo))
  .sort();

const lineas = nombres.map((nombre) => `  ${JSON.stringify('assets/pokemon/' + nombre)}`);

writeFileSync(
  'src/app/utils/imagenes.ts',
  `// Archivo generado por imagenes.mjs. No se edita a mano.\nexport const IMAGENES: string[] = [\n${lineas.join(',\n')}\n];\n`
);

console.log(`Imágenes disponibles: ${nombres.length}`);