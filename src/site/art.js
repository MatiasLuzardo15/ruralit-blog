/*
 * Ilustraciones de línea del sitio público de Ruralit.
 *
 * Dibujo original, generado por código y determinista (semillas fijas): cuchillas
 * con curvas de nivel grabadas, campo natural con matas de paja, potreros con
 * alambrado, chacras aradas, tajamares, molinos, montes de eucaliptos, vacas y
 * ovejas. La build inserta el SVG en el HTML (vite.config.js › sitePartials):
 * cero JavaScript en el navegador.
 *
 * Los colores salen de clases (`.ill …` en style.css) y no de atributos, así el
 * dibujo usa los tokens del sitio. El trazo no escala (vector-effect), para que
 * la línea quede fina en cualquier tamaño.
 */

export const r1 = v => Math.round(v);

export const rng = seed => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

export const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));

const pt = ([x, y]) => `${r1(x)} ${r1(y)}`;

/** Polilínea a curva suave (Catmull-Rom → Bézier cúbica). */
export function smooth(pts, close = false) {
  if (pts.length < 2) return '';
  if (pts.length === 2) return `M${pt(pts[0])}L${pt(pts[1])}`;
  const p = close ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${pt(p[1])}`;
  const end = close ? p.length - 2 : p.length - 2;
  for (let i = 1; i < end; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    const [x2, y2] = p[i + 1];
    const [x3, y3] = p[i + 2];
    const c1 = [x1 + (x2 - x0) / 6, y1 + (y2 - y0) / 6];
    const c2 = [x2 - (x3 - x1) / 6, y2 - (y3 - y1) / 6];
    d += `C${pt(c1)} ${pt(c2)} ${pt([x2, y2])}`;
  }
  return close ? `${d}Z` : d;
}

export const line = pts => `M${pts.map(pt).join('L')}`;

export function sample(fn, x0, x1, step = 40) {
  const pts = [];
  const n = Math.max(2, Math.round((x1 - x0) / step));
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    pts.push([x, fn(x)]);
  }
  return pts;
}

const el = (tag, attrs) =>
  `<${tag} ${Object.entries(attrs)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${k}="${v}"`)
    .join(' ')}/>`;

export const path = (d, cls) => el('path', { d, class: cls });

/* ------------------------------------------------------------------ */
/* Capas: cuchillas con curvas de nivel                                 */
/* ------------------------------------------------------------------ */

/**
 * Una loma rellena con su cresta y sus curvas de nivel. Cada curva baja `gap`
 * y se aplana un poco (`decay`), como en un grabado. La capa siguiente tapa lo
 * que queda detrás porque se dibuja encima con relleno.
 */
export function hill({ fn, x0, x1, bottom, fill, contours = 6, gap = 9, decay = 0.12, wobble = 0.12, step = 36, ridge = 'r' }) {
  const top = sample(fn, x0, x1, step);
  const mean = top.reduce((a, [, y]) => a + y, 0) / top.length;
  let out = path(`${smooth(top)}L${r1(x1)} ${r1(bottom)}L${r1(x0)} ${r1(bottom)}Z`, `${fill} n`);
  for (let k = 1; k <= contours; k++) {
    const f = Math.max(0, 1 - k * decay);
    const curve = top.map(([x, y]) => [x, mean + (y - mean) * f + k * gap * (1 + wobble * Math.sin(x / 83 + k * 1.7))]);
    out += path(smooth(curve), 'c');
  }
  out += path(smooth(top), ridge);
  return out;
}

/* ------------------------------------------------------------------ */
/* Parcelas: chacras aradas, campo natural y alambrados                 */
/* ------------------------------------------------------------------ */

/**
 * Una parcela entre dos bordes. `top(u)` y `bot(u)` devuelven puntos para u en
 * [0, 1]. `rows` traza surcos paralelos a los bordes; `lines`, surcos de un
 * borde al otro (perspectiva de chacra arada).
 */
export function parcel({ top, bot, fill = 'fs', rows = 0, lines = 0, steps = 16 }) {
  const us = Array.from({ length: steps + 1 }, (_, i) => i / steps);
  const T = us.map(top);
  const B = us.map(bot).reverse();
  let out = path(`${line(T)}L${line(B).slice(1)}Z`, `${fill} n`);
  for (let i = 1; i <= rows; i++) {
    const t = i / (rows + 1);
    out += path(
      smooth(
        us.map(u => {
          const a = top(u);
          const b = bot(u);
          return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        }),
      ),
      'c',
    );
  }
  for (let i = 1; i < lines; i++) {
    const u = i / lines;
    out += path(line([top(u), bot(u)]), 'c');
  }
  return out;
}

/** Alambrado: hilo y postes que crecen con la cercanía (y mayor = más cerca). */
export function fence(pts, { every = 26, scale = y => 0.4 + y / 900, wires = 2 } = {}) {
  let out = '';
  const posts = [];
  let next = 0;
  let walked = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i];
    const [bx, by] = pts[i + 1];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    while (next <= walked + len) {
      const t = (next - walked) / len;
      posts.push([ax + (bx - ax) * t, ay + (by - ay) * t]);
      next += every;
    }
    walked += len;
  }
  const h = y => 14 * scale(y);
  for (let w = 1; w <= wires; w++) {
    const f = w / (wires + 0.6);
    out += path(smooth(pts.map(([x, y]) => [x, y - h(y) * f])), 't');
  }
  out += path(posts.map(([x, y]) => `M${r1(x)} ${r1(y)}V${r1(y - h(y) * 1.05)}`).join(''), 'l');
  return out;
}

/** Matas de paja y pasto dentro de un área. `at(u, v)` → punto; la escala sigue a y. */
export function tufts(rand, at, n, { scale = y => 0.5 + y / 700 } = {}) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const [x, y] = at(rand(), rand());
    const s = scale(y) * (0.7 + rand() * 0.6);
    const lean = (rand() - 0.5) * 2;
    d += `M${r1(x - 4 * s)} ${r1(y)}Q${r1(x - 3 * s)} ${r1(y - 4 * s)} ${r1(x - 5 * s + lean)} ${r1(y - 8 * s)}`;
    d += `M${r1(x)} ${r1(y)}Q${r1(x + lean)} ${r1(y - 6 * s)} ${r1(x + lean * 2)} ${r1(y - 11 * s)}`;
    d += `M${r1(x + 4 * s)} ${r1(y)}Q${r1(x + 4 * s)} ${r1(y - 4 * s)} ${r1(x + 6 * s + lean)} ${r1(y - 7 * s)}`;
  }
  return path(d, 't');
}

/* ------------------------------------------------------------------ */
/* Objetos del campo                                                     */
/* ------------------------------------------------------------------ */

/** Copa de eucalipto: contorno irregular con sombreado interior y tronco. */
export function tree(rand, x, y, s = 1) {
  const r = 22 * s;
  const cy = y - 30 * s - r * 0.6;
  const pts = Array.from({ length: 11 }, (_, i) => {
    const a = (i / 11) * Math.PI * 2;
    const k = 0.78 + rand() * 0.32;
    return [x + Math.cos(a) * r * k * 0.82, cy + Math.sin(a) * r * k];
  });
  let out = path(`M${r1(x)} ${r1(y)}L${r1(x - 1.2 * s)} ${r1(cy + r * 0.4)}M${r1(x)} ${r1(cy + r * 0.2)}L${r1(x + 6 * s)} ${r1(cy - r * 0.1)}`, 'l');
  out += path(smooth(pts, true), 'fd');
  let hatch = '';
  for (let i = 0; i < 4; i++) {
    const yy = cy + r * (0.05 + i * 0.18);
    const w = r * (0.55 - i * 0.08);
    hatch += `M${r1(x - w * 0.2)} ${r1(yy)}Q${r1(x + w * 0.35)} ${r1(yy + 2 * s)} ${r1(x + w * 0.7)} ${r1(yy - 1 * s)}`;
  }
  return out + path(hatch, 'c');
}

/** Monte de eucaliptos: varias copas de atrás hacia adelante. */
export function grove(rand, x, y, n = 5, s = 1) {
  let out = '';
  const items = Array.from({ length: n }, (_, i) => [x + (i - (n - 1) / 2) * 20 * s + (rand() - 0.5) * 10 * s, y + rand() * 6 * s, s * (0.8 + rand() * 0.45)]);
  items.sort((a, b) => a[1] - b[1]);
  for (const [tx, ty, ts] of items) out += tree(rand, tx, ty, ts);
  return out;
}

/** Molino con su torre reticulada, rueda de aspas y cola. */
export function windmill(x, y, s = 1) {
  const h = 92 * s;
  const w = 12 * s;
  const tx = x;
  const ty = y - h;
  let d = `M${r1(x - w)} ${r1(y)}L${r1(tx - 2 * s)} ${r1(ty)}M${r1(x + w)} ${r1(y)}L${r1(tx + 2 * s)} ${r1(ty)}`;
  for (let i = 0; i < 4; i++) {
    const y0 = y - (h * i) / 4;
    const y1 = y - (h * (i + 1)) / 4;
    const wa = w - ((w - 2 * s) * i) / 4;
    const wb = w - ((w - 2 * s) * (i + 1)) / 4;
    d += `M${r1(x - wa)} ${r1(y0)}L${r1(x + wb)} ${r1(y1)}M${r1(x + wa)} ${r1(y0)}L${r1(x - wb)} ${r1(y1)}M${r1(x - wb)} ${r1(y1)}H${r1(x + wb)}`;
  }
  let out = path(d, 't');
  const r = 19 * s;
  let blades = '';
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    blades += `M${r1(tx + Math.cos(a) * 4 * s)} ${r1(ty + Math.sin(a) * 4 * s)}L${r1(tx + Math.cos(a) * r)} ${r1(ty + Math.sin(a) * r)}`;
  }
  out += `<circle class="fp" cx="${r1(tx)}" cy="${r1(ty)}" r="${r1(r)}"/>`;
  out += path(blades, 't');
  out += `<circle cx="${r1(tx)}" cy="${r1(ty)}" r="${r1(r)}"/><circle cx="${r1(tx)}" cy="${r1(ty)}" r="${r1(3.5 * s)}"/>`;
  out += path(`M${r1(tx + 3 * s)} ${r1(ty)}L${r1(tx + 28 * s)} ${r1(ty + 2 * s)}L${r1(tx + 34 * s)} ${r1(ty - 8 * s)}L${r1(tx + 34 * s)} ${r1(ty + 9 * s)}L${r1(tx + 28 * s)} ${r1(ty + 2 * s)}`, 'l');
  return out;
}

/** Tanque australiano junto al molino. */
export function tank(x, y, s = 1) {
  const rx = 30 * s;
  const ry = 7 * s;
  const h = 16 * s;
  let out = path(`M${r1(x - rx)} ${r1(y - h)}V${r1(y)}A${r1(rx)} ${r1(ry)} 0 0 0 ${r1(x + rx)} ${r1(y)}V${r1(y - h)}`, 'fp');
  out += `<ellipse class="fk" cx="${r1(x)}" cy="${r1(y - h)}" rx="${r1(rx)}" ry="${r1(ry)}"/>`;
  let staves = '';
  for (let i = 1; i < 6; i++) {
    const xx = x - rx + (2 * rx * i) / 6;
    const k = Math.sqrt(1 - ((xx - x) / rx) ** 2);
    staves += `M${r1(xx)} ${r1(y - h + ry * k)}V${r1(y + ry * k)}`;
  }
  return out + path(staves, 'c');
}

/** Tajamar: espejo de agua con ondas y orilla con pasto. */
export function pond(rand, x, y, rx, ry) {
  let out = `<ellipse class="fk" cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}"/>`;
  let ripples = '';
  for (let i = 0; i < 5; i++) {
    const yy = y - ry * 0.5 + (ry * i) / 4;
    const k = Math.sqrt(Math.max(0, 1 - ((yy - y) / ry) ** 2));
    const w = rx * k * (0.35 + rand() * 0.3);
    const cx = x + (rand() - 0.5) * rx * 0.4 * k;
    ripples += `M${r1(cx - w)} ${r1(yy)}H${r1(cx + w)}`;
  }
  out += path(ripples, 'c');
  out += tufts(rand, (u, v) => {
    const a = Math.PI * (0.05 + u * 0.9);
    return [x - Math.cos(a) * rx * (1 + v * 0.05), y + Math.sin(a) * ry * 1.02];
  }, 7, { scale: () => 0.8 });
  return out;
}

/**
 * Vaca de costado (tipo Hereford): lomo recto con la cadera marcada, inserción de la cola alta,
 * pecho hondo con papada, cabeza en cuña con la cara blanca, manos rectas y patas con garrón.
 * Las patas del lado lejano van detrás, más oscuras. Mide unas 64 × 34 unidades; el suelo está en y = 34.
 */
export function cow(x, y, s = 1, flip = false) {
  const far = 'M37.4 21L37.9 28.6L37.7 32.6L37.3 34H40.2L40.1 32.6L40.3 28.6L40.4 21Z'
    + 'M18 22L20.4 26L18.6 29.4L18.4 32.6L18.1 34H21.2L21.1 32.6L21.4 29.2L23 25.6L22.6 21Z';
  const body = 'M10 8.4C12.5 7 15 7 17 7.2C24 7.8 31 7.6 36 7.2C38 7 39.6 7 41 7.6'
    + 'C43.6 8.6 45.6 9.6 47.4 10C48.6 9.6 49.8 9.8 50.6 10.6C52.4 12.6 54.6 16.6 55.6 19.6'
    + 'C56 21 55.2 22 53.8 22C52.6 22 51.6 21.4 51 20.6C50.2 19.4 49.2 18 47.8 17.6'
    + 'C46.2 18.2 45.2 19.8 44.4 21.4C43.8 22.6 43.6 23.6 43.4 24.6L43 28.6L43.2 32.6L43.8 34H40.4L40.4 32.6L40.2 28.6L39.8 23'
    + 'C35 24.2 27 24.6 20.4 23.6L19.2 26L16.4 29L16 32.6L16.6 34H13.2L13.2 32.6L13.2 29.6L12.4 27.4'
    + 'C11.8 24 10.4 20 9.6 16C9.2 13 9.4 10.4 10 8.4Z';
  const face = 'M47.6 10C48.8 9.6 50 9.8 50.8 10.8C52.5 12.8 54.6 16.6 55.6 19.6C56 21 55.2 22 53.8 22'
    + 'C52.6 22 51.6 21.4 51 20.6C50 18.6 49.2 16.2 48.6 14C48.2 12.6 47.8 11.2 47.6 10Z';
  const dewlap = 'M45.6 19C44.6 20.4 44 22 43.6 23.6C44.6 23.6 45.6 22.8 46.2 21.4C46.6 20.4 46.4 19.4 45.6 19Z';
  const hooves = 'M40.4 32.8H43.4L43.8 34H40.4ZM13.2 32.8H16.1L16.6 34H13.2ZM37.3 32.8H40.1L40.2 34H37.2ZM18.2 32.8H21.1L21.2 34H18.1Z';
  const tail = 'M10 8.6C8.6 10 8 13.6 8.2 18.6L8 23.4';
  const tuft = 'M8 23C7 24.4 7.1 26.2 8.1 27C8.8 26 9 24.4 8.4 23Z';
  const ear = 'M47.8 11.6C46.4 10.8 44.6 11 43.8 12C45 12.8 46.6 12.8 47.8 12.4Z';
  const mouth = 'M52 21.3C53 21.7 54 21.8 55 21.6';
  const shade = 'M40.6 9.6C41.8 12.6 42 16.6 41.4 20.4M13 12.2C14.4 15.8 16.6 18.8 19.6 20.6'
    + 'M24 22.8C29 23.8 34 23.8 38.4 23M16.4 7.4C17.4 8.4 17.8 9.6 17.6 11';
  const t = `translate(${r1(x)} ${r1(y)}) scale(${flip ? -s : s} ${s})${flip ? ' translate(-64 0)' : ''}`;
  return `<g transform="${t}">${path(far, 'fb2')}${path(hooves, 'fi n')}${path(body, 'fb')}${path(face, 'fwh t')}${path(dewlap, 'fwh t')}`
    + `${path(shade, 'c')}${path(tail, 'l')}${path(tuft, 'fwh t')}${path(ear, 'fb')}${path(mouth, 't')}`
    + `<circle class="fi n" cx="50.6" cy="13.4" r=".75"/><circle class="fi n" cx="55" cy="20.1" r=".45"/></g>`;
}

/** Contorno de vellón: festones hacia afuera sobre un óvalo cuadrado. */
function fleece(cx, cy, rx, ry, n, bump) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const c = Math.cos(a), sn = Math.sin(a);
    const k = 1 / Math.pow(Math.pow(Math.abs(c), 3) + Math.pow(Math.abs(sn), 3), 1 / 3);
    pts.push([cx + rx * c * k, cy + ry * sn * k]);
  }
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const [ax, ay] = pts[i];
    const [bx, by] = pts[(i + 1) % n];
    const mx = (ax + bx) / 2, my = (ay + by) / 2;
    const dx = mx - cx, dy = (my - cy) * (rx / ry);
    const len = Math.hypot(dx, dy) || 1;
    d += `Q${(mx + (dx / len) * bump).toFixed(1)} ${(my + (dy / len) * bump * (ry / rx)).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
  }
  return d + 'Z';
}
const FLEECE = fleece(21.6, 13.4, 14.4, 7.2, 26, 1.3);

/**
 * Oveja de costado: vellón ondulado de lomo recto, cabeza larga y oscura que sale del vellón,
 * orejas de costado y patas finas con garrón atrás. Mide unas 46 × 28 unidades; suelo en y = 28.
 */
export function sheep(x, y, s = 1, flip = false) {
  const farLegs = 'M28.2 18.4L28.6 23.6L28.3 28H29.8L30 23.6L29.7 18.4ZM16.4 18.4L17.6 22.6L17 28H18.5L19 22.6L18 18.4Z';
  const legs = 'M31 18.6L31.3 23.8L31.1 28H32.7L32.8 23.8L32.6 18.6Z'
    + 'M11.8 18.4L13.2 22.8L12.5 28H14.1L14.8 22.8L13.8 18.4Z';
  const head = 'M35.4 7.8C37.4 6.4 40.4 6.6 42.1 8.3C43.5 9.7 44.9 12.3 45.5 14.1C45.9 15.5 45.1 16.6 43.7 16.4'
    + 'C42.1 16.2 40.3 15.2 38.9 13.8C37.5 12.4 36.1 10.4 35.4 7.8Z';
  const ear = 'M38.6 9.2C36.8 8.6 34.6 8.9 33.2 9.9C34.8 10.9 37 11 38.8 10.4Z';
  const tail = 'M7.6 11.4C6.6 12.4 6.4 14 6.9 15.4C7.6 14.6 8.2 13.4 8.3 12Z';
  const curls = 'M12.6 10.4C13.4 9.4 14.8 9.6 15.2 10.8M19.6 8.6C20.4 7.6 21.8 7.8 22.2 9M26.4 9.6C27.2 8.6 28.6 8.8 29 10'
    + 'M15.8 15.2C16.6 14.2 18 14.4 18.4 15.6M23 13.4C23.8 12.4 25.2 12.6 25.6 13.8M30.4 14.4C31.2 13.4 32.6 13.6 33 14.8';
  const t = `translate(${r1(x)} ${r1(y)}) scale(${flip ? -s : s} ${s})${flip ? ' translate(-46 0)' : ''}`;
  return `<g transform="${t}">${path(farLegs, 'fi3 n')}${path(legs, 'fi2 n')}${path(tail, 'fp')}${path(FLEECE, 'fp')}${path(curls, 'c')}`
    + `${path(head, 'fi2')}${path(ear, 'fi2')}<circle cx="41.2" cy="10.6" r=".6" style="fill:#FBFAF6;stroke:none"/></g>`;
}

/** Fardo redondo de pasto, de costado. */
export function bale(x, y, s = 1) {
  const r = 12 * s;
  let out = path(`M${r1(x)} ${r1(y - 2 * r)}H${r1(x + 26 * s)}A${r1(r * 0.55)} ${r1(r)} 0 0 1 ${r1(x + 26 * s)} ${r1(y)}H${r1(x)}`, 'fw');
  out += `<ellipse class="fw" cx="${r1(x)}" cy="${r1(y - r)}" rx="${r1(r * 0.55)}" ry="${r1(r)}"/>`;
  out += path(`M${r1(x)} ${r1(y - r)}m-${r1(r * 0.3)} 0a${r1(r * 0.3)} ${r1(r * 0.55)} 0 1 0 ${r1(r * 0.6)} 0a${r1(r * 0.3)} ${r1(r * 0.55)} 0 1 0 -${r1(r * 0.6)} 0`, 'c');
  out += path(`M${r1(x + 6 * s)} ${r1(y - 2 * r + 4 * s)}H${r1(x + 24 * s)}M${r1(x + 4 * s)} ${r1(y - r)}H${r1(x + 28 * s)}M${r1(x + 6 * s)} ${r1(y - 4 * s)}H${r1(x + 24 * s)}`, 'c');
  return out;
}

/** Galpón de chapa a dos aguas, con portón abierto. */
export function shed(x, y, w = 120, h = 56) {
  const roof = h * 0.42;
  let out = path(`M${x} ${y}V${y - h}L${x + w / 2} ${y - h - roof}L${x + w} ${y - h}V${y}Z`, 'fp');
  out += path(`M${x - 8} ${y - h + 4}L${x + w / 2} ${y - h - roof - 2}L${x + w + 8} ${y - h + 4}`, 'r');
  let ribs = '';
  for (let i = 1; i < 9; i++) ribs += `M${r1(x + (w * i) / 9)} ${r1(y - h + (i <= 4.5 ? -1 : -1))}V${y}`;
  out += path(ribs, 'c');
  const dw = w * 0.36;
  const dx = x + (w - dw) / 2;
  out += path(`M${r1(dx)} ${y}V${r1(y - h * 0.72)}H${r1(dx + dw)}V${y}`, 'fi3');
  return out;
}

/** Bolsa de insumo (semilla, fertilizante) parada. */
export function sack(x, y, s = 1) {
  const d = `M${r1(x)} ${r1(y)}C${r1(x - 2 * s)} ${r1(y - 14 * s)} ${r1(x)} ${r1(y - 26 * s)} ${r1(x + 2 * s)} ${r1(y - 30 * s)}L${r1(x + 20 * s)} ${r1(y - 30 * s)}C${r1(x + 22 * s)} ${r1(y - 26 * s)} ${r1(x + 24 * s)} ${r1(y - 14 * s)} ${r1(x + 22 * s)} ${r1(y)}Z`;
  return path(d, 'fw') + path(`M${r1(x + 2 * s)} ${r1(y - 30 * s)}L${r1(x + 6 * s)} ${r1(y - 34 * s)}L${r1(x + 16 * s)} ${r1(y - 34 * s)}L${r1(x + 20 * s)} ${r1(y - 30 * s)}M${r1(x + 4 * s)} ${r1(y - 16 * s)}H${r1(x + 18 * s)}M${r1(x + 4 * s)} ${r1(y - 12 * s)}H${r1(x + 14 * s)}`, 'l');
}

/** Tractor chico con sembradora, de perfil hacia la derecha. */
export function tractor(x, y, s = 1) {
  const g = (d, cls) => path(d, cls);
  const t = `translate(${r1(x)} ${r1(y)}) scale(${s})`;
  const body = 'M20 -20H46L50 -8H56V2H14V-12Z';
  const cab = 'M22 -20V-38H40L44 -20';
  const glass = 'M25 -35H38L41 -23H25Z';
  const stack = 'M50 -8V-26';
  const seeder = 'M-34 -6H8L12 2M-34 -6V2M-28 -6V4M-18 -6V4M-8 -6V4M2 -6V4M-36 -12H6V-6';
  return `<g transform="${t}">${g(seeder, 'l')}${g('M-36 -12H6V-6H-36Z', 'fw')}${g(body, 'fp')}${g(cab, 'l')}${g(glass, 'fk')}${g(stack, 'l')}<circle class="fp" cx="26" cy="0" r="13"/><circle cx="26" cy="0" r="5"/><circle class="fp" cx="50" cy="4" r="8"/><circle cx="50" cy="4" r="3"/></g>`;
}

/** Sol bajo con rayado de grabado. */
export function sun(x, y, r) {
  let hatch = '';
  for (let i = -3; i <= 3; i++) {
    const yy = y + (i * r) / 4;
    const w = Math.sqrt(Math.max(0, r * r - (yy - y) ** 2));
    if (w > 2) hatch += `M${r1(x - w + 3)} ${r1(yy)}H${r1(x + w - 3)}`;
  }
  return `<circle class="fsun" cx="${x}" cy="${y}" r="${r}"/>` + path(hatch, 'c');
}

/** Pájaros lejanos. */
export const birds = list => path(list.map(([x, y, s = 1]) => `M${r1(x - 6 * s)} ${r1(y)}Q${r1(x - 3 * s)} ${r1(y - 3 * s)} ${r1(x)} ${r1(y)}Q${r1(x + 3 * s)} ${r1(y - 3 * s)} ${r1(x + 6 * s)} ${r1(y)}`).join(''), 't');

/** Envoltorio común: viewBox, clase y accesibilidad (decorativo salvo que tenga título). */
export function svg(viewBox, body, { title, cls = '', aspect = 'xMidYMid meet' } = {}) {
  const a11y = title ? `role="img" aria-label="${title}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="ill ${cls}" viewBox="${viewBox}" preserveAspectRatio="${aspect}" xmlns="http://www.w3.org/2000/svg" ${a11y}>${body}</svg>`;
}
