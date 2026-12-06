import { h2, list, note, p, steps, table, tip } from '../blocks.js';

const UPDATED = '2026-12-06';

export const tareasArticles = [
  {
    slug: 'crear-una-tarea',
    category: 'tareas',
    title: 'Crear una tarea',
    summary: 'Planifica un trabajo del campo con su categoría, responsables, fecha límite, potreros e insumos previstos.',
    keywords: ['tarea', 'nueva tarea', 'trabajo', 'pendiente', 'responsable', 'asignar', 'fecha límite', 'vencimiento', 'recordar', 'sanidad', 'mantenimiento', 'potreros', 'insumos previstos'],
    updated: UPDATED,
    related: ['tareas/organizar-tus-tareas', 'tareas/orden-de-trabajo', 'equipo/invitar-a-tu-equipo'],
    blocks: [
      p('**Tareas** reúne lo que hay que hacer en el campo y quién lo hace: vacunar un lote, arreglar un alambrado, sembrar una chacra. Cada tarea tiene un código, como T-2026-0012, para encontrarla rápido.'),
      list(
        '**En la computadora**: Tareas está en la barra lateral, dentro de «Gestión».',
        '**En el celular**: en la barra de abajo.',
      ),

      h2('Crear una tarea'),
      steps(
        'Toca **Nueva tarea** en Tareas, o ve a **Nuevo dato › Tareas** y elige la categoría.',
        'Escribe qué hay que hacer, por ejemplo «Vacunar terneros contra aftosa».',
        'Elige la **categoría**: Agricultura, Ganadería, Sanidad, Mantenimiento, Estructura u Otros. También puedes escribir una propia.',
        'Opcional: la **fecha límite**, los **responsables**, una descripción, los potreros, los insumos y animales y notas.',
        'Toca **Crear tarea**.',
      ),

      h2('Los datos de una tarea'),
      table(
        ['Dato', 'Para qué sirve'],
        ['**Fecha límite**', 'Opcional. Sin ella, la tarea queda en «Sin fecha».'],
        ['**Responsables**', 'Las personas del equipo que la hacen. Con fecha límite, cada una tiene su **Recordar**: Sin aviso, El mismo día, o 1, 2, 3 o 7 días antes.'],
        ['**Potreros**', 'Dónde se hace el trabajo.'],
        ['**Insumos y animales**', 'Lo que se va a usar, con su cantidad. Es una previsión: **no mueve el stock**.'],
        ['**Descripción y notas**', 'Qué hay que hacer y cómo, o cualquier detalle.'],
      ),
      note('Para crear tareas necesitas permiso de edición en el establecimiento. Los responsables tienen que ser integrantes del equipo: ver [Invitar a tu equipo](/docs/equipo/invitar-a-tu-equipo).'),

      h2('Hacer la tarea'),
      p('Cada tarea pasa por tres estados: **Pendiente**, **En curso** y **Completada**. Desde el detalle tocas **Empezar** y después **Marcar como hecha**, con una nota opcional, por ejemplo «se usaron 2 frascos». Si hace falta, **Volver a pendiente**.'),
      tip('Cuando se usen de verdad los insumos o se muevan los animales, regístralo desde **Nuevo dato** para que el stock quede al día.'),
    ],
  },

  {
    slug: 'organizar-tus-tareas',
    category: 'tareas',
    title: 'Lista, tablero y calendario',
    summary: 'Tres formas de ver las tareas, con filtros por categoría, responsable y estado, y su impresión en PDF.',
    keywords: ['lista', 'tablero', 'calendario', 'vencidas', 'hoy', 'esta semana', 'sin fecha', 'completadas', 'mis tareas', 'asignadas por mí', 'filtros', 'imprimir', 'pdf'],
    updated: UPDATED,
    related: ['tareas/crear-una-tarea', 'tareas/orden-de-trabajo'],
    blocks: [
      p('Tareas tiene tres vistas. Cambias entre ellas con las pestañas de arriba.'),

      h2('Las vistas'),
      table(
        ['Vista', 'Cómo se ve'],
        ['**Lista**', 'Las tareas agrupadas por vencimiento: Vencidas, Hoy, Esta semana, Más adelante, Sin fecha y Completadas. En la computadora es una tabla en la que puedes cambiar la categoría, los responsables, los potreros, la fecha o el estado sin abrir la tarea.'],
        ['**Tablero**', 'Columnas por estado (Pendiente, En curso y Completada). Con **Agrupar por** también puedes agrupar por categoría, responsable o vencimiento. Mueve una tarjeta a otra columna para cambiarla.'],
        ['**Calendario**', 'Por mes, semana o día. Toca un día para crear una tarea con esa fecha.'],
      ),

      h2('Qué tareas ver'),
      p('El selector **Ver** elige entre **Mis tareas** (las que te asignaron), **Asignadas por mí** y **Todas**. Además, **Filtros** acota por fecha, categoría, responsable y estado, y la búsqueda encuentra una tarea por su texto o su código.'),

      h2('Imprimir'),
      p('Cada vista se imprime en PDF tal como la estás viendo: la lista, el tablero o el calendario del mes, la semana o el día.'),

      h2('Editar o borrar'),
      p('El menú de cada tarea tiene **Ver detalle**, **Editar** y **Borrar**. Para editar y borrar necesitas permiso de edición.'),
    ],
  },

  {
    slug: 'orden-de-trabajo',
    category: 'tareas',
    title: 'Orden de trabajo y envío por WhatsApp',
    summary: 'Cada tarea genera una orden de trabajo que puedes descargar en PDF o mandar por WhatsApp a quien la hace.',
    keywords: ['orden de trabajo', 'whatsapp', 'enviar tarea', 'compartir', 'pdf', 'descargar', 'avisar', 'peón', 'capataz'],
    updated: UPDATED,
    related: ['tareas/crear-una-tarea', 'tareas/organizar-tus-tareas'],
    blocks: [
      p('Al crear una tarea aparece **Tarea creada** con su **orden de trabajo**: el campo, qué hay que hacer, la fecha límite, los responsables, los potreros y los insumos y animales previstos.'),

      h2('Qué puedes hacer'),
      table(
        ['Botón', 'Qué hace'],
        ['**Enviar por WhatsApp**', 'Abre tu WhatsApp con el mensaje listo para que elijas el chat y lo mandes.'],
        ['**Descargar**', 'Guarda la orden de trabajo en PDF para imprimirla o compartirla.'],
        ['**Asignar responsables**', 'Si la creaste sin responsables, los eliges ahí mismo.'],
      ),
      p('También puedes enviar una tarea por WhatsApp más tarde, desde su detalle.'),
      note('El mensaje sale desde **tu** WhatsApp, como cualquier mensaje que mandas: Ruralit no lo envía por su cuenta.'),
    ],
  },
];
