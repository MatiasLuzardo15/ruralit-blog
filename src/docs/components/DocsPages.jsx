import React from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import {
  DOCS_BASE, DOC_ARTICLES, DOC_CATEGORIES, DOC_STARTING_POINTS, articlesOf, categoryHref, docHref,
  getArticleByKey, getCategory, neighborsOf,
} from '../content/index.js';
import { formatDocDate } from '../content/text.js';
import { Link } from '../router.jsx';
import { DocContent } from './DocBlocks.jsx';
import { shortcutLabel } from './platform.js';
import { RULI_POSES } from '../../site/ruli.js';

const SUPPORT_EMAIL = 'matiasluzardevv@gmail.com';

export const supportHref = subject =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${SUPPORT_EMAIL}&su=${encodeURIComponent(subject)}`;

/** Frases de ejemplo: el buscador se usa como el cuadro «¿Qué pasó hoy?» de la app. */
const SEARCH_EXAMPLES = ['armar el rodeo', 'cambio de potrero', 'stock mínimo', 'orden de trabajo', 'invitar al contador', 'importar Excel'];

const articleCount = count => `${count} ${count === 1 ? 'artículo' : 'artículos'}`;

/** La hoja de una página, con el tema arriba del título. */
function Sheet({ tab, children, className = '' }) {
  return (
    <div className={`dx-sheet ${className}`}>
      {tab}
      <div className="dx-sheet-inner">{children}</div>
    </div>
  );
}

/** Dónde estás: Ayuda / Tema. En un artículo, el tema es un enlace. */
function TopicTab({ category, linked }) {
  return (
    <nav className="dx-tab" aria-label="Ruta">
      <Link href={`${DOCS_BASE}/`}>Ayuda</Link>
      <span className="dx-tab-sep" aria-hidden="true">/</span>
      {linked
        ? <Link href={categoryHref(category.id)}>{category.title}</Link>
        : <span aria-current="page">{category.title}</span>}
    </nav>
  );
}

/** Una línea del índice: título y bajada a la izquierda, puntos guía y el dato a la derecha. */
function IndexLine({ href, title, detail, aside }) {
  return (
    <li>
      <Link href={href} className="dx-line">
        <span className="dx-line-text">
          <span className="dx-line-title">{title}</span>
          {detail && <span className="dx-line-detail">{detail}</span>}
        </span>
        {aside && <span className="dx-line-aside">{aside}</span>}
      </Link>
    </li>
  );
}

export function DocsHome({ openSearch }) {
  const latest = DOC_ARTICLES.reduce((max, article) => (article.updated > max ? article.updated : max), '');
  const firstSteps = DOC_STARTING_POINTS.map(getArticleByKey).filter(Boolean);

  return (
    <div className="dx-home-page">
      <header className="dx-hero">
        <div className="dx-hero-inner">
          <div className="dx-hero-copy">
            <p className="dx-kicker">Centro de ayuda</p>
            <h1 className="dx-hero-title">Cómo usar Ruralit, sección por sección.</h1>
            <p className="dx-hero-lead">
              Cuéntanos qué quieres hacer, como cuando anotas algo en la app, y te llevamos a la guía que lo explica.
            </p>

            <button type="button" onClick={() => openSearch()} className="dx-ask">
              <span className="dx-ask-prompt">¿Qué quieres hacer?</span>
              <span className="dx-ask-line">
                <Search size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>Ej.: cerrar el ejercicio</span>
                <kbd aria-hidden="true">{shortcutLabel()}</kbd>
              </span>
            </button>

            <div className="dx-ask-examples" aria-label="Búsquedas de ejemplo">
              {SEARCH_EXAMPLES.map(example => (
                <button key={example} type="button" onClick={() => openSearch(example)}>{example}</button>
              ))}
            </div>
          </div>
          <div className="dx-hero-ruli" aria-hidden="true" dangerouslySetInnerHTML={{ __html: RULI_POSES.libreta('') }} />
        </div>
      </header>

      <div className="dx-home-body">
        <section className="dx-start" aria-labelledby="dx-first">
          <div className="dx-block-head">
            <h2 id="dx-first" className="dx-block-title">Si es tu primera vez</h2>
            <p className="dx-block-note">Léelas en este orden para configurar tu campo y hacer tus primeros registros.</p>
          </div>
          <ol className="dx-first-steps">
            {firstSteps.map((article, index) => (
              <li key={docHref(article)}>
                <Link href={docHref(article)} className="dx-first-card">
                  <span className="dx-first-num" aria-hidden="true">{index + 1}</span>
                  <span className="dx-first-title">{article.title}</span>
                  <ArrowRight size={16} aria-hidden="true" className="dx-first-arrow" />
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section className="dx-topics" aria-labelledby="dx-topics">
          <div className="dx-block-head">
            <h2 id="dx-topics" className="dx-block-title">Temas</h2>
            <p className="dx-block-note">
              {DOC_ARTICLES.length} artículos en {DOC_CATEGORIES.length} temas, revisados contra la app
              {latest && <> el {formatDocDate(latest)}</>}.
            </p>
          </div>
          <ul className="dx-topic-grid">
            {DOC_CATEGORIES.map(category => (
              <li key={category.id}>
                <Link href={categoryHref(category.id)} className="dx-topic-card">
                  <span className="dx-topic-title">{category.title}</span>
                  <span className="dx-topic-detail">{category.description}</span>
                  <span className="dx-topic-count">{articleCount(articlesOf(category.id).length)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <aside className="dx-help" aria-labelledby="dx-help-title">
          <div className="dx-help-ruli" aria-hidden="true" dangerouslySetInnerHTML={{ __html: RULI_POSES.saludo('') }} />
          <div>
            <h2 id="dx-help-title" className="dx-help-title">¿No encuentras algo?</h2>
            <p>
              Las <a href="/faq/" className="dx-link">preguntas frecuentes</a> responden lo rápido en una o dos frases.
              Si algo no coincide con la app, <a href={supportHref('Documentación de Ruralit')} target="_blank" rel="noopener noreferrer" className="dx-link">escríbenos</a> y te respondemos por correo.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function DocsCategoryPage({ category }) {
  const articles = articlesOf(category.id);

  return (
    <Sheet tab={<TopicTab category={category} />}>
      <header className="dx-sheet-head">
        <h1 className="dx-title">{category.title}</h1>
        <p className="dx-lead">{category.description}</p>
      </header>
      <ul className="dx-lines is-articles">
        {articles.map(article => (
          <IndexLine key={article.slug} href={docHref(article)} title={article.title} detail={article.summary} />
        ))}
      </ul>
    </Sheet>
  );
}

export function DocsArticlePage({ article, category }) {
  const { previous, next } = neighborsOf(article);
  const related = (article.related ?? []).map(getArticleByKey).filter(Boolean);

  return (
    <Sheet tab={<TopicTab category={category} linked />}>
      <header className="dx-sheet-head">
        <h1 className="dx-title">{article.title}</h1>
        <p className="dx-lead">{article.summary}</p>
        <p className="dx-meta">Revisado el {formatDocDate(article.updated)}</p>
      </header>

      <div className="dx-article-body">
        <DocContent article={article} />
      </div>

      {related.length > 0 && (
        <section className="dx-related" aria-labelledby="dx-related">
          <h2 id="dx-related" className="dx-sheet-heading">Sigue leyendo</h2>
          <ul className="dx-lines">
            {related.map(candidate => (
              <IndexLine
                key={docHref(candidate)}
                href={docHref(candidate)}
                title={candidate.title}
                aside={getCategory(candidate.category)?.title}
              />
            ))}
          </ul>
        </section>
      )}

      {(previous || next) && (
        <div role="navigation" aria-label={`Otros artículos de ${category.title}`} className="dx-pager">
          {previous ? (
            <Link href={docHref(previous)} className="dx-pager-link">
              <span className="dx-pager-label"><ArrowLeft size={14} aria-hidden="true" /> Anterior</span>
              <span className="dx-pager-title">{previous.title}</span>
            </Link>
          ) : <span />}
          {next && (
            <Link href={docHref(next)} className="dx-pager-link is-next">
              <span className="dx-pager-label">Siguiente <ArrowRight size={14} aria-hidden="true" /></span>
              <span className="dx-pager-title">{next.title}</span>
            </Link>
          )}
        </div>
      )}

      <p className="dx-margin-note">
        ¿Algo no coincide con lo que ves en la app?{' '}
        <a href={supportHref(`Documentación: ${article.title}`)} target="_blank" rel="noopener noreferrer" className="dx-link">
          Avísanos y lo corregimos
        </a>.
      </p>
    </Sheet>
  );
}
