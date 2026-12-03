// The poster: a masthead naming the day, then a grid of story cells. Each cell is a pictogram and
// a short label, so a reader who missed the day can tell what happened from the image alone.
import { createCanvas, W, H } from './draw.mjs';

const INK = [244, 240, 232];
const DIM = [150, 160, 180];
const BG0 = [12, 16, 34];
const BG1 = [38, 26, 58];

// One pictogram per story kind, drawn in a 150x150 cell.
const ICONS = {
  war: (c, x, y) => {
    c.rect(x + 20, y + 90, 110, 26, [90, 70, 60]);
    c.rect(x + 30, y + 40, 12, 56, [180, 170, 150]);
    c.rect(x + 52, y + 30, 12, 66, [200, 190, 170]);
    c.rect(x + 74, y + 46, 12, 50, [160, 150, 130]);
    c.circle(x + 96, y + 34, 14, [220, 120, 90]);
  },
  economy: (c, x, y) => {
    c.rect(x + 24, y + 96, 100, 10, [120, 140, 170]);
    const bars = [[36, 60], [62, 40], [88, 74]];
    bars.forEach(([bx, bh], i) => c.rect(x + bx, y + 96 - bh, 20, bh, [[90, 190, 150], [230, 190, 90], [200, 110, 110]][i]));
  },
  climate: (c, x, y) => {
    c.circle(x + 75, y + 62, 30, [240, 200, 90]);
    for (let a = 0; a < 360; a += 45) {
      const t = (a * Math.PI) / 180;
      c.line(x + 75 + Math.cos(t) * 42, y + 62 + Math.sin(t) * 42, x + 75 + Math.cos(t) * 54, y + 62 + Math.sin(t) * 54, [240, 200, 90]);
    }
  },
  space: (c, x, y) => {
    c.circle(x + 75, y + 70, 26, [120, 170, 230]);
    c.ring(x + 75, y + 70, 44, [90, 130, 190]);
    c.circle(x + 30, y + 26, 3, INK);
    c.circle(x + 120, y + 40, 2, INK);
    c.circle(x + 108, y + 116, 3, INK);
  },
  politics: (c, x, y) => {
    c.rect(x + 30, y + 100, 90, 14, [150, 140, 120]);
    c.rect(x + 42, y + 46, 8, 54, [200, 195, 185]);
    c.rect(x + 70, y + 46, 8, 54, [200, 195, 185]);
    c.rect(x + 98, y + 46, 8, 54, [200, 195, 185]);
    c.rect(x + 34, y + 34, 82, 12, [220, 215, 205]);
  },
  tech: (c, x, y) => {
    c.rect(x + 30, y + 40, 90, 70, [70, 80, 100]);
    c.rect(x + 38, y + 48, 74, 54, [40, 120, 200]);
    c.rect(x + 44, y + 104, 62, 8, [130, 140, 160]);
    c.rect(x + 20, y + 112, 110, 6, [90, 100, 120]);
  },
  disaster: (c, x, y) => {
    c.rect(x + 20, y + 96, 110, 22, [70, 60, 55]);
    c.line(x + 34, y + 96, x + 60, y + 56, [230, 140, 60]);
    c.line(x + 60, y + 56, x + 86, y + 96, [230, 140, 60]);
    c.line(x + 86, y + 96, x + 112, y + 66, [230, 140, 60]);
    c.circle(x + 60, y + 40, 12, [120, 110, 105]);
    c.circle(x + 96, y + 34, 16, [140, 130, 125]);
  },
  health: (c, x, y) => {
    c.rect(x + 62, y + 20, 26, 90, [220, 90, 90]);
    c.rect(x + 30, y + 52, 90, 26, [220, 90, 90]);
  },
  sport: (c, x, y) => {
    c.circle(x + 75, y + 70, 40, [235, 235, 235], false);
    c.ring(x + 75, y + 70, 40, [40, 40, 40]);
    c.line(x + 35, y + 70, x + 115, y + 70, [40, 40, 40]);
    c.line(x + 75, y + 30, x + 75, y + 110, [40, 40, 40]);
  },
  culture: (c, x, y) => {
    c.circle(x + 75, y + 70, 34, [180, 120, 200]);
    c.circle(x + 62, y + 62, 8, [250, 240, 200]);
    c.circle(x + 90, y + 84, 5, [250, 240, 200]);
    c.circle(x + 96, y + 52, 4, [250, 240, 200]);
  },
};

export function drawPoster(stories, dateLabel) {
  const c = createCanvas();
  c.grad(0, H, BG0, BG1);

  // Masthead.
  c.rect(0, 0, W, 6, [220, 180, 90]);
  c.textCentre('THE WORLD', 512, 56, 8, INK);
  c.textCentre(dateLabel, 512, 128, 5, [220, 180, 90]);
  c.rect(90, 190, W - 180, 3, [90, 90, 120]);

  // Story grid: up to 6 cells, 2 columns.
  const cols = 2;
  const cellW = 420;
  const cellH = 200;
  const gapX = 44;
  const gapY = 28;
  const left = (W - (cols * cellW + (cols - 1) * gapX)) / 2;
  const top = 230;
  stories.slice(0, 6).forEach((s, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = left + col * (cellW + gapX);
    const y = top + row * (cellH + gapY);
    c.rect(x, y, cellW, cellH, [24, 28, 48]);
    c.rect(x, y, 4, cellH, s.colour || [220, 180, 90]);
    const icon = ICONS[s.icon] || ICONS.politics;
    icon(c, x + 12, y + 24);
    // Label: wrap on words at 3x scale.
    const scale = 3;
    let lineY = y + 40;
    let cur = '';
    for (const word of s.label.split(' ')) {
      const next = cur ? cur + ' ' + word : word;
      if (c.textW(next, scale) > cellW - 190) {
        c.text(cur, x + 172, lineY, scale, INK);
        lineY += 8 * scale;
        cur = word;
      } else cur = next;
    }
    if (cur) c.text(cur, x + 172, lineY, scale, INK);
    if (s.detail) c.text(s.detail, x + 172, lineY + 9 * scale, 2, DIM);
  });

  // Footer: the day's through-line.
  c.rect(90, H - 96, W - 180, 2, [90, 90, 120]);
  c.textCentre('ONE DAY  ·  EVERY REGION  ·  WHAT HAPPENED', 512, H - 72, 3, DIM);
  return c;
}
