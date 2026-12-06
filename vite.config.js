import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'fs';
import { dirname, resolve } from 'path';

import { renderPartials } from './src/site/partials.js';
import { DOC_ARTICLES, DOC_CATEGORIES, DOCS_BASE, categoryHref, docHref } from './src/docs/content/index.js';

const SITE_URL = 'https://www.ruralit.blog';

/**
 * Cada ruta real de la documentación, con el título y la descripción que
 * también pone DocsApp en el navegador. Es la única fuente: de aquí salen las
 * páginas estáticas de la build y el control del sitemap.
 */
const docsRoutes = () => [
  ...DOC_CATEGORIES.map(category => ({
    path: categoryHref(category.id),
    title: `${category.title} | Documentación de Ruralit`,
    description: category.description,
  })),
  ...DOC_ARTICLES.map(article => ({
    path: docHref(article),
    title: `${article.title} | Documentación de Ruralit`,
    description: article.summary,
  })),
];

const escapeAttr = value =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** El HTML de la portada de /docs con el head de otra ruta. */
const withHead = (html, { path, title, description }) => {
  const url = `${SITE_URL}${path}`;
  const setContent = (pattern, value) => {
    html = html.replace(pattern, (_match, start, end) => `${start}${escapeAttr(value)}${end}`);
  };
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`);
  setContent(/(<meta name="description" content=")[^"]*(")/, description);
  setContent(/(<meta property="og:title" content=")[^"]*(")/, title);
  setContent(/(<meta property="og:description" content=")[^"]*(")/, description);
  setContent(/(<meta property="og:url" content=")[^"]*(")/, url);
  setContent(/(<meta name="twitter:title" content=")[^"]*(")/, title);
  setContent(/(<meta name="twitter:description" content=")[^"]*(")/, description);
  setContent(/(<link rel="canonical" href=")[^"]*(")/, url);
  return html;
};

/** Avisa si el sitemap no coincide con las páginas que publica la build. */
const checkSitemap = publishedPaths => {
  const sitemap = readFileSync(resolve(__dirname, 'public/sitemap.xml'), 'utf8');
  const listed = new Set(
    [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc.replace(SITE_URL, '').replace(/(.)\/$/, '$1')),
  );
  const published = new Set(publishedPaths.map(path => path.replace(/(.)\/$/, '$1')));
  const missing = [...published].filter(path => !listed.has(path));
  const unknown = [...listed].filter(path => !published.has(path));
  if (missing.length) console.warn(`\n[sitemap] Faltan en public/sitemap.xml:\n  ${missing.join('\n  ')}`);
  if (unknown.length) console.warn(`\n[sitemap] Entradas sin página publicada:\n  ${unknown.join('\n  ')}`);
};

/**
 * La documentación es una sola página (docs/index.html) que resuelve sus
 * rutas en el navegador. En la build se copia una vez por cada tema y cada
 * artículo (docs/<tema>/index.html, docs/<tema>/<artículo>/index.html), con
 * su propio título, descripción y canonical. Así el hosting sirve cada ruta
 * real con y sin barra final, y cualquier otra dirección da 404 con 404.html,
 * sin un rewrite comodín que responda 200 a todo.
 *
 * En `vite` (desarrollo) no hay build: el middleware sirve el mismo HTML para
 * las rutas reales. En `vite preview` se sirven los archivos de la build y,
 * como en el hosting, 404.html con estado 404 para lo que no existe.
 */
const docsPages = () => {
  let outDir = resolve(__dirname, 'dist');
  const docsPaths = new Set(docsRoutes().map(route => route.path));

  const devRewrite = (req, _res, next) => {
    const [pathname, search = ''] = (req.url ?? '').split('?');
    const clean = pathname.replace(/(.)\/$/, '$1');
    if (docsPaths.has(clean)) req.url = `${DOCS_BASE}/index.html${search ? `?${search}` : ''}`;
    next();
  };

  /** Lo que el hosting (cleanUrls) sirve para una ruta: el archivo, `.html` o `index.html`. */
  const servesFile = pathname => {
    const base = resolve(outDir, `.${decodeURIComponent(pathname)}`);
    return [base, `${base.replace(/[\\/]+$/, '')}.html`, resolve(base, 'index.html')].some(
      file => existsSync(file) && statSync(file).isFile(),
    );
  };

  const notFound = (req, res, next) => {
    const page = resolve(outDir, '404.html');
    const [pathname, search] = (req.url ?? '/').split('?');
    // Como Vercel: `/docs/stock` sirve docs/stock/index.html sin redirigir.
    const dirIndex = resolve(outDir, `.${decodeURIComponent(pathname)}`, 'index.html');
    if (!pathname.endsWith('/') && existsSync(dirIndex)) {
      req.url = `${pathname}/index.html${search ? `?${search}` : ''}`;
      return next();
    }
    if (req.method !== 'GET' || !existsSync(page) || servesFile(pathname)) return next();
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(readFileSync(page));
  };

  return {
    name: 'docs-pages',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      server.middlewares.use(devRewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(notFound);
    },
    closeBundle() {
      const docsIndex = resolve(outDir, 'docs/index.html');
      if (!existsSync(docsIndex)) return;
      const html = readFileSync(docsIndex, 'utf8');
      for (const route of docsRoutes()) {
        const file = resolve(outDir, `.${route.path}/index.html`);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, withHead(html, route));
      }
      checkSitemap([
        '/',
        ...Object.values(PAGES)
          .map(file => file.replace(__dirname, '').replace(/\\/g, '/'))
          .filter(file => file !== '/index.html' && file !== '/404.html')
          .map(file => file.replace(/\/index\.html$/, '/').replace(/\.html$/, '')),
        ...docsPaths,
      ]);
    },
  };
};

/**
 * Cabecera, pie, ilustraciones y poses de Ruli: cada página escribe un
 * marcador (<!--site:header-->, <!--ill:heroLandscape-->, <!--ruli:saludo-->…)
 * y aquí se reemplaza por HTML y SVG estáticos (src/site/partials.js).
 */
const sitePartials = () => ({
  name: 'site-partials',
  transformIndexHtml: {
    order: 'pre',
    handler: (html, ctx) => renderPartials(html, ctx.path ?? '/'),
  },
});

const PAGES = {
  main: resolve(__dirname, 'index.html'),
  notFound: resolve(__dirname, '404.html'),
  privacidad: resolve(__dirname, 'privacidad/index.html'),
  terminos: resolve(__dirname, 'terminos/index.html'),
  faq: resolve(__dirname, 'faq/index.html'),
  manual: resolve(__dirname, 'manual/index.html'),
  docs: resolve(__dirname, 'docs/index.html'),
  planes: resolve(__dirname, 'planes/index.html'),
  novas: resolve(__dirname, 'novedades/index.html'),
  'rodeo-y-ganaderia': resolve(__dirname, 'novedades/rodeo-y-ganaderia.html'),
  'ruli-el-asistente': resolve(__dirname, 'novedades/ruli-el-asistente.html'),
  'dictado-inteligente': resolve(__dirname, 'novedades/dictado-inteligente.html'),
  'actividad-del-equipo': resolve(__dirname, 'novedades/actividad-del-equipo.html'),
  'chats-del-equipo': resolve(__dirname, 'novedades/chats-del-equipo.html'),
  'motor-impositivo': resolve(__dirname, 'novedades/motor-impositivo.html'),
  'lectura-automatica': resolve(__dirname, 'novedades/lectura-automatica.html'),
  'control-de-stock': resolve(__dirname, 'novedades/control-de-stock.html'),
  'establecimientos-compartidos': resolve(__dirname, 'novedades/establecimientos-compartidos.html'),
  'organiza-los-gastos': resolve(__dirname, 'novedades/organiza-los-gastos.html'),
  'importar-datos-excel': resolve(__dirname, 'novedades/importar-datos-excel.html'),
};

export default defineConfig({
  plugins: [sitePartials(), react(), docsPages()],
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: PAGES,
    },
  },
});
