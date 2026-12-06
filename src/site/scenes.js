/*
 * Escenas del sitio: el paisaje del héroe y una viñeta por sección.
 * Todo sale de las piezas de art.js con semillas fijas.
 */
import {
  bale, birds, bump, cow, fence, grove, hill, line, parcel, path, pond, r1, rng, sack, sample, sheep, shed,
  smooth, sun, svg, tank, tractor, tufts, windmill,
} from './art.js';

const lerp = (a, b, t) => a + (b - a) * t;

/* ------------------------------------------------------------------ */
/* Héroe: cuchillas, monte, molino, tajamar, chacra arada y potreros    */
/* ------------------------------------------------------------------ */

export function heroLandscape() {
  const W = 1440;
  const H = 540;
  const rand = rng(20261205);
  const far = x => 238 - 62 * bump(x, 1120, 210) - 44 * bump(x, 260, 240) - 20 * bump(x, 700, 160) + 7 * Math.sin(x / 90 + 0.3);
  const mid = x => 292 - 52 * bump(x, 470, 300) - 28 * bump(x, 1330, 190) + 6 * Math.sin(x / 130 + 1.1);
  const near = x => 338 - 68 * bump(x, 1060, 320) - 14 * bump(x, 140, 160) + 5 * Math.sin(x / 110 + 2.2);
  const ground = x => 404 - 22 * bump(x, 720, 420) + 7 * Math.sin(x / 210 + 0.5);

  let b = sun(1150, 132, 42);
  b += birds([[930, 118, 1.1], [962, 104, 0.8], [990, 124, 0.9], [318, 92, 0.8]]);
  b += hill({ fn: far, x0: 0, x1: W, bottom: H, fill: 'fh1', contours: 5, gap: 8, decay: 0.16 });
  b += hill({ fn: mid, x0: 0, x1: W, bottom: H, fill: 'fh2', contours: 7, gap: 8, decay: 0.12 });
  b += grove(rand, 430, mid(430) + 30, 7, 0.95);
  b += hill({ fn: near, x0: 0, x1: W, bottom: H, fill: 'fh3', contours: 8, gap: 9, decay: 0.1 });
  b += cow(980, near(1000) + 22, 0.5);
  b += cow(1060, near(1080) + 30, 0.45, true);
  b += tank(1250, near(1250) + 44, 0.9);
  b += windmill(1200, near(1200) + 40, 1);
  b += fence(sample(x => near(x) + 34, 0, W, 60), { every: 22, scale: () => 0.55 });
  b += hill({ fn: ground, x0: 0, x1: W, bottom: H, fill: 'fs', contours: 0 });

  const g = x => ground(x) + 2;
  // Chacra arada a la izquierda, campo natural al centro, pradera a la derecha.
  b += parcel({ top: u => [lerp(-20, 520, u), g(lerp(-20, 520, u))], bot: u => [lerp(-260, 400, u), H], fill: 'fw', lines: 30 });
  b += parcel({ top: u => [lerp(520, 980, u), g(lerp(520, 980, u))], bot: u => [lerp(400, 1080, u), H], fill: 'fs' });
  b += parcel({ top: u => [lerp(980, 1460, u), g(lerp(980, 1460, u))], bot: u => [lerp(1080, 1700, u), H], fill: 'fs2', rows: 9 });
  b += tufts(rand, (u, v) => {
    const t = 0.15 + v * 0.85;
    const x0 = lerp(560, 440, t);
    const x1 = lerp(960, 1060, t);
    const x = lerp(x0, x1, u);
    return [x, lerp(g(x), H, t)];
  }, 46);
  b += pond(rand, 770, 470, 96, 17);
  b += fence(sample(x => g(x), 0, W, 60), { every: 24, scale: y => 0.6 + (y - 380) / 160 });
  b += fence([[520, g(520)], [400, H + 10]], { every: 26, scale: y => 0.6 + (y - 380) / 110 });
  b += fence([[980, g(980)], [1080, H + 10]], { every: 26, scale: y => 0.6 + (y - 380) / 110 });
  b += sheep(610, 432, 0.95);
  b += sheep(655, 452, 1.1, true);
  b += cow(870, 418, 0.95, true);
  b += cow(560, 488, 1.25);
  b += sheep(930, 492, 1.25, true);
  return svg(`0 0 ${W} ${H}`, b, { cls: 'ill--hero', aspect: 'xMidYMax slice' });
}

/* ------------------------------------------------------------------ */
/* Fondo común de las viñetas                                           */
/* ------------------------------------------------------------------ */

const W = 600;
const H = 400;

function backdrop(seed, { left = 200, right = 470, base = 190 } = {}) {
  const back = x => base - 46 * bump(x, right, 150) - 30 * bump(x, left, 170) + 5 * Math.sin(x / 70 + seed);
  const front = x => base + 52 - 34 * bump(x, left + 60, 200) + 4 * Math.sin(x / 90 + seed * 2);
  return {
    back,
    front,
    svg:
      hill({ fn: back, x0: 0, x1: W, bottom: H, fill: 'fh2', contours: 6, gap: 8, decay: 0.13 }) +
      hill({ fn: front, x0: 0, x1: W, bottom: H, fill: 'fh3', contours: 7, gap: 9, decay: 0.1 }),
  };
}

/** Animales: vacas y ovejas en campo natural, con alambrado y monte. */
export function sceneAnimales() {
  const rand = rng(31);
  const bd = backdrop(1.3, { left: 140, right: 430 });
  const ground = x => 300 - 14 * bump(x, 320, 260);
  let b = bd.svg;
  b += grove(rand, 120, bd.front(120) + 26, 4, 0.8);
  b += hill({ fn: ground, x0: 0, x1: W, bottom: H, fill: 'fs', contours: 4, gap: 14, decay: 0.05, ridge: 'l' });
  b += fence(sample(x => ground(x) - 2, 0, W, 24), { every: 22, scale: () => 1.1 });
  b += tufts(rand, (u, v) => [u * W, lerp(ground(u * W) + 10, H - 6, v)], 26, { scale: () => 1.2 });
  b += cow(150, 300, 2.2);
  b += cow(380, 268, 1.6, true);
  b += sheep(300, 330, 1.9, true);
  b += sheep(470, 320, 1.6);
  b += sheep(60, 352, 1.4);
  return svg(`0 0 ${W} ${H}`, b, { cls: 'ill--scene' });
}

/** Potreros: vista desde arriba con curvas de nivel, potreros, tajamar, arroyo y molino. */
export function sceneMapa() {
  const rand = rng(77);
  const field = [[48, 70], [300, 34], [552, 82], [570, 300], [420, 372], [120, 360], [30, 220]];
  const clip = `<clipPath id="mapa-campo"><path d="${line(field)}Z"/></clipPath>`;
  const parts = [
    { pts: [[48, 70], [300, 34], [290, 190], [36, 210]], fill: 'fs2', rows: 0 },
    { pts: [[300, 34], [552, 82], [560, 200], [290, 190]], fill: 'fw', rows: 7 },
    { pts: [[36, 210], [290, 190], [270, 366], [120, 360], [30, 220]], fill: 'fs', rows: 0 },
    { pts: [[290, 190], [560, 200], [570, 300], [420, 372], [270, 366]], fill: 'fh3', rows: 0 },
  ];
  let b = `<defs>${clip}</defs>`;
  b += path(`${line(field)}Z`, 'fp');
  for (const p of parts) b += path(`${line(p.pts)}Z`, `${p.fill} n`);
  // Surcos de la chacra.
  let furrows = '';
  for (let i = 1; i < 12; i++) {
    const t = i / 12;
    furrows += `M${r1(lerp(300, 552, t))} ${r1(lerp(34, 82, t))}L${r1(lerp(290, 560, t))} ${r1(lerp(190, 200, t))}`;
  }
  b += path(furrows, 'c');
  // Curvas de nivel: anillos irregulares alrededor de una loma.
  let rings = '';
  for (let k = 1; k <= 9; k++) {
    const r = k * 30;
    const pts = Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2;
      const w = 1 + 0.12 * Math.sin(a * 3 + k * 0.7) + 0.06 * Math.cos(a * 5 + k);
      return [180 + Math.cos(a) * r * w * 1.25, 250 + Math.sin(a) * r * w * 0.8];
    });
    rings += smooth(pts, true);
  }
  b += `<g clip-path="url(#mapa-campo)">${path(rings, 'c')}</g>`;
  // Arroyo con monte.
  const creek = [[440, 380], [452, 330], [430, 280], [470, 240], [520, 230], [574, 190]];
  b += path(smooth(creek), 'fkline');
  b += pond(rand, 196, 120, 34, 18);
  // Divisiones de potreros (alambrados vistos desde arriba).
  b += path(`M300 34L290 190L270 366M36 210L290 190L560 200`, 'r');
  b += path(`${line(field)}Z`, 'r');
  // Molino y bebedero: instalaciones.
  b += `<circle class="fp" cx="378" cy="262" r="9"/>` + path('M378 253V271M369 262H387M371.6 255.6L384.4 268.4M384.4 255.6L371.6 268.4', 't');
  b += path('M394 270h26v8h-26z', 'fk');
  // Rótulos de potrero.
  const label = (x, y, t) => `<text class="ill-label" x="${x}" y="${y}">${t}</text>`;
  b += label(110, 150, 'Potrero 1') + label(380, 150, 'Chacra 2') + label(110, 300, 'Potrero 3') + label(430, 320, 'Potrero 4');
  return svg(`0 0 ${W} ${H}`, b, { cls: 'ill--scene ill--map' });
}

/** Insumos: galpón con bolsas, tanque de gasoil y fardos. */
export function sceneInsumos() {
  const rand = rng(12);
  const bd = backdrop(2.1, { left: 380, right: 120, base: 170 });
  const ground = x => 312 + 4 * Math.sin(x / 120);
  let b = bd.svg;
  b += grove(rand, 520, bd.front(520) + 22, 3, 0.8);
  b += hill({ fn: ground, x0: 0, x1: W, bottom: H, fill: 'fs', contours: 3, gap: 18, decay: 0.02, ridge: 'l' });
  b += shed(180, 316, 230, 104);
  b += sack(250, 316, 1.4) + sack(282, 316, 1.4) + sack(314, 316, 1.4) + sack(266, 274, 1.4) + sack(298, 274, 1.4);
  // Tanque de gasoil sobre caballete.
  b += path('M440 300L452 256M500 300L488 256M440 300H452M488 300H500M452 256H488', 'l');
  b += path('M424 220H516A12 20 0 0 1 516 260H424A12 20 0 0 1 424 220Z', 'fp');
  b += `<ellipse class="fp" cx="424" cy="240" rx="12" ry="20"/>`;
  b += path('M440 222V258M470 220V260M500 222V258M470 260V272', 'c');
  b += bale(60, 340, 1.4) + bale(96, 352, 1.2);
  b += tufts(rand, (u, v) => [u * W, lerp(330, H - 8, v)], 18, { scale: () => 1.1 });
  return svg(`0 0 ${W} ${H}`, b, { cls: 'ill--scene' });
}

/** Tareas: alambrado con tranquera abierta, camino y molino. */
export function sceneTareas() {
  const rand = rng(45);
  const bd = backdrop(0.6, { left: 460, right: 160 });
  const ground = x => 296 - 10 * bump(x, 200, 200);
  let b = bd.svg;
  b += windmill(470, bd.front(470) + 40, 0.85) + tank(530, bd.front(530) + 44, 0.7);
  b += hill({ fn: ground, x0: 0, x1: W, bottom: H, fill: 'fs', contours: 3, gap: 20, decay: 0.03, ridge: 'l' });
  // Camino que entra por la tranquera.
  b += parcel({ top: u => [lerp(300, 330, u), ground(lerp(300, 330, u)) + 2], bot: u => [lerp(250, 410, u), H], fill: 'fw', lines: 0, rows: 3 });
  b += fence(sample(x => ground(x) + 4, 0, 292, 22), { every: 28, scale: () => 2.1 });
  b += fence(sample(x => ground(x) + 4, 352, W, 22), { every: 28, scale: () => 2.1 });
  // Tranquera abierta.
  const gx = 292;
  const gy = ground(gx) + 4;
  b += path(`M${gx} ${gy}V${gy - 34}M352 ${ground(352) + 4}V${ground(352) - 30}`, 'r');
  b += path(`M${gx} ${gy - 30}L${gx - 46} ${gy - 18}L${gx - 46} ${gy + 2}L${gx} ${gy - 8}Z`, 'fp');
  b += path(`M${gx} ${gy - 22}L${gx - 46} ${gy - 10}M${gx} ${gy - 15}L${gx - 46} ${gy - 3}M${gx} ${gy - 30}L${gx - 46} ${gy + 2}`, 't');
  b += tufts(rand, (u, v) => [u * W, lerp(ground(u * W) + 16, H - 6, v)], 20, { scale: () => 1.3 });
  b += cow(470, 334, 1.5, true);
  return svg(`0 0 ${W} ${H}`, b, { cls: 'ill--scene' });
}

/** Balances: lomas con una chacra cosechada y fardos al cierre del ejercicio. */
export function sceneBalances() {
  const rand = rng(98);
  const bd = backdrop(3.3, { left: 120, right: 380, base: 180 });
  const ground = x => 286 - 16 * bump(x, 420, 220);
  let b = bd.svg;
  b += grove(rand, 90, bd.front(90) + 24, 3, 0.75);
  b += hill({ fn: ground, x0: 0, x1: W, bottom: H, fill: 'fw', contours: 0, ridge: 'l' });
  b += parcel({ top: u => [lerp(0, W, u), ground(lerp(0, W, u)) + 2], bot: u => [lerp(-200, W + 200, u), H], fill: 'fw', lines: 26 });
  b += bale(150, 330, 1.6) + bale(330, 304, 1.3) + bale(450, 352, 1.8) + bale(250, 370, 1.9);
  return svg(`0 0 ${W} ${H}`, b, { cls: 'ill--scene' });
}

/** Agricultura: tractor con sembradora sobre la chacra arada. */
export function sceneAgricultura() {
  const rand = rng(64);
  const bd = backdrop(4.4, { left: 420, right: 150, base: 176 });
  const ground = x => 262 + 6 * Math.sin(x / 140);
  let b = bd.svg;
  b += grove(rand, 470, bd.front(470) + 24, 5, 0.75);
  b += hill({ fn: ground, x0: 0, x1: W, bottom: H, fill: 'fs', contours: 0, ridge: 'l' });
  // Mitad sembrada (surcos con plantines) y mitad por sembrar.
  b += parcel({ top: u => [lerp(0, 330, u), ground(lerp(0, 330, u)) + 2], bot: u => [lerp(-260, 250, u), H], fill: 'fw', lines: 18 });
  b += parcel({ top: u => [lerp(330, W, u), ground(lerp(330, W, u)) + 2], bot: u => [lerp(250, W + 300, u), H], fill: 'fs2', lines: 18 });
  let sprouts = '';
  for (let i = 1; i < 18; i++) {
    for (let j = 1; j < 6; j++) {
      const t = j / 6;
      const x0 = lerp(lerp(330, W, i / 18), lerp(250, W + 300, i / 18), t);
      const y0 = lerp(ground(lerp(330, W, i / 18)), H, t);
      const s = 0.6 + t * 1.4;
      if (x0 > W) continue;
      sprouts += `M${r1(x0)} ${r1(y0)}q${r1(-3 * s)} ${r1(-3 * s)} ${r1(-5 * s)} ${r1(-3 * s)}M${r1(x0)} ${r1(y0)}q${r1(3 * s)} ${r1(-4 * s)} ${r1(5 * s)} ${r1(-4 * s)}`;
    }
  }
  b += path(sprouts, 't');
  b += tractor(300, 322, 1.7);
  b += fence(sample(x => ground(x) + 2, 0, W, 24), { every: 26, scale: () => 1 });
  return svg(`0 0 ${W} ${H}`, b, { cls: 'ill--scene' });
}

/** Franja de curvas de nivel para separar secciones y para el pie. */
export function contourBand(seed = 7, height = 120) {
  const Wb = 1440;
  let b = '';
  const base = x => height * 0.45 - 26 * bump(x, 380 + seed * 40, 260) - 18 * bump(x, 1100 - seed * 30, 220) + 5 * Math.sin(x / 90 + seed);
  for (let k = 0; k < 9; k++) {
    const pts = sample(x => base(x) * (1 - k * 0.08) + k * (height / 11) + 4, 0, Wb, 72);
    b += path(smooth(pts), k === 0 ? 'r' : 'c');
  }
  return svg(`0 0 ${Wb} ${height}`, b, { cls: 'ill--band', aspect: 'none' });
}

/** Paisaje bajo para el cierre: lomas y un alambrado, sobre el que festeja Ruli. */
export function closingLandscape() {
  const Wc = 1440;
  const Hc = 300;
  const rand = rng(5150);
  const far = x => 120 - 40 * bump(x, 300, 260) - 30 * bump(x, 1150, 240) + 5 * Math.sin(x / 80);
  const mid = x => 168 - 34 * bump(x, 760, 330) + 4 * Math.sin(x / 120 + 1);
  const ground = x => 222 + 5 * Math.sin(x / 160);
  let b = hill({ fn: far, x0: 0, x1: Wc, bottom: Hc, fill: 'fh1', contours: 5, gap: 8 });
  b += grove(rand, 1180, far(1180) + 40, 6, 0.8);
  b += hill({ fn: mid, x0: 0, x1: Wc, bottom: Hc, fill: 'fh2', contours: 6, gap: 8 });
  b += windmill(330, mid(330) + 34, 0.8);
  b += hill({ fn: ground, x0: 0, x1: Wc, bottom: Hc, fill: 'fs', contours: 3, gap: 16, decay: 0.02 });
  b += fence(sample(x => ground(x) + 2, 0, Wc, 24), { every: 26, scale: () => 1.1 });
  b += tufts(rand, (u, v) => [u * Wc, lerp(236, Hc - 6, v)], 40, { scale: () => 1 });
  b += cow(470, 254, 1.1, true) + sheep(380, 270, 1.1);
  return svg(`0 0 ${Wc} ${Hc}`, b, { cls: 'ill--closing', aspect: 'xMidYMax slice' });
}

/** Ilustración chica para la página 404: un alambrado cortado en el campo. */
export function sceneLost() {
  const rand = rng(404);
  const bd = backdrop(5.1, { left: 160, right: 420 });
  const ground = x => 292;
  let b = bd.svg;
  b += hill({ fn: ground, x0: 0, x1: W, bottom: H, fill: 'fs', contours: 3, gap: 22, decay: 0, ridge: 'l' });
  b += fence(sample(x => ground(x) + 4, 0, 250, 24), { every: 30, scale: () => 2 });
  b += fence(sample(x => ground(x) + 4, 340, W, 24), { every: 30, scale: () => 2 });
  b += path('M250 266Q270 280 262 300M340 266Q322 276 330 298', 't');
  b += tufts(rand, (u, v) => [u * W, lerp(310, H - 6, v)], 22, { scale: () => 1.3 });
  b += sheep(400, 340, 1.8, true);
  return svg(`0 0 ${W} ${H}`, b, { cls: 'ill--scene' });
}
