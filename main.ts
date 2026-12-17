// Harbor Lights hand-in program (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file into /output and
// writes /output/dossier.json with the vendored make.fun library,
// exactly as the kit starter prescribes. Hand-written 2026-12-17.
// The game itself is game/index.html: a harbor-at-dusk spot the
// difference with two levels, markers, a remaining counter, hints
// and keyboard play. Screenshots are real headless-Chrome renders
// of the play, hint and end states, viewed before entry.
// Local run: MAKEFUN_OUTPUT_DIR=out node main.ts
// Verified locally: dossier.json written, game and screenshots copied.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('harbor-lights dossier written: game, screenshots, dossier.json');
} catch (err) {
  if (err instanceof DossierError) console.error(String(err));
  throw err;
}
