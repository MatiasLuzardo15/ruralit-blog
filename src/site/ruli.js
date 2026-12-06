/*
 * Ruli de cuerpo entero para el sitio público.
 *
 * La cabeza es el mismo dibujo que la cara de la app (ruralia
 * public/ruli-face.svg y RuliAvatar): mismas coordenadas (viewBox de la cara
 * "32 14 104 82") y los mismos colores fijos del personaje (DESIGN.md ›
 * Personaje Ruli). El cuerpo sigue su volumen: frente verde con el lado en
 * sombra corrido a la izquierda, como la cara. Cada pose es una función que
 * devuelve un SVG en línea, sin JavaScript en el navegador.
 */

const C = {
  face: '#66C22E',
  side: '#3A9A2A',
  ink: '#0B1206',
  shine: '#FFFFFF',
  hat: '#F0B43C',
  hatShade: '#D49A2B',
  band: '#B97A1E',
  wheat: '#F5C518',
  dot: '#D4FF55',
};

const EYES = {
  idle: `<rect x="66.5" y="58" width="11" height="17" rx="3" fill="${C.ink}"/><rect x="71.5" y="60" width="4.5" height="4.5" rx="1" fill="${C.shine}"/><rect x="86.5" y="58" width="11" height="17" rx="3" fill="${C.ink}"/><rect x="91.5" y="60" width="4.5" height="4.5" rx="1" fill="${C.shine}"/>`,
  happy: `<path d="M67 68Q72 59 77 68M87 68Q92 59 97 68" stroke="${C.ink}" stroke-width="3.4" stroke-linecap="round" fill="none"/>`,
  sleep: `<path d="M67 66Q72 71.5 77 66M87 66Q92 71.5 97 66" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" fill="none"/>`,
  look: `<rect x="67.5" y="58" width="11" height="17" rx="3" fill="${C.ink}"/><rect x="73" y="60" width="4.5" height="4.5" rx="1" fill="${C.shine}"/><rect x="87.5" y="58" width="11" height="17" rx="3" fill="${C.ink}"/><rect x="93" y="60" width="4.5" height="4.5" rx="1" fill="${C.shine}"/>`,
};

const MOUTH = {
  smile: `<path d="M78.5 73H86.5Q86.5 79.5 82.5 79.5Q78.5 79.5 78.5 73Z" fill="${C.ink}"/>`,
  talk: `<ellipse cx="82.5" cy="76.5" rx="4.2" ry="3.6" fill="${C.ink}"/>`,
  big: `<path d="M76 72H89Q89 82.5 82.5 82.5Q76 82.5 76 72Z" fill="${C.ink}"/>`,
  soft: `<path d="M79.5 76.5Q82.5 79 85.5 76.5" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`,
};

const HAT = `<g transform="translate(0 -4)"><polygon points="35,51 54,44 106,42 127,49 106,57 56,59" fill="${C.hatShade}"/><polygon points="35,48 54,41 106,39 127,46 106,54 56,56" fill="${C.hat}"/><polygon points="57,43 63,25 67,23 61,42" fill="${C.hatShade}"/><polygon points="61,42 67,23 96,22 102,41" fill="${C.hat}"/><polygon points="62,36 100,35 102,41 61,42" fill="${C.band}"/><polygon points="57,43 59,37 62,36 61,42" fill="${C.band}"/><g transform="translate(60 38) rotate(-38)"><path d="M0 0V-22" stroke="${C.wheat}" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="-3.5" cy="-6" rx="4" ry="2.2" fill="${C.wheat}" transform="rotate(-35 -3.5 -6)"/><ellipse cx="3.5" cy="-7" rx="4" ry="2.2" fill="${C.wheat}" transform="rotate(35 3.5 -7)"/><ellipse cx="-3.5" cy="-11" rx="4" ry="2.2" fill="${C.wheat}" transform="rotate(-35 -3.5 -11)"/><ellipse cx="3.5" cy="-12" rx="4" ry="2.2" fill="${C.wheat}" transform="rotate(35 3.5 -12)"/><ellipse cx="-3.5" cy="-16" rx="4" ry="2.2" fill="${C.wheat}" transform="rotate(-35 -3.5 -16)"/><ellipse cx="3.5" cy="-17" rx="4" ry="2.2" fill="${C.wheat}" transform="rotate(35 3.5 -17)"/><ellipse cx="0" cy="-23" rx="2.4" ry="4" fill="${C.wheat}"/></g></g>`;

/** Cabeza en las coordenadas de la cara de la app. */
const head = (eyes = 'idle', mouth = 'smile', tilt = 0) =>
  `<g${tilt ? ` transform="rotate(${tilt} 82 70)"` : ''}><rect x="48" y="46" width="52" height="47" rx="16" fill="${C.side}"/><rect x="56" y="44" width="52" height="47" rx="16" fill="${C.face}"/><rect x="58" y="49" width="48" height="5" rx="2.5" fill="${C.side}" opacity=".3"/>${EYES[eyes]}${MOUTH[mouth]}${HAT}</g>`;

/** Torso con el lado en sombra y el punto del logo como insignia. */
const torso = `<rect x="58" y="96" width="44" height="46" rx="13" fill="${C.side}"/><rect x="64" y="94" width="44" height="46" rx="13" fill="${C.face}"/><circle cx="96" cy="106" r="3.3" fill="${C.dot}" stroke="${C.ink}" stroke-width=".9"/>`;

const limb = d => `<path d="${d}" stroke="${C.side}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="4.6" fill="${C.face}"/>`;
const boots = `<path d="M75 140V156M96 140V156" stroke="${C.side}" stroke-width="7.5" stroke-linecap="round"/><path d="M69 158.5Q69 154 75 154Q80.5 154 81 158.5Z" fill="${C.ink}"/><path d="M90 158.5Q90 154 96 154Q101.5 154 102 158.5Z" fill="${C.ink}"/>`;
const shadow = (cx = 86, rx = 30) => `<ellipse class="ruli-shadow" cx="${cx}" cy="160" rx="${rx}" ry="3.2"/>`;

const wrap = (viewBox, body, title) =>
  `<svg class="ruli" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" ${title ? `role="img" aria-label="${title}"` : 'aria-hidden="true" focusable="false"'}>${body}</svg>`;

/* ------------------------------------------------------------------ */
/* Poses                                                                */
/* ------------------------------------------------------------------ */

/** Saluda con la mano en alto. */
export const ruliSaludo = (title = 'Ruli saluda') =>
  wrap(
    '28 4 124 162',
    shadow() + boots + limb('M66 104Q56 116 58 130') + hand(58, 131) + torso + limb('M106 104Q120 96 124 76') + hand(124.5, 74) +
      `<path d="M134 66Q139 72 136 80M139 61Q146 70 142 82" stroke="${C.side}" stroke-width="2" stroke-linecap="round" fill="none"/>` +
      head('idle', 'smile', -4),
    title,
  );

/** Señala un mapa de potreros con una varilla. */
export const ruliMapa = (title = 'Ruli señala el mapa de potreros') =>
  wrap(
    '28 4 196 162',
    shadow() +
      // Pizarra con el mapa.
      `<path d="M150 150L162 128M206 150L194 128" stroke="#8A5A24" stroke-width="3" stroke-linecap="round"/>` +
      `<rect x="132" y="38" width="86" height="92" rx="6" fill="#FBFAF6" stroke="#34433A" stroke-width="1.4"/>` +
      `<path d="M140 48L176 44L210 50L212 96L190 122L146 118L138 84Z" fill="#DCE5D6" stroke="#34433A" stroke-width="1.2"/>` +
      `<path d="M176 44L174 84L190 122M138 84L174 84L212 82" stroke="#34433A" stroke-width="1.2" fill="none"/>` +
      `<path d="M176 44L210 50L212 82L174 84Z" fill="#EFE6CF"/><path d="M182 50L180 82M190 48L188 83M198 49L197 83M206 50L205 82" stroke="#34433A" stroke-width=".7" opacity=".55"/>` +
      `<ellipse cx="156" cy="66" rx="9" ry="5.5" fill="#D9E7EA" stroke="#34433A" stroke-width="1"/>` +
      `<path d="M144 100Q158 92 170 102M146 110Q160 102 172 112" stroke="#34433A" stroke-width=".7" fill="none" opacity=".55"/>` +
      boots + limb('M66 104Q56 116 58 130') + hand(58, 131) + torso + limb('M106 104Q122 100 134 92') + hand(135, 91) +
      `<path d="M137 89L162 70" stroke="#8A5A24" stroke-width="2.6" stroke-linecap="round"/>` +
      head('look', 'talk', 3),
    title,
  );

/** Anota en su libreta. */
export const ruliLibreta = (title = 'Ruli anota en su libreta') =>
  wrap(
    '28 4 124 162',
    shadow() + boots + torso +
      `<g transform="rotate(-8 88 118)"><rect x="72" y="104" width="30" height="36" rx="3" fill="#FBFAF6" stroke="#34433A" stroke-width="1.3"/><path d="M77 113H97M77 119H97M77 125H93M77 131H88" stroke="#34433A" stroke-width="1" opacity=".6"/><path d="M72 104H102V109H72Z" fill="#B97A1E"/></g>` +
      limb('M66 104Q60 120 74 126') + hand(75, 126) + limb('M106 104Q114 116 104 120') + hand(103, 120) +
      `<path d="M104 120L114 104" stroke="#8A5A24" stroke-width="2.4" stroke-linecap="round"/>` +
      head('look', 'soft', 6),
    title,
  );

/** Muestra el teléfono con una conversación. */
export const ruliTelefono = (title = 'Ruli con el teléfono') =>
  wrap(
    '28 4 138 162',
    shadow() + boots + limb('M66 104Q56 116 58 130') + hand(58, 131) + torso +
      `<rect x="112" y="72" width="26" height="44" rx="5" fill="#1C1F1D"/><rect x="114.5" y="77" width="21" height="34" rx="2" fill="#E3ECEE"/>` +
      `<rect x="117" y="81" width="13" height="6" rx="3" fill="#FFFFFF"/><rect x="121" y="90" width="12" height="6" rx="3" fill="#66C22E"/><rect x="117" y="99" width="15" height="6" rx="3" fill="#FFFFFF"/>` +
      limb('M106 104Q118 112 116 100') + hand(115.5, 99) +
      head('look', 'talk', 2),
    title,
  );

/** Responde una pregunta, con la mano abierta y un globo de diálogo. */
export const ruliResponde = (title = 'Ruli responde') =>
  wrap(
    '28 0 150 166',
    shadow() + boots + limb('M66 104Q56 116 58 130') + hand(58, 131) + torso + limb('M106 106Q120 114 128 104') + hand(129, 103) +
      `<path d="M126 18H170Q176 18 176 24V46Q176 52 170 52H140L130 60L132 52H126Q120 52 120 46V24Q120 18 126 18Z" fill="#FFFFFF" stroke="#34433A" stroke-width="1.3"/>` +
      `<circle cx="136" cy="35" r="3" fill="#3A9A2A"/><circle cx="148" cy="35" r="3" fill="#3A9A2A"/><circle cx="160" cy="35" r="3" fill="#3A9A2A"/>` +
      head('idle', 'talk', 0),
    title,
  );

/** Festeja con los brazos arriba. */
export const ruliFesteja = (title = 'Ruli festeja') =>
  wrap(
    '20 -4 134 170',
    shadow(86, 24) + boots + limb('M66 104Q52 92 50 72') + hand(50, 70) + torso + limb('M106 104Q120 92 122 72') + hand(122, 70) +
      `<g fill="${C.wheat}"><ellipse cx="38" cy="56" rx="4" ry="2.2" transform="rotate(-30 38 56)"/><ellipse cx="136" cy="50" rx="4" ry="2.2" transform="rotate(30 136 50)"/><ellipse cx="30" cy="84" rx="3.4" ry="1.9" transform="rotate(20 30 84)"/><ellipse cx="144" cy="82" rx="3.4" ry="1.9" transform="rotate(-20 144 82)"/></g>` +
      `<g fill="${C.face}"><circle cx="44" cy="40" r="2.4"/><circle cx="128" cy="34" r="2.4"/><circle cx="140" cy="64" r="2"/></g>` +
      `<path d="M34 70L28 68M138 70L144 68M42 34L38 30M132 28L136 24" stroke="${C.side}" stroke-width="2" stroke-linecap="round"/>` +
      head('happy', 'big', 0),
    title,
  );

/** Descansa sentado sobre un fardo, con los ojos cerrados. */
export const ruliDescansa = (title = 'Ruli descansa') =>
  wrap(
    '20 4 150 168',
    `<ellipse class="ruli-shadow" cx="88" cy="168" rx="46" ry="3.4"/>` +
      // Fardo.
      `<path d="M44 132H128A10 18 0 0 1 128 168H44Z" fill="#EFE3BE" stroke="#34433A" stroke-width="1.2"/>` +
      `<ellipse cx="44" cy="150" rx="10" ry="18" fill="#EFE3BE" stroke="#34433A" stroke-width="1.2"/><ellipse cx="44" cy="150" rx="5" ry="9" fill="none" stroke="#34433A" stroke-width=".8" opacity=".6"/>` +
      `<path d="M58 140H122M56 150H126M58 160H122" stroke="#34433A" stroke-width=".8" opacity=".5"/>` +
      `<path d="M75 136Q75 150 70 160M96 136Q98 150 94 160" stroke="${C.side}" stroke-width="7.5" stroke-linecap="round" fill="none"/>` +
      `<path d="M63 163Q63 158 70 158Q75.5 158 76 163Z" fill="${C.ink}"/><path d="M88 163Q88 158 94 158Q99.5 158 100 163Z" fill="${C.ink}"/>` +
      `<g transform="translate(0 -4)">${torso}${limb('M66 104Q62 122 76 128')}${hand(77, 128)}${limb('M106 104Q110 122 96 128')}${hand(95, 128)}${head('sleep', 'soft', -6)}</g>` +
      `<text x="122" y="40" class="ruli-z">z</text><text x="134" y="26" class="ruli-z ruli-z--sm">z</text>`,
    title,
  );

export const RULI_POSES = {
  saludo: ruliSaludo,
  mapa: ruliMapa,
  libreta: ruliLibreta,
  telefono: ruliTelefono,
  responde: ruliResponde,
  festeja: ruliFesteja,
  descansa: ruliDescansa,
};

/** Cara sola (logo del asistente en botones y avisos). */
export const ruliFace = (title = '') =>
  `<svg class="ruli-face" viewBox="32 14 104 82" xmlns="http://www.w3.org/2000/svg" ${title ? `role="img" aria-label="${title}"` : 'aria-hidden="true" focusable="false"'}>${head('idle', 'smile')}</svg>`;
