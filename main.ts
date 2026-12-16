import { cp, mkdir, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const outputRelative = relative(root, output);
  if (outputRelative === '' ||
      (!isAbsolute(outputRelative) && outputRelative !== '..' && !outputRelative.startsWith(`..${sep}`))) {
    throw new Error('MAKEFUN_OUTPUT_DIR must be outside the entry repository.');
  }
  await mkdir(output, { recursive: true });
  await cp(join(root, 'game'), join(output, 'game'), { recursive: true });
  await mkdir(join(output, 'screenshots'), { recursive: true });
  await cp(join(root, 'screenshots'), join(output, 'screenshots'), { recursive: true });
  const dossier = buildDossier(output, caps);
  await writeFile(join(output, 'dossier.json'), dossier);
  console.log(`The Glasshouse packaged in ${output}`);
} catch (error) {
  if (error instanceof DossierError) {
    console.error(error.message);
    process.exit(1);
  }
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
