// Draws one image summing up 4 December 2026's world news and writes it to /output/entry.png.
// The stories are a typed list in stories.mjs; the poster is drawn in code, so the image is the
// program's own work and two runs write the same bytes.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { drawPoster } from './poster.mjs';
import { encodePng } from './png.mjs';
import { STORIES, DATE_LABEL } from './stories.mjs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const canvas = drawPoster(STORIES, DATE_LABEL);
writeFileSync(join(out, 'entry.png'), encodePng(1024, 1024, canvas.rgb));
