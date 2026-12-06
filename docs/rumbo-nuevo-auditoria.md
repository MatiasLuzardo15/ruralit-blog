# Auditoría del sitio público: rumbo nuevo

Fecha: 2026-12-05. Rama: `rediseno-rumbo-nuevo`. Fuente de verdad: el repositorio de la app
(`ruralia`: `PRODUCT.md`, `DESIGN.md`, `docs/dev/*`, `docs/dev/ux/plan-*.md`, README de módulos y la
navegación real de `src/app/shell/BottomNav.tsx`).

## Qué es la app hoy (resumen verificado)

- Secciones reales de la navegación: Asistente (Ruli, «Pregúntame algo»), Actividad, Balances, Potreros,
  Tareas, Animales, Insumos y Equipo.
- **Animales:** rodeo por categoría, nacimientos, mortandad, destete, consumo, recuento, cambio de categoría,
  «Ubicar animales» y «Cambio de potrero».
- **Potreros:** lista con ocupación del día, mapa con capas (cultivos, agua e instalaciones, límite del campo),
  vista Rotación y métricas por potrero (carga UG/ha). El mapa es de Pro (capacidad `paddock_map`).
- **Insumos:** stock con ingreso, uso y recuento.
- **Tareas:** lista, tablero y calendario; responsables; comprobante «Orden de trabajo» (T-AAAA-NNNN) y
  «Enviar por WhatsApp», que abre el WhatsApp de quien envía con el texto listo (Ruralit no envía nada solo).
- **Actividad:** historial central con filtros (recurso, potrero, etc.).
- **Balances:** ingresos y gastos, ejercicio julio–junio o año civil, PDF.
- **Equipo:** roles Encargado, Colaborador y Solo ver. El acceso al dinero por integrante («sin dinero») está
  construido en el servidor, pero todavía nadie puede quedar restringido (compuerta hasta el corte 9).
- **Agricultura:** Siembra y Cosecha por potrero ya existen; labores con insumos (pulverización,
  fertilización) y márgenes por campaña están planificados.
- **Ruli:** el asistente vive en la app. WhatsApp y la IA en vivo para todos todavía no están disponibles.
- Es una **PWA** que se instala desde el navegador. Necesita conexión. El motor local de palabras («NLP»)
  está retirado.

## Hallazgos por página

| Página | Desactualizado o incorrecto | Falta |
|---|---|---|
| Inicio (`index.html`) | Relato 100 % financiero (monedas, impuestos, proyectos). «App para Android» en el JSON-LD y en el cierre. Registro «con una frase o el dictado» (motor local retirado). Ruli descrito como beta de Pro sin aclarar qué falta. Tres planes con Equipos. Animaciones React pesadas (héroe, gráfico, demo de equipo) y fuentes de Google/Fontshare. | Animales, Potreros y mapa, Insumos, Tareas, Actividad, roles sin finanzas, agricultura llegando, WhatsApp «Próximamente», Ruli como guía. |
| Planes (`planes/`) | Prueba de **30 días por solicitud** (la especificación vigente dice 14 días automáticos al registrarse). «Registro rápido con una frase o el dictado» como función de todos los planes. No menciona el mapa (Pro). Equipos ocupa un tercio de la página. | Mapa de potreros en la comparación. |
| FAQ (`faq/`) | «Hay una app para Android». Registro «con una frase» y dictado. Relato de libreta financiera. | Preguntas sobre animales, potreros, tareas, WhatsApp e instalación como PWA. |
| Manual (`manual/`) | Secciones viejas (Inicio, Movimientos, Stock, Reportes). «App para Android». Registro rápido con frase. | Secciones actuales: Animales, Potreros, Insumos, Tareas, Actividad, Equipo. |
| Novedades (`novedades/`) | Índice correcto como archivo, pero sin aviso en entradas que describen funciones retiradas. | Nota en «Dictado por voz» (motor local retirado) y en «Ruli, el asistente» («app para Android»). |
| Entradas del blog | «Dictado inteligente» describe el motor local. «Ruli» habla de la app para Android. «Organiza los gastos» y «Rodeo» mencionan la frase o el dictado de Inicio. | Notas cortas de actualización; no se inventan entradas nuevas. |
| Ayuda (`docs/`) | `primeros-pasos.js` dice «tiene una app para Android». Varios artículos citan el registro rápido con frase y el dictado. | Fuera del alcance de este rediseño reescribir el centro de ayuda; se corrigen las afirmaciones falsas puntuales y la identidad visual. |
| Privacidad y Términos | Coinciden con `ruralia/docs/privacidad.md` y `terminos.md`, que todavía mencionan la app móvil, Firebase Cloud Messaging y el dictado procesado en el dispositivo. | No se cambia texto legal sin el dueño (ver preguntas abiertas). Solo identidad visual. |
| 404 | Correcto. | Identidad nueva e ilustración. |
| Video (`video/el-problema`) | No se publica (no está en la build); es la fuente del video del héroe anterior. | Nada. |
| Sitemap | Correcto contra las páginas publicadas; `lastmod` viejos. | `lastmod` de las páginas que cambian. |
| Manuales markdown en la raíz | `manual_usuario_ruralit.md` y `manual_movimientos_inversiones.md` describen la app de mitad de 2026 (registro con rayo, Libreta, emojis). No se publican. | Aviso de documento histórico. |

## Identidad visual: estado de partida

- Paleta crema y verde propia del sitio (`--cream`, `--agri`), no la de la app.
- Inter y General Sans desde Google y Fontshare; la app usa Inter Tight autohospedada y Orbitron solo en el logo.
- Logo como imagen (`z.svg`, 24 KB); la app lo escribe en Orbitron: «ruralit» con el punto en `--logo-dot`.
- Sin ilustración propia. Ruli aparece solo como cara.

## Preguntas abiertas para el dueño

1. **Prueba de Pro:** ¿14 días automáticos al registrarse (especificación vigente) o 30 días por solicitud
   (texto actual del sitio y de la app)? El sitio dice «prueba gratuita sin tarjeta» sin número hasta confirmar.
2. **Precio de Pro:** la especificación fija USD 9,90 por mes, pero el sitio nunca publicó precio. ¿Se publica?
3. **Equipos:** el pedido habla de Gratis y Pro. ¿Se quita Equipos del sitio o queda como «en desarrollo»?
   Quedó como una línea «en desarrollo» en Planes.
4. **Rol sin finanzas:** construido pero bloqueado hasta el corte 9. El sitio lo muestra como «Próximamente».
5. **Ruli:** ¿sigue en beta cerrada para Pro o se presenta todo como «Próximamente»? El sitio dice: Ruli ya
   está en la app; las respuestas con IA para todos y WhatsApp llegan próximamente.
6. **Textos legales:** Privacidad y Términos mencionan la app móvil, Firebase Cloud Messaging y el dictado
   local, igual que la fuente de ruralia. ¿Se actualizan ambos documentos?
7. **Mapa de potreros:** Plan y facturación de la app lo rotula «En desarrollo» en Pro, mientras el mapa ya
   está construido. El sitio dice «Mapa de potreros: Pro».

## Decisiones del dueño durante el rediseño (2026-12-06)

- Nada se presenta como «Próximamente». Ruli por WhatsApp sale disponible junto con la republicación del sitio.
- En consecuencia: el sitio muestra a Ruli en la app y por WhatsApp como parte de Pro, sin «beta cerrada»; el rol
  «Sin finanzas» aparece sin etiqueta; las labores agrícolas y el margen por campaña no se mencionan; Equipos se
  quitó de Planes. Si alguna de esas piezas no llega con la republicación, hay que ajustar Inicio, Planes, FAQ,
  Manual y el artículo de ayuda «Qué es Ruli».
