import { h2, list, note, p, path, table, tip } from '../blocks.js';

const UPDATED = '2026-10-05';

export const ajustesArticles = [
  {
    slug: 'mapa-de-ajustes',
    category: 'ajustes',
    title: 'Qué hay en Ajustes',
    summary: 'Ajustes se divide en grupos: tu cuenta, el establecimiento activo, la lista de tus establecimientos y la ayuda.',
    keywords: ['ajustes', 'configuración', 'preferencias', 'mi cuenta', 'este establecimiento', 'mis establecimientos', 'menú', 'buscar en ajustes'],
    updated: '2026-11-14',
    related: ['ajustes/perfil', 'ajustes/tus-establecimientos', 'ajustes/apariencia-y-preferencias'],
    blocks: [
      p('Ajustes ordena todo según **a quién afecta**: a ti, al campo que tienes abierto o a todos tus campos.'),
      table(
        ['Grupo', 'Secciones'],
        ['**Mi cuenta**', 'Datos del perfil · Notificaciones · Seguridad · Apariencia y preferencias · Plan y suscripción'],
        ['**Este establecimiento**', 'Datos del establecimiento · Rubros y producción · Equipo · Monedas · Categorías de ingresos · Categorías de gastos · Impuestos · Período contable y archivo'],
        ['**Mis establecimientos**', 'Todos mis establecimientos'],
        ['**Ayuda y recursos**', 'Manual de uso · Términos de uso · Política de privacidad · Sugerir mejoras o reportar un error'],
      ),
      note('Lo que cambias en «Este establecimiento» afecta a todo el equipo de ese campo. Lo que cambias en «Mi cuenta» es solo tuyo.'),
      tip('Si no sabes dónde está una opción, escríbela en **Buscar en Ajustes**, arriba de la lista.'),

      h2('Llegar a Ajustes'),
      list(
        '**En la computadora**: el menú de tu cuenta, al pie de la barra lateral.',
        '**En el celular**: **Más › Ajustes** en la barra inferior.',
      ),
      tip('¿Encontraste un error o tienes una idea? En Ajustes está **Sugerir mejoras o reportar un error**: nos llega directo.'),
    ],
  },

  {
    slug: 'perfil',
    category: 'ajustes',
    title: 'Tu perfil: nombre, foto y avatar',
    summary: 'Cambia tu nombre visible y elige una foto o un emoji para que tu equipo te reconozca.',
    keywords: ['perfil', 'nombre', 'nombre de usuario', 'foto', 'avatar', 'emoji', 'imagen'],
    updated: UPDATED,
    related: ['ajustes/mapa-de-ajustes', 'equipo/actividad-del-equipo'],
    blocks: [
      path('Ajustes', 'Mi cuenta', 'Datos del Perfil'),
      list(
        '**Nombre de Usuario**: tu nombre visible en la plataforma, en la actividad del equipo y en los chats.',
        '**Foto y avatar**: sube una foto o elige el emoji que te representa.',
      ),
      p('Tu nombre y tu avatar son los mismos en todos los establecimientos en los que participas.'),
    ],
  },

  {
    slug: 'tus-establecimientos',
    category: 'ajustes',
    title: 'Tus establecimientos: datos, crear, cambiar y gestión para terceros',
    summary: 'Nombre y tipo de producción del campo, crear uno nuevo, cambiar entre ellos, eliminarlos o abandonarlos.',
    keywords: ['establecimiento', 'campo', 'nuevo establecimiento', 'crear campo', 'cambiar de campo', 'eliminar establecimiento', 'abandonar', 'tipo de producción', 'gestión para terceros', 'varios campos'],
    updated: UPDATED,
    related: ['primeros-pasos/moverte-por-ruralit', 'equipo/invitar-a-tu-equipo', 'planes/gratis-pro-y-equipos'],
    blocks: [
      h2('Los datos del campo'),
      path('Ajustes', 'Este establecimiento', 'Datos del establecimiento'),
      list(
        '**Nombre del Establecimiento**: el nombre comercial de tu campo o explotación.',
        '**Tipo de Producción**: Ganadería, Lechería, Agricultura, Servicios, Ovina, Mixto o Personalizado. Define el rubro principal para sugerir categorías y, en Ganadería, Lechería, Ovina o Mixto, ofrece el [rodeo](/docs/ganaderia/arma-tu-rodeo).',
        '**Superficie (ha)**: opcional. Los [indicadores ganaderos](/docs/ganaderia/indicadores-ganaderos) la usan para el resultado por hectárea. Solo un administrador la cambia.',
        '**Gestión para Terceros**: asigna este establecimiento a otra persona o familia, si lo administras por cuenta de alguien.',
      ),

      h2('Todos tus establecimientos'),
      path('Ajustes', 'Mis establecimientos', 'Todos mis establecimientos'),
      p('Ahí ves cada campo con tu rol y su plan, y puedes:'),
      list(
        '**Cambiar** al establecimiento que quieras.',
        '**Crear** uno nuevo: pasa por su propia configuración inicial.',
        '**Eliminar** un establecimiento propio.',
        '**Abandonar** un establecimiento que te compartieron.',
      ),
      note('Cuántos establecimientos propios y compartidos puedes tener depende de tu plan. Un campo que te compartieron no consume tu cupo de establecimientos propios.'),

      h2('Cobertura del establecimiento'),
      p('En **Plan y suscripción** está **Cobertura del establecimiento**: qué plan tiene el campo activo y quién administra su facturación. Si colaboras en el campo de otra persona, trabajas con el plan de ese campo.'),
    ],
  },

  {
    slug: 'monedas-y-cotizaciones',
    category: 'ajustes',
    title: 'Monedas y cotizaciones',
    summary: 'Elige hasta dos monedas activas por establecimiento y consulta las cotizaciones actualizadas.',
    keywords: ['monedas', 'divisas', 'configurar divisas', 'usd', 'uyu', 'ars', 'brl', 'cotización', 'tipo de cambio', 'tiempo real'],
    updated: UPDATED,
    related: ['registrar/otra-moneda', 'balances/varias-monedas'],
    blocks: [
      path('Ajustes', 'Este establecimiento', 'Monedas'),
      h2('Configurar divisas'),
      p('Selecciona **hasta 2 monedas** para gestionar tu negocio, por ejemplo pesos uruguayos y dólares. Son las que vas a poder elegir al registrar y las que aparecen como pestañas en Movimientos y Balances.'),
      h2('Cotizaciones en tiempo real'),
      p('Ruralit muestra las tasas de cambio actualizadas automáticamente desde el mercado. Se usan como sugerencia al registrar en otra moneda; siempre puedes escribir la cotización real de tu operación.'),
      tip('Cambiar las monedas activas no borra registros: los movimientos en una moneda que desactivaste se conservan.'),
    ],
  },

  {
    slug: 'apariencia-y-preferencias',
    category: 'ajustes',
    title: 'Apariencia y preferencias',
    summary: 'Tema claro u oscuro, paisaje visual, color de acento y la forma de ver tus movimientos.',
    keywords: ['tema', 'modo oscuro', 'modo claro', 'automático', 'paisaje', 'horizonte', 'linderos', 'color de acento', 'bosque', 'océano', 'pizarra', 'carbón', 'vista lista', 'vista por filtros'],
    updated: UPDATED,
    related: ['movimientos/el-historial', 'ajustes/mapa-de-ajustes'],
    blocks: [
      path('Ajustes', 'Mi cuenta', 'Apariencia y preferencias'),
      table(
        ['Opción', 'Qué cambia'],
        ['**Tema Visual**', 'Claro, oscuro o automático (según tu sistema operativo).'],
        ['**Paisaje visual**', 'Horizonte, limpio y sereno, o Linderos, inspirado en parcelas reales.'],
        ['**Color de Acento**', 'El color principal de la interfaz: Bosque, Océano, Pizarra o Carbón.'],
        ['**Vista de movimientos**', 'Vista lista o vista por filtros. Ver [El historial de movimientos](/docs/movimientos/el-historial).'],
      ),
      p('Estas preferencias son tuyas: no cambian lo que ve el resto del equipo.'),
    ],
  },

  {
    slug: 'notificaciones',
    category: 'ajustes',
    title: 'Notificaciones por correo',
    summary: 'Resumen semanal, recordatorio de carga, seguimiento de proyectos, alertas de gastos, de stock bajo y de seguridad.',
    keywords: ['notificaciones', 'email', 'correo', 'resumen semanal', 'recordatorio', 'alertas de gastos', 'stock bajo', 'alertas de seguridad', 'avisos', 'desactivar'],
    updated: UPDATED,
    related: ['stock/stock-minimo-y-alertas', 'seguridad/verificacion-en-dos-pasos', 'planes/gratis-pro-y-equipos'],
    blocks: [
      path('Ajustes', 'Mi cuenta', 'Notificaciones'),
      table(
        ['Notificación', 'Qué hace', 'Plan'],
        ['**Resumen semanal**', 'Un balance consolidado los domingos, solo si hubo movimientos.', 'Pro'],
        ['**Recordatorio de carga**', 'Un aviso si pasan 4 días sin actividad nueva en tus establecimientos.', 'Todos'],
        ['**Seguimiento de inversiones**', 'Un único resumen cuando tus proyectos activos necesitan revisión.', 'Todos'],
        ['**Alertas de gastos**', 'Aprende del historial de cada establecimiento y te avisa cuando un gasto se sale de lo habitual.', 'Pro'],
        ['**Alertas de stock bajo**', 'Un correo cuando un recurso cruza su stock mínimo; si son varios, llegan agrupados.', 'Pro'],
        ['**Alertas de seguridad**', 'Avisos por dispositivos o redes nuevas. Los cambios de contraseña siempre se informan.', 'Todos'],
      ),
      p('Cada notificación se activa o desactiva por separado.'),
      note('Las alertas de seguridad sobre cambios de contraseña se envían siempre, aunque desactives el resto: protegen tu cuenta.'),
    ],
  },
];
