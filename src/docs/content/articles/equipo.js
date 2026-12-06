import { flow, h2, list, node, note, p, path, steps, table, tip, warn } from '../blocks.js';

const UPDATED = '2026-12-06';

export const equipoArticles = [
  {
    slug: 'invitar-a-tu-equipo',
    category: 'equipo',
    title: 'Invitar a tu equipo',
    summary: 'Suma a tu familia, socios, encargado o contador con un link o por correo, y elige su rol desde el principio.',
    keywords: ['invitar', 'invitar persona', 'compartir', 'establecimiento compartido', 'colaborador', 'socio', 'contador', 'familia', 'link', 'whatsapp', 'invitación', 'correo', 'equipo'],
    updated: UPDATED,
    related: ['equipo/roles-y-permisos', 'equipo/cambios-del-equipo', 'planes/gratis-pro-y-equipos'],
    blocks: [
      p('Un establecimiento compartido es el mismo campo visto por varias personas, cada una con su propia cuenta. Lo que registra una lo ven las demás al instante, sin mandar capturas ni planillas.'),
      flow(
        'De la invitación al trabajo compartido.',
        node('person', 'Invitas', 'Con un link o por correo, eligiendo el rol'),
        node('mail', 'La persona acepta', 'Crea su cuenta si no la tiene'),
        node('team', 'Trabajan juntos', 'Los cambios se ven al instante'),
      ),

      h2('Dónde está Equipo'),
      list(
        '**En la computadora**: **Equipo** en la barra lateral, dentro de «Otros».',
        '**En el celular**: **Más › Equipo**.',
      ),
      p('La página **Equipo** muestra cada integrante con su rol. Arriba a la derecha están **Chats** e **Invitar persona**. Invitan el dueño y los Encargados.'),

      h2('Invitar con un link'),
      steps(
        'Toca **Invitar persona** y elige **Con un link**.',
        'Elige el **permiso** de quien entre con el link: Encargado, Colaborador o Solo ver.',
        'Toca **Crear link** y después **Copiar link**.',
        'Mándalo por WhatsApp o por donde prefieras.',
      ),
      warn('Cualquiera que tenga el link puede usarlo para unirse con ese rol. Compártelo solo con la persona indicada.'),

      h2('Invitar por correo'),
      steps(
        'Toca **Invitar persona** y elige **Por correo**.',
        'Escribe el correo de la persona y elige su permiso.',
        'Toca **Enviar invitación**. Le llega un correo con el enlace para aceptar.',
      ),

      h2('Qué pasa cuando aceptan'),
      p('La persona crea su cuenta (si no tiene una), acepta la invitación y el establecimiento aparece en su lista. Desde ese momento puede trabajar según su rol.'),

      h2('Invitaciones pendientes'),
      p('Los links y correos que todavía no se aceptaron aparecen en **Invitaciones pendientes**. Con **Cancelar invitación**, el link o el correo dejan de servir para entrar.'),
      note('Las invitaciones pendientes cuentan para el límite de personas del plan. Ver [Gratis, Pro y Equipos](/docs/planes/gratis-pro-y-equipos).'),
    ],
  },

  {
    slug: 'roles-y-permisos',
    category: 'equipo',
    title: 'Roles y permisos',
    summary: 'Dueño, Encargado, Colaborador y Solo ver: qué puede hacer cada uno, y los permisos aparte para ver o revertir los cambios del equipo.',
    keywords: ['rol', 'roles', 'permisos', 'dueño', 'encargado', 'admin', 'colaborador', 'editor', 'solo ver', 'lector', 'cambiar permiso', 'quitar acceso', 'abandonar', 'salir'],
    updated: UPDATED,
    related: ['equipo/invitar-a-tu-equipo', 'equipo/cambios-del-equipo'],
    blocks: [
      p('Cada persona del equipo tiene un rol. El rol decide qué puede ver y qué puede cambiar dentro de ese establecimiento.'),

      h2('Los roles'),
      table(
        ['Rol', 'Qué puede hacer'],
        ['**Dueño**', 'Quien creó el establecimiento. Control total, incluido decidir quién ve y revierte los cambios del equipo.'],
        ['**Encargado**', 'Administra accesos, configuración y equipo: invita personas, cambia permisos y configura el establecimiento.'],
        ['**Colaborador**', 'Carga y modifica los datos del día a día: ingresos y gastos, insumos, animales, potreros, tareas y proyectos. No invita ni cambia la configuración del equipo.'],
        ['**Solo ver**', 'Consulta todo, pero no puede registrar ni modificar nada. Nuevo dato aparece desactivado. Ideal para el contador.'],
      ),

      h2('Reglas que conviene saber'),
      list(
        'Solo el **dueño** puede asignar el rol **Encargado**.',
        'Un Encargado nunca modifica ni quita al dueño.',
        'Los correos y las invitaciones solo los ve quien administra el equipo.',
        'Los permisos se aplican también en el servidor: no es solo que el botón no aparezca.',
      ),

      h2('Cambiar el permiso o quitar a alguien'),
      path('Equipo', 'menú de la persona', 'Cambiar permiso o Quitar acceso'),
      p('Sus registros anteriores se mantienen.'),

      h2('Ver y revertir los cambios del equipo'),
      p('Ver quién cambió qué es un permiso **aparte del rol**, que da el dueño a cada persona:'),
      list(
        '**Sin acceso**: no ve los cambios del equipo.',
        '**Puede ver el historial**: ve la pestaña [Cambios del equipo](/docs/equipo/cambios-del-equipo).',
        '**Puede ver y revertir**: además, deshace cambios.',
      ),
      note('Un Encargado sin este permiso no ve los cambios del equipo, aunque administre el resto del establecimiento.'),

      h2('Salir de un establecimiento'),
      p('Si te compartieron un campo y ya no trabajas en él, puedes abandonarlo desde **Ajustes › Mis establecimientos › Todos mis establecimientos**. Tus datos propios no se ven afectados.'),
    ],
  },

  {
    slug: 'cambios-del-equipo',
    category: 'equipo',
    title: 'Cambios del equipo y reversiones',
    summary: 'Quién creó, editó o borró cada dato y cuándo, con el antes y el después, y la opción de revertir un cambio.',
    keywords: ['cambios del equipo', 'historial', 'actividad del equipo', 'auditoría', 'quién cargó', 'quién cambió', 'revertir', 'deshacer', 'trazabilidad', 'eliminados'],
    updated: UPDATED,
    related: ['equipo/roles-y-permisos', 'actividad/el-historial', 'planes/gratis-pro-y-equipos'],
    blocks: [
      p('Cuando varias personas comparten un campo, la pregunta «¿quién cargó esto?» aparece seguido. **Cambios del equipo** responde: cada alta, edición o borrado queda con quién lo hizo y cuándo.'),

      h2('Dónde está'),
      p('En **Actividad**, la pestaña **Cambios del equipo**, junto a Todos y Mis registros. Solo la ven el dueño y las personas que él autorice.'),
      p('También puedes ver los cambios de un registro puntual: abre su hoja de información en Actividad y, al pie, toca **Cambios**.'),

      h2('Cómo se lee'),
      list(
        'Cada fila dice **quién**, **cuándo** y **qué cambió**.',
        'Filtra por **integrante** y por **tipo de cambio**: Gastos, Ingresos, Stock, Notas o Eliminados.',
        'Abre el **detalle** para ver el antes y el después.',
      ),

      h2('Revertir un cambio'),
      steps(
        'Abre el detalle del cambio.',
        'Toca **Revertir cambio** y confirma.',
        'El registro vuelve a su estado anterior. Si el cambio era una creación, revertirla elimina ese registro.',
      ),
      p('La reversión también queda en el historial: nada se pierde, solo se corrige. Para revertir necesitas el permiso **Puede ver y revertir**.'),

      h2('Qué está incluido en cada plan'),
      list(
        '**Todos los planes**: quién cargó cada registro y cuándo, en su hoja de información.',
        '**Ruralit Pro**: la pestaña Cambios del equipo, con el historial completo y las reversiones.',
      ),
      tip('¿Quieres preguntar por un cambio? Escríbele a quien lo hizo en los [chats del equipo](/docs/equipo/chats-del-equipo) y cita el registro.'),
    ],
  },

  {
    slug: 'chats-del-equipo',
    category: 'equipo',
    title: 'Chats del equipo',
    summary: 'Mensajes uno a uno o en grupo dentro del establecimiento, con registros citados y cifrado de extremo a extremo.',
    keywords: ['chat', 'chats', 'mensajes', 'conversación', 'grupo', 'citar registro', 'clip', 'no leídos', 'cifrado', 'e2ee'],
    updated: UPDATED,
    related: ['equipo/cambios-del-equipo', 'seguridad/tus-datos'],
    blocks: [
      p('Los chats del equipo son la mensajería interna del establecimiento. La diferencia con WhatsApp es que cada conversación puede arrancar **con el dato a la vista**: citas el gasto, la venta o el insumo del que quieres hablar.'),

      h2('Dónde están'),
      p('En **Equipo**, el botón **Chats**. En la computadora se abren en un panel al costado; en el teléfono, a pantalla completa. El ícono de chat en la fila de un integrante abre la conversación con esa persona.'),

      h2('Empezar una conversación'),
      list(
        '**Uno a uno**: toca **Nuevo chat** y elige a la persona.',
        '**En grupo**: elige varios integrantes y toca **Crear grupo**.',
      ),

      h2('Citar un registro'),
      steps(
        'En la conversación, toca el **clip**.',
        'Busca el registro por tipo, nombre o detalle.',
        'Escribe tu mensaje y envía. El registro va citado en ese mensaje.',
      ),
      note('Citar un registro no da permisos extra: quien no puede ver ese dato en el establecimiento tampoco lo puede abrir desde el chat.'),

      h2('Privacidad'),
      p('Los mensajes están **cifrados de extremo a extremo**: se cifran en tu dispositivo y solo los pueden leer los integrantes de la conversación. Ruli no lee el chat del equipo.'),
      tip('Los chats están incluidos en todos los planes, también en Gratis.'),
    ],
  },
];
