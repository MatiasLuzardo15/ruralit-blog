import { h2, list, note, p, path, table, tip } from '../blocks.js';

const UPDATED = '2026-12-06';

export const ajustesArticles = [
  {
    slug: 'mapa-de-ajustes',
    category: 'ajustes',
    title: 'Qué hay en Ajustes',
    summary: 'Ajustes se divide en grupos: tu cuenta, el establecimiento activo y la lista de tus establecimientos.',
    keywords: ['ajustes', 'configuración', 'preferencias', 'mi cuenta', 'este establecimiento', 'mis establecimientos', 'menú', 'buscar en ajustes', 'engranaje'],
    updated: UPDATED,
    related: ['ajustes/perfil', 'ajustes/tus-establecimientos', 'ajustes/notificaciones'],
    blocks: [
      p('Ajustes ordena todo según **a quién afecta**: a ti, al campo que tienes abierto o a todos tus campos.'),
      table(
        ['Grupo', 'Secciones'],
        ['**Mi cuenta**', 'Datos del perfil · Notificaciones · Seguridad · Apariencia y preferencias · Plan y suscripción'],
        ['**Este establecimiento**', 'Datos del establecimiento · Categorías del rodeo · Monedas · Categorías de ingresos · Categorías de gastos · Impuestos · Período contable y archivo'],
        ['**Mis establecimientos**', 'Todos mis establecimientos'],
      ),
      note('Lo que cambias en «Este establecimiento» afecta a todo el equipo de ese campo. Lo que cambias en «Mi cuenta» es solo tuyo.'),
      p('Las personas del equipo y los chats no están en Ajustes: tienen su propia sección, [Equipo](/docs/equipo/invitar-a-tu-equipo). Los cambios del equipo están en [Actividad](/docs/equipo/cambios-del-equipo).'),
      tip('Si no sabes dónde está una opción, escríbela en **Buscar en Ajustes**, arriba de la lista.'),

      h2('Llegar a Ajustes'),
      list(
        '**En la computadora**: el engranaje de la cabecera, o el menú de tu cuenta.',
        '**En el celular**: **Más › Ajustes**.',
      ),
      tip('¿Encontraste un error o tienes una idea? En el menú de tu cuenta, **Ayuda y comentarios**, o en Ajustes del celular, **Sugerir mejoras o reportar un error**: nos llega directo.'),
    ],
  },

  {
    slug: 'perfil',
    category: 'ajustes',
    title: 'Tu perfil: nombre, foto y teléfono',
    summary: 'Cambia tu nombre visible, elige una foto, un ícono o tu inicial, y carga tu teléfono para WhatsApp.',
    keywords: ['perfil', 'nombre', 'foto', 'avatar', 'ícono', 'inicial', 'imagen', 'teléfono', 'celular', 'whatsapp', 'nombre del asistente'],
    updated: UPDATED,
    related: ['ajustes/mapa-de-ajustes', 'ruli/que-es-ruli'],
    blocks: [
      path('Ajustes', 'Mi cuenta', 'Datos del perfil'),
      list(
        '**Nombre**: así te ve tu equipo, en Actividad, en las tareas y en los chats.',
        '**Foto o avatar**: una foto tuya, un ícono o tu inicial, con el color que elijas.',
        '**Teléfono para WhatsApp**: para avisarte por WhatsApp y para que Ruli te reconozca cuando le escribes.',
        '**Tu asistente**: el nombre con el que quieres llamar a Ruli. Es solo tuyo.',
      ),
      p('Tu nombre y tu foto son los mismos en todos los establecimientos en los que participas. Los cambios se guardan al tocar **Guardar cambios**.'),
    ],
  },

  {
    slug: 'tus-establecimientos',
    category: 'ajustes',
    title: 'Tus establecimientos: datos, crear, cambiar y gestión para terceros',
    summary: 'Nombre, tipo de producción y superficie del campo, crear uno nuevo, cambiar entre ellos, eliminarlos o abandonarlos.',
    keywords: ['establecimiento', 'campo', 'nuevo establecimiento', 'crear campo', 'cambiar de campo', 'eliminar establecimiento', 'abandonar', 'tipo de producción', 'superficie', 'hectáreas', 'gestión para terceros', 'varios campos'],
    updated: UPDATED,
    related: ['primeros-pasos/moverte-por-ruralit', 'equipo/invitar-a-tu-equipo', 'planes/gratis-pro-y-equipos'],
    blocks: [
      h2('Los datos del campo'),
      path('Ajustes', 'Este establecimiento', 'Datos del establecimiento'),
      list(
        '**Nombre del establecimiento**: el nombre de tu campo o explotación.',
        '**Tipo de producción**: Ganadería, Lechería, Agricultura, Servicios, Ovina, Mixto o Personalizado. Sugiere categorías y, con ganado, ofrece el [rodeo](/docs/animales/arma-tu-rodeo).',
        '**Superficie (ha)**: opcional. Se usa para la [carga por hectárea](/docs/animales/ug-y-carga) y el resultado por hectárea.',
        '**Gestión para terceros**: si administras el campo por cuenta de otra persona o familia, márcalo y escribe el nombre del dueño.',
      ),

      h2('Todos tus establecimientos'),
      path('Ajustes', 'Mis establecimientos', 'Todos mis establecimientos'),
      p('Ahí ves cada campo con tu rol y puedes:'),
      list(
        '**Cambiar** al establecimiento que quieras.',
        '**Crear** uno nuevo: pasa por su propia configuración inicial.',
        '**Eliminar** un establecimiento propio.',
        '**Abandonar** un establecimiento que te compartieron.',
      ),
      note('Cuántos establecimientos propios y compartidos puedes tener depende de tu plan. Un campo que te compartieron no consume tu cupo de establecimientos propios.'),

      h2('El plan de cada campo'),
      p('En **Plan y suscripción** ves qué plan tiene el campo activo y quién administra su facturación. Si colaboras en el campo de otra persona, trabajas con el plan de ese campo.'),
    ],
  },

  {
    slug: 'monedas-y-cotizaciones',
    category: 'ajustes',
    title: 'Monedas y cotizaciones',
    summary: 'Elige hasta dos monedas activas por establecimiento y usa la cotización del día al registrar.',
    keywords: ['monedas', 'divisas', 'usd', 'uyu', 'ars', 'brl', 'cotización', 'tipo de cambio', 'moneda principal'],
    updated: UPDATED,
    related: ['registrar/otra-moneda', 'balances/varias-monedas'],
    blocks: [
      path('Ajustes', 'Este establecimiento', 'Monedas'),
      h2('Elegir las monedas'),
      p('Elige **hasta 2 monedas** para registrar, por ejemplo pesos uruguayos y dólares. La primera es la **moneda principal** del campo. Son las que vas a poder elegir al registrar y las que Balances muestra por separado.'),
      h2('Cotizaciones'),
      p('Al registrar en una moneda que no es la principal, Ruralit sugiere la cotización del día. Siempre puedes escribir la cotización real de tu operación, y si la consulta no responde, la escribes a mano.'),
      tip('Cambiar las monedas activas no borra registros: lo que cargaste en una moneda que desactivaste se conserva.'),
    ],
  },

  {
    slug: 'apariencia-y-preferencias',
    category: 'ajustes',
    title: 'Apariencia y preferencias',
    summary: 'Tema claro, oscuro o automático, según tu dispositivo.',
    keywords: ['tema', 'modo oscuro', 'modo claro', 'automático', 'apariencia', 'colores'],
    updated: UPDATED,
    related: ['ajustes/mapa-de-ajustes', 'primeros-pasos/moverte-por-ruralit'],
    blocks: [
      path('Ajustes', 'Mi cuenta', 'Apariencia y preferencias'),
      table(
        ['Tema', 'Qué hace'],
        ['**Claro**', 'Fondo claro siempre.'],
        ['**Oscuro**', 'Fondo oscuro siempre, cómodo de noche.'],
        ['**Automático**', 'Sigue la configuración de tu dispositivo.'],
      ),
      p('En la computadora también cambias el tema desde el menú de tu cuenta. Estas preferencias son tuyas: no cambian al pasar de un establecimiento a otro ni afectan lo que ve el resto del equipo.'),
    ],
  },

  {
    slug: 'notificaciones',
    category: 'ajustes',
    title: 'Notificaciones por correo',
    summary: 'Resumen semanal, recordatorio de carga, seguimiento de proyectos, alertas de gastos, de stock bajo y de seguridad.',
    keywords: ['notificaciones', 'email', 'correo', 'resumen semanal', 'recordatorio', 'alertas de gastos', 'stock bajo', 'alertas de seguridad', 'avisos', 'desactivar', 'campana'],
    updated: UPDATED,
    related: ['insumos/stock-minimo-y-alertas', 'seguridad/verificacion-en-dos-pasos', 'planes/gratis-pro-y-equipos'],
    blocks: [
      path('Ajustes', 'Mi cuenta', 'Notificaciones'),
      table(
        ['Notificación', 'Qué hace', 'Plan'],
        ['**Resumen semanal**', 'Cada domingo, si hubo registros en la semana.', 'Pro'],
        ['**Recordatorio de carga**', 'Un aviso si pasan 4 días sin registros nuevos en tus establecimientos.', 'Todos'],
        ['**Seguimiento de proyectos**', 'Un solo resumen cuando tus proyectos activos necesitan revisión.', 'Todos'],
        ['**Alertas de gastos**', 'Te avisa cuando un gasto se sale de lo habitual en ese establecimiento.', 'Pro'],
        ['**Alertas de stock bajo**', 'Cuando un insumo baja de su stock mínimo. Si son varios, llega un solo correo.', 'Pro'],
        ['**Alertas de seguridad**', 'Avisos por dispositivos o redes nuevas.', 'Todos'],
      ),
      p('Cada notificación se activa o desactiva por separado. La configuración es tuya y vale para todos tus establecimientos.'),
      note('Los cambios de contraseña se avisan siempre, aunque desactives el resto: protegen tu cuenta.'),
      tip('La campana de la cabecera reúne los avisos dentro de la app, de todos tus establecimientos.'),
    ],
  },
];
