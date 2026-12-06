import { h2, list, note, p, path, steps, table, tip } from '../blocks.js';

const UPDATED = '2026-12-06';

export const planesArticles = [
  {
    slug: 'gratis-pro-y-equipos',
    category: 'planes',
    title: 'Gratis, Pro y Equipos',
    summary: 'Qué incluye cada plan, los límites de establecimientos y personas, y qué funciones son de Pro, como Ruli y el mapa de potreros.',
    keywords: ['plan', 'planes', 'gratis', 'pro', 'equipos', 'límites', 'suscripción', 'premium', 'ruli', 'asistente', 'mapa', 'reportes'],
    updated: UPDATED,
    related: ['planes/prueba-gratuita-de-pro', 'planes/si-dejas-pro', 'ruli/que-es-ruli'],
    blocks: [
      p('En ningún plan se cobra por registro: puedes cargar todo lo que pasa en el campo sin límite. La diferencia está en cuántos campos y personas manejas, la profundidad del análisis, las alertas y Ruli. La comparación completa está en [la página de planes](/planes/).'),

      h2('Los límites'),
      table(
        ['', 'Gratis', 'Ruralit Pro'],
        ['**Establecimientos propios**', '1', '5'],
        ['**Compartidos contigo**', '1', '3'],
        ['**Personas**', '3 en total', '4 por establecimiento'],
        ['**Importaciones de Excel**', '3 por día', 'Sin límite diario'],
      ),

      h2('Incluido en todos los planes'),
      list(
        'Nuevo dato completo: ingresos, gastos, insumos, animales, siembras, cosechas, tareas y proyectos, sin límite.',
        'Actividad, con exportación de ingresos y gastos en CSV y PDF.',
        'Balances, indicadores ganaderos, proyectos e impuestos.',
        'Potreros en lista y rotación, tareas con orden de trabajo y envío por WhatsApp.',
        'Roles, edición compartida y chats del equipo cifrados.',
        'Seguridad: verificación en dos pasos, PIN y alertas de seguridad.',
      ),

      h2('Lo que suma Ruralit Pro'),
      list(
        '[Ruli](/docs/ruli/que-es-ruli), tu asistente, con un uso mensual incluido, en la app y por WhatsApp.',
        'El [mapa de potreros](/docs/potreros/el-mapa), con dibujo, capas e importación de KML, KMZ o GeoJSON.',
        '[Reportes](/docs/reportes/tipos-de-reporte), con el informe integral y los comparativos.',
        '[Cambios del equipo](/docs/equipo/cambios-del-equipo), con el historial completo y las reversiones.',
        'Resumen semanal, alertas de gastos y alertas de stock bajo por correo.',
        'Importaciones de Excel sin límite diario.',
      ),

      h2('Ruralit Equipos'),
      p('Pensado para operaciones que coordinan personas y establecimientos de distintos propietarios. Está **en desarrollo** y todavía no está disponible.'),
      note('Si colaboras en el campo de otra persona, trabajas con el plan de ese campo. Eso no cambia el plan de tus campos propios.'),
    ],
  },

  {
    slug: 'prueba-gratuita-de-pro',
    category: 'planes',
    title: 'La prueba gratuita de Pro y cómo pedir Pro',
    summary: 'Cada cuenta nueva empieza con una prueba de Ruralit Pro, sin tarjeta. Después, Pro se pide desde la app.',
    keywords: ['prueba gratuita', 'trial', 'solicitar pro', 'activar pro', 'sin tarjeta', 'plan y suscripción', 'planes y precios', 'volver a pro', 'conocer pro'],
    updated: UPDATED,
    related: ['planes/gratis-pro-y-equipos', 'planes/si-dejas-pro'],
    blocks: [
      h2('La prueba'),
      list(
        'Se activa sola **al crear tu cuenta**: no tienes que pedirla.',
        'No pide tarjeta y no hay cobros automáticos.',
        'Se otorga **una sola vez por persona**.',
        'Mientras dura, tienes todo lo de Pro, incluido Ruli.',
      ),
      p('En **Plan y suscripción** ves hasta cuándo dura tu prueba.'),

      h2('Pedir Ruralit Pro'),
      path('Ajustes', 'Mi cuenta', 'Plan y suscripción'),
      steps(
        'Entra a **Plan y suscripción** y compara los planes en **Planes y precios**.',
        'Solicita Pro y autoriza que usemos tu correo y tu teléfono para responder la solicitud.',
        'Revisa el estado de tu solicitud en la misma sección. Cuando la activamos, Pro queda habilitado en tu cuenta.',
      ),
      note('Solicitar Pro no inicia otra prueba gratuita. Si tu prueba terminó, Asistente muestra «Tu prueba de Pro terminó» con el botón **Volver a Pro**.'),
      tip('En **Plan y suscripción** también ves la vigencia de tu plan, el uso de tus cupos y el plan de cada establecimiento.'),
    ],
  },

  {
    slug: 'si-dejas-pro',
    category: 'planes',
    title: 'Si dejas Pro o superas un límite',
    summary: 'Volver a Gratis no borra nada: tus datos, campos, equipo y chats siguen ahí.',
    keywords: ['downgrade', 'bajar de plan', 'cancelar', 'vencimiento', 'fin de la prueba', 'límite', 'cupo', 'superé', 'bloqueado', 'ver planes'],
    updated: UPDATED,
    related: ['planes/gratis-pro-y-equipos', 'seguridad/tus-datos'],
    blocks: [
      h2('Al volver a Gratis'),
      list(
        'No se elimina ningún dato, establecimiento, historial, integrante ni chat.',
        'Todo lo existente sigue siendo **legible**.',
        'Se detienen las funciones de Pro: Ruli, el mapa de potreros, Reportes, Cambios del equipo y las alertas de Pro.',
        'Tus preferencias de notificaciones Pro quedan guardadas y vuelven a activarse si regresas a Pro.',
      ),
      p('Sigues registrando todo desde **Nuevo dato** y usando la lista de potreros con sus datos y sus animales.'),

      h2('Si llegas a un límite'),
      p('Cuando una acción supera lo que incluye tu plan (por ejemplo, invitar a una cuarta persona en Gratis), Ruralit te explica el límite y te ofrece **Ver planes**. Lo que ya tienes no se toca.'),
      note('Los límites de plan son independientes de los permisos: un rol nunca se degrada por una cuestión de plan.'),
    ],
  },
];
