/*
 * Piezas compartidas del sitio, insertadas en la build (vite.config.js ›
 * sitePartials) donde cada página escribe un marcador:
 *
 *   <!--site:header-->   cabecera con la navegación
 *   <!--site:footer-->   pie con Ruli descansando
 *   <!--ill:NOMBRE-->    una escena de scenes.js (heroLandscape, sceneAnimales…)
 *   <!--ruli:POSE-->     una pose de Ruli (saludo, mapa, libreta, telefono, responde, festeja, descansa)
 *   <!--icon:NOMBRE--> y <!--badge:NOMBRE-->  glifos de las secciones
 *
 * Así cada página es HTML estático, sin JavaScript para dibujar.
 */
import * as scenes from './scenes.js';
import { RULI_POSES, ruliFace } from './ruli.js';
import { badge, icon } from './icons.js';

const SIGNUP = 'https://ruralit.site/signup';
const LOGIN = 'https://ruralit.site/login';
const CONTACT = 'https://mail.google.com/mail/?view=cm&fs=1&to=matiasluzardevv@gmail.com';

const NAV = [
  { href: '/#funciones', label: 'Funciones' },
  { href: '/#ruli', label: 'Ruli' },
  { href: '/planes/', label: 'Planes', match: '/planes/' },
  { href: '/novedades/', label: 'Novedades', match: '/novedades/' },
  { href: '/docs/', label: 'Ayuda', match: '/docs/' },
];

const logo = `<a href="/" class="site-logo" aria-label="Ruralit, ir al inicio">ruralit<span class="site-logo__dot" aria-hidden="true">.</span></a>`;

/* Popover de Ayuda (solo escritorio): por dónde empezar, las guías de cada sección
   con su ícono de la app, y abajo lo último y la solución de problemas. */
const HELP_START = [
  { href: '/docs/', title: 'Centro de ayuda', detail: 'Guías paso a paso de cada sección' },
  { href: '/docs/primeros-pasos', title: 'Primeros pasos', detail: 'Crea tu cuenta y configura tu campo' },
  { href: '/faq/', title: 'Preguntas frecuentes', detail: 'Planes, instalación, seguridad y Ruli' },
  { href: '/manual/', title: 'Manual de uso', detail: 'Lo básico, en el orden de la app' },
];
const HELP_SECTIONS = [
  ['animales', 'Animales'], ['potreros', 'Potreros'], ['insumos', 'Insumos'], ['tareas', 'Tareas'],
  ['actividad', 'Actividad'], ['balances', 'Balances'], ['agricultura', 'Agricultura'], ['equipo', 'Equipo'],
];

function helpPopover() {
  const start = HELP_START.map(({ href, title, detail }) =>
    `<a class="nav-pop__start" href="${href}"><span class="nav-pop__start-title">${title}</span><span class="nav-pop__start-detail">${detail}</span></a>`).join('');
  const sections = HELP_SECTIONS.map(([id, label]) =>
    `<a class="nav-pop__section" href="/docs/${id}">${badge(id, 'sm')}<span>${label}</span></a>`).join('');
  return `<div class="nav-pop__panel" id="nav-pop-ayuda" data-nav-pop-panel>
      <div class="nav-pop__grid">
        <div><p class="nav-pop__label">Para empezar</p>${start}</div>
        <div><p class="nav-pop__label">Guías por sección</p><div class="nav-pop__sections">${sections}</div></div>
      </div>
      <div class="nav-pop__foot">
        <a href="/novedades/rodeo-y-ganaderia.html"><span class="nav-pop__face">${ruliFace()}</span>Lo nuevo: tu rodeo por categoría. <span class="nav-pop__more">Lee la novedad ${icon('flecha')}</span></a>
        <a href="/docs/ayuda">¿Algo no funciona? <span class="nav-pop__more">Solución de problemas ${icon('flecha')}</span></a>
      </div>
    </div>`;
}

function header(pagePath) {
  const currentOf = match => (match && pagePath.startsWith(match) ? ' aria-current="page"' : '');
  const links = NAV.map(({ href, label, match }) => `<a href="${href}"${currentOf(match)}>${label}</a>`).join('');
  const desktopLinks = NAV.map(({ href, label, match }) => {
    if (href !== '/docs/') return `<a href="${href}"${currentOf(match)}>${label}</a>`;
    return `<div class="nav-pop" data-nav-pop>
      <a href="${href}"${currentOf(match)} aria-haspopup="true" aria-expanded="false" aria-controls="nav-pop-ayuda" data-nav-pop-trigger>${label}${icon('abajo', 'icon nav-pop__chevron')}</a>
      ${helpPopover()}
    </div>`;
  }).join('');
  return `<a class="skip-link" href="#contenido">Saltar al contenido</a>
<header class="site-header" data-site-header>
  <div class="site-header__inner">
    ${logo}
    <nav class="site-nav" aria-label="Principal">${desktopLinks}</nav>
    <div class="site-header__actions">
      <a class="btn btn--quiet" href="${LOGIN}">Iniciar sesión</a>
      <a class="btn btn--primary" href="${SIGNUP}">Crear cuenta</a>
    </div>
    <button class="site-menu-toggle" type="button" aria-expanded="false" aria-controls="site-menu" data-site-menu-toggle>
      <span class="visually-hidden">Abrir menú</span><span class="site-menu-toggle__bars" aria-hidden="true"></span>
    </button>
  </div>
  <div class="site-menu" id="site-menu" data-site-menu hidden>
    <nav aria-label="Menú">${links}</nav>
    <div class="site-menu__actions">
      <a class="btn btn--quiet btn--block" href="${LOGIN}">Iniciar sesión</a>
      <a class="btn btn--primary btn--block" href="${SIGNUP}">Crear cuenta gratis</a>
    </div>
  </div>
</header>
<script>
(function () {
  var h = document.querySelector('[data-site-header]');
  var b = h.querySelector('[data-site-menu-toggle]');
  var m = h.querySelector('[data-site-menu]');
  function set(open) {
    b.setAttribute('aria-expanded', String(open));
    b.querySelector('.visually-hidden').textContent = open ? 'Cerrar menú' : 'Abrir menú';
    m.hidden = !open;
    h.classList.toggle('is-open', open);
  }
  b.addEventListener('click', function () { set(m.hidden); });
  m.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) { set(false); b.focus(); } });
  var onScroll = function () { h.classList.toggle('is-scrolled', window.scrollY > 8); };
  // Popover de Ayuda: se abre al apoyar el cursor o al llegar con el teclado, y se cierra con Escape.
  var p = h.querySelector('[data-nav-pop]');
  if (p) {
    var t = p.querySelector('[data-nav-pop-trigger]');
    var timer;
    var show = function (open) {
      clearTimeout(timer);
      p.classList.toggle('is-open', open);
      t.setAttribute('aria-expanded', String(open));
    };
    var later = function (open, ms) { clearTimeout(timer); timer = setTimeout(function () { show(open); }, ms); };
    p.addEventListener('mouseenter', function () { later(true, 80); });
    p.addEventListener('mouseleave', function () { later(false, 160); });
    p.addEventListener('focusin', function () { show(true); });
    p.addEventListener('focusout', function (e) { if (!p.contains(e.relatedTarget)) show(false); });
    p.addEventListener('keydown', function (e) { if (e.key === 'Escape' && p.classList.contains('is-open')) { show(false); t.focus(); } });
    p.addEventListener('click', function (e) { if (e.target.closest('[data-nav-pop-panel] a')) show(false); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
</script>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="site-footer__art" aria-hidden="true">${scenes.contourBand(3, 120)}<div class="site-footer__ruli">${RULI_POSES.descansa('')}</div></div>
  <div class="site-footer__inner">
    <div class="site-footer__brand">
      ${logo}
      <p>La libreta del campo, con Ruli a tu lado. Animales, potreros, insumos, tareas y dinero, con tu equipo.</p>
    </div>
    <nav class="site-footer__cols" aria-label="Pie de página">
      <div><h2>Producto</h2><a href="/#funciones">Funciones</a><a href="/#ruli">Ruli</a><a href="/planes/">Planes</a><a href="/novedades/">Novedades</a></div>
      <div><h2>Ayuda</h2><a href="/docs/">Centro de ayuda</a><a href="/faq/">Preguntas frecuentes</a><a href="/manual/">Manual</a></div>
      <div><h2>Cuenta</h2><a href="${LOGIN}">Iniciar sesión</a><a href="${SIGNUP}">Crear cuenta</a></div>
      <div><h2>Legal</h2><a href="/privacidad/">Privacidad</a><a href="/terminos/">Términos de uso</a><a href="${CONTACT}" target="_blank" rel="noopener">Contacto</a></div>
    </nav>
  </div>
  <div class="site-footer__bottom">
    <span>© 2026 Ruralit</span>
    <span>Se usa desde el navegador, en el celular o la computadora.</span>
  </div>
</footer>`;
}

const SCENES = {
  heroLandscape: scenes.heroLandscape,
  sceneAnimales: scenes.sceneAnimales,
  sceneMapa: scenes.sceneMapa,
  sceneInsumos: scenes.sceneInsumos,
  sceneTareas: scenes.sceneTareas,
  sceneBalances: scenes.sceneBalances,
  sceneAgricultura: scenes.sceneAgricultura,
  sceneLost: scenes.sceneLost,
  closingLandscape: scenes.closingLandscape,
  contourBand: () => scenes.contourBand(7, 120),
};

const cache = new Map();
const memo = (key, fn) => {
  if (!cache.has(key)) cache.set(key, fn());
  return cache.get(key);
};

/** Reemplaza los marcadores de una página. `pagePath` es la ruta del HTML ('/planes/index.html'). */
export function renderPartials(html, pagePath = '/') {
  return html.replace(/<!--\s*(site|ill|ruli|icon|badge|face):([\w-]+)\s*-->/g, (match, kind, name) => {
    switch (kind) {
      case 'site':
        if (name === 'header') return header(pagePath);
        if (name === 'footer') return memo('footer', footer);
        break;
      case 'ill':
        if (SCENES[name]) return memo(`ill:${name}`, SCENES[name]);
        break;
      case 'ruli':
        if (RULI_POSES[name]) return memo(`ruli:${name}`, () => RULI_POSES[name](''));
        break;
      case 'face':
        return ruliFace(name === 'titled' ? 'Ruli' : '');
      case 'icon':
        return icon(name);
      case 'badge':
        return badge(name);
      default:
        break;
    }
    throw new Error(`[site] Marcador desconocido ${match} en ${pagePath}`);
  });
}
