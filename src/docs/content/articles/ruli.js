import { h2, list, note, p, tip, warn } from '../blocks.js';

const UPDATED = '2026-12-06';

export const ruliArticles = [
  {
    slug: 'que-es-ruli',
    category: 'ruli',
    title: 'Qué es Ruli',
    summary: 'El asistente conversacional de Ruralit Pro: responde sobre tu campo y te propone registros que tú confirmas, en la app y por WhatsApp.',
    keywords: ['ruli', 'asistente', 'pro', 'whatsapp', 'chat', 'asistente', 'audio', 'inteligencia artificial', 'confirmar', 'cupo', 'privacidad', 'nombre del asistente'],
    updated: UPDATED,
    related: ['planes/gratis-pro-y-equipos', 'planes/prueba-gratuita-de-pro', 'registrar/nuevo-dato'],
    blocks: [
      p('**Ruli** es el asistente conversacional de Ruralit. Vive en **Asistente**: le escribes o le envías un audio, y responde con los datos del establecimiento que tienes activo. Cuando le pides registrar algo, te muestra una propuesta y solo la guarda si la confirmas.'),
      p('Ruli es parte de **Ruralit Pro**. También puedes hablarle **por WhatsApp**: le escribes o le mandas un audio desde tu número, una vez verificado en tu perfil.'),
      p('En la computadora, Ruli ocupa la pantalla completa o se abre **al costado**, para seguir conversando mientras recorres otra sección.'),

      h2('Qué puede hacer'),
      list(
        '**Responder sobre tus números**: movimientos con el filtro que pidas, el resultado de un período por moneda, la comparación entre dos períodos, la cotización actual disponible, los impuestos estimados y si una fecha está en un período cerrado.',
        '**Responder sobre insumos, animales y proyectos**: qué insumos están en el mínimo o cerca, el rodeo, los indicadores ganaderos y el resumen de un proyecto.',
        '**Proponerte operaciones**: registrar un ingreso o un gasto, editar o eliminar un movimiento después de buscarlo, crear una categoría y, en insumos, animales y proyectos, cambios de stock, recuentos, eventos del rodeo, proyectos y notas.',
        '**Ayudarte a usar Ruralit**: explica cómo hacer algo y te ofrece abrir la sección que necesitas.',
        '**Entender audios**: transcribe lo que dijiste y te muestra el texto. Si quedó mal, **Corregir** lo pasa al cuadro de texto para editarlo y enviarlo otra vez.',
        '**Llamarse como quieras**: puedes cambiarle el nombre desde Ajustes. El cambio es solo para ti.',
      ),
      tip('Las funciones dependen de tu rol. Pregúntale «¿Qué puedes hacer?» y te dice lo que tiene habilitado.'),

      h2('Cómo se confirma'),
      list(
        'Cada operación llega como una propuesta, con los botones **Confirmar** y **Editar**. Revisa monto, moneda, fecha y categoría antes de confirmar.',
        'En altas y cambios también puedes confirmar respondiendo «sí» por escrito a una propuesta única.',
        'Las eliminaciones y otras acciones de alto impacto, como finalizar un proyecto, solo se confirman tocando el botón.',
        'Un audio **nunca** confirma una operación.',
        'Si una operación aparece sin verificar, revisa el historial antes de repetirla: una propuesta nueva puede duplicarla.',
      ),

      h2('Lo que no hace'),
      list(
        'No trabaja con otro campo ni se salta los permisos de tu rol: con **Solo ver**, no recibes propuestas de escritura.',
        'No da asesoría contable, legal, tributaria, veterinaria ni de inversión. Puede explicar los cálculos de Ruralit, sin reemplazar a un profesional.',
        'No genera PDF, no crea tareas, no cierra ni reabre ejercicios y no envía invitaciones desde el chat: te lleva a la sección donde se hace.',
        'No inventa cifras. Puede equivocarse, así que revisa cada propuesta.',
      ),

      h2('Cupo de uso'),
      p('El uso de Ruli tiene un **cupo mensual** por cuenta y puede haber un tope por integrante del establecimiento. Si se agota o no se puede verificar, Ruli te avisa y sigues registrando desde cada sección.'),

      h2('Privacidad'),
      list(
        'Al proveedor de inteligencia artificial le llegan tus mensajes, la transcripción de tus audios y un resumen mínimo de los datos necesarios para responder. Cuando buscas un movimiento concreto, también algunas filas, sin sus notas.',
        'Nunca le llega el texto de las notas de tus registros, sus identificadores internos ni el chat del equipo.',
        'El audio no se guarda: queda solo el texto transcrito.',
        'Cada usuario ve sus propias conversaciones. Se eliminan a los 30 días sin actividad y puedes borrarlas antes.',
      ),
      p('El detalle está en la [Política de Privacidad](/privacidad/).'),

      h2('Cómo acceder'),
      p('En la app lo encuentras en **Asistente**: arriba de la barra lateral en la computadora y en la barra de abajo en el celular. Para usarlo por WhatsApp, carga y verifica tu **Teléfono para WhatsApp** en **Ajustes › Datos del perfil**.'),
      p('Con el plan Gratis, Asistente muestra «Ruli está disponible con Pro» y el botón **Conocer Pro**. Puedes seguir registrando todo desde **Nuevo dato**. Si eres integrante de un campo en Gratis, solo su dueño puede cambiar el plan. Ver [La prueba gratuita de Pro](/docs/planes/prueba-gratuita-de-pro).'),
      warn('No incluyas en tus mensajes datos que Ruli no necesita, como contraseñas o números de tarjeta: lo que escribes o dices se envía tal cual.'),
    ],
  },
];
