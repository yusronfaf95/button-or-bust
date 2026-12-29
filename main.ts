// BUTTON OR BUST — make.fun hand-in (Node 22+, standard library only).
// Copies game/ and screenshots/ to the output directory and writes
// dossier.json with the vendored make.fun library when the campaign kit
// provides vendor/makefun-game.ts. Without the kit vendor it writes a
// plain manifest instead, so local runs still verify the entry layout;
// drop the official kit's vendor/ in before submitting.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ENTRY_TITLE =
  'BUTTON OR BUST — 8 Ends, 3 AI Skips, 12 Drills, Sweep-or-Sink Curling';
const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const vendorPath = join(here, 'vendor', 'makefun-game.ts');
if (existsSync(vendorPath)) {
  const vendor: any = await import('./vendor/makefun-game.ts');
  writeFileSync(join(out, 'dossier.json'), vendor.buildDossier(out, caps));
  console.log(ENTRY_TITLE, '— dossier written to', out);
} else {
  const list = (dir: string) =>
    existsSync(dir)
      ? readdirSync(dir).map((name) => ({ name, bytes: statSync(join(dir, name)).size }))
      : [];
  const shots = list(join(out, 'screenshots'));
  for (const s of shots) {
    if (s.bytes > caps.screenshots.max_bytes)
      console.warn(`warning: screenshots/${s.name} is ${s.bytes} bytes (cap ${caps.screenshots.max_bytes})`);
  }
  if (shots.length === 0)
    console.warn('warning: no screenshots yet — the screenshots workflow renders them on push');
  writeFileSync(
    join(out, 'dossier.json'),
    JSON.stringify(
      {
        title: ENTRY_TITLE,
        note: 'Local manifest only: add the campaign kit vendor/makefun-game.ts for the real dossier.',
        game: list(join(out, 'game')),
        screenshots: shots,
      },
      null,
      2,
    ),
  );
  console.log(ENTRY_TITLE, '— local manifest written to', out, '(kit vendor not present)');
}
