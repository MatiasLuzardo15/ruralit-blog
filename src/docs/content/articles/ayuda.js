import { h2, list, note, p, path, steps, tip, warn } from '../blocks.js';

const UPDATED = '2026-12-06';

export const ayudaArticles = [
  {
    slug: 'no-puedo-entrar',
    category: 'ayuda',
    title: 'No puedo entrar a mi cuenta',
    summary: 'Correo sin verificar, contraseña olvidada, demasiados intentos o código de verificación en dos pasos.',
    keywords: ['no puedo entrar', 'login', 'contraseña incorrecta', 'correo no verificado', 'demasiados intentos', 'cuenta bloqueada', 'código 2fa', 'acceso'],
    updated: UPDATED,
    related: ['primeros-pasos/crear-tu-cuenta', 'seguridad/verificacion-en-dos-pasos'],
    blocks: [
      h2('«Correo o contraseña incorrectos»'),
      list(
        'Revisa que el correo esté bien escrito, sin espacios al final.',
        'Si creaste la cuenta con **Google**, entra con el botón de Google: esa cuenta no tiene contraseña propia.',
        'Si no recuerdas la contraseña, recupérala desde la pantalla de inicio de sesión. Ver [Crear tu cuenta e iniciar sesión](/docs/primeros-pasos/crear-tu-cuenta).',
      ),
      h2('«Debes verificar tu correo»'),
      p('Abre el enlace del correo de verificación que te enviamos al registrarte. Búscalo también en correo no deseado o promociones.'),
      h2('«Demasiados intentos»'),
      p('Por seguridad, después de varios intentos seguidos Ruralit pide esperar unos minutos. Espera y prueba de nuevo con calma.'),
      h2('El código de 6 dígitos no funciona'),
      list(
        'Usa el código más reciente: cambia cada 30 segundos.',
        'Revisa que la hora de tu teléfono esté en automático: si está desfasada, los códigos no coinciden.',
      ),
      note('Si nada de esto funciona, escríbenos desde el botón al pie de esta página y cuéntanos con qué correo te registraste.'),
    ],
  },

  {
    slug: 'no-veo-a-ruli',
    category: 'ayuda',
    title: 'No veo a Ruli o no me responde',
    summary: 'El plan del campo, el cupo de uso, los audios y el teléfono para WhatsApp.',
    keywords: ['ruli', 'asistente', 'no aparece', 'no responde', 'conocer pro', 'prueba terminada', 'cupo', 'audio', 'micrófono', 'whatsapp', 'no me reconoce'],
    updated: UPDATED,
    related: ['ruli/que-es-ruli', 'planes/prueba-gratuita-de-pro', 'ajustes/perfil'],
    blocks: [
      h2('Asistente dice «Ruli está disponible con Pro»'),
      p('El establecimiento activo está en el plan Gratis. Si tu prueba terminó, verás «Tu prueba de Pro terminó» y el botón **Volver a Pro**. Si el campo es de otra persona, solo su dueño puede cambiar el plan. Mientras tanto, registras todo desde **Nuevo dato**. Ver [La prueba gratuita de Pro](/docs/planes/prueba-gratuita-de-pro).'),
      h2('Ruli avisa que se agotó el uso'),
      p('El uso de Ruli tiene un cupo mensual, que ves como porcentaje en el chat. Cuando se agota, sigues cargando desde cada sección hasta que se renueve.'),
      h2('El audio no se envía'),
      steps(
        'Revisa que hayas dado **permiso de micrófono** a Ruralit en el navegador.',
        'Cierra otras apps que puedan estar usando el micrófono, como una llamada.',
        'Recarga la página y prueba de nuevo, o escribe el mensaje.',
      ),
      p('Si la transcripción quedó mal, toca **Corregir**: pasa el texto al cuadro para editarlo y enviarlo otra vez.'),
      h2('Ruli no me reconoce por WhatsApp'),
      p('Escríbele desde el mismo número que cargaste en **Ajustes › Datos del perfil › Teléfono para WhatsApp**, y revisa que esté verificado.'),
      tip('Antes de confirmar una propuesta de Ruli, revisa siempre monto, moneda, fecha y categoría. Nada se guarda sin que lo confirmes.'),
    ],
  },

  {
    slug: 'no-veo-el-mapa',
    category: 'ayuda',
    title: 'No veo el mapa de potreros',
    summary: 'El plan del campo, el dispositivo, la conexión y los potreros sin dibujo.',
    keywords: ['mapa', 'no carga', 'plan pro', 'sin dibujo', 'satélite', 'potreros', 'kml', 'sin conexión'],
    updated: UPDATED,
    related: ['potreros/el-mapa', 'potreros/tus-potreros', 'planes/gratis-pro-y-equipos'],
    blocks: [
      h2('Dice «El mapa de potreros es del plan Pro»'),
      p('El establecimiento está en Gratis. Puedes seguir usando la **Lista** y la **Rotación**, con todos los datos y los animales de cada potrero.'),
      h2('El mapa no carga'),
      list(
        'Sin conexión, el mapa no carga imágenes nuevas. La lista sigue con lo que ya leyó.',
        'Si aparece «Tu dispositivo no puede mostrar el mapa», prueba con un navegador actualizado o desde otro dispositivo.',
        'Si el mapa dejó de responder, recarga la página.',
      ),
      h2('Mis potreros no aparecen en el mapa'),
      p('Un potrero aparece en el mapa cuando tiene dibujo. Dibújalo con **Agregar al mapa › Potrero** o impórtalo desde un archivo KML, KMZ o GeoJSON. Revisa también los filtros de **Capas**.'),
    ],
  },

  {
    slug: 'no-se-guarda-un-registro',
    category: 'ayuda',
    title: 'Un registro no se guarda',
    summary: 'Datos incompletos, ejercicio cerrado, stock insuficiente o permisos de solo lectura.',
    keywords: ['no se guarda', 'error al guardar', 'no puedo registrar', 'botón deshabilitado', 'ejercicio cerrado', 'sin permisos', 'stock insuficiente', 'solo lectura', 'nuevo dato desactivado'],
    updated: UPDATED,
    related: ['registrar/ingresos-y-gastos', 'balances/cerrar-el-ejercicio', 'equipo/roles-y-permisos'],
    blocks: [
      h2('Falta un dato'),
      p('Si falta un dato obligatorio, como el monto, la categoría o la cantidad, el formulario marca el campo y explica qué falta. El monto y las cantidades tienen que ser mayores que 0.'),
      h2('«No hay stock suficiente para esa salida»'),
      p('Ruralit no guarda una salida mayor que el stock disponible. Revisa si falta cargar una compra, un ingreso o un nacimiento, o haz un recuento con el total real. Ver [Ingresos, usos y recuentos de insumos](/docs/insumos/cambios-de-stock).'),
      h2('El período está cerrado'),
      p('Si la fecha de un ingreso o un gasto cae en un ejercicio contable cerrado, Ruralit no deja registrar ni editar. Cambia la fecha o pide a alguien con permisos que reabra el ejercicio. Ver [Cerrar el ejercicio](/docs/balances/cerrar-el-ejercicio).'),
      h2('Nuevo dato aparece desactivado'),
      p('Tu rol en ese establecimiento es **Solo ver**: «Tu rol en este establecimiento es de solo lectura». Pídele al dueño o a un Encargado que te cambie a Colaborador. Ver [Roles y permisos](/docs/equipo/roles-y-permisos).'),
      h2('No aparece en la lista'),
      list(
        'Revisa que estés en el **establecimiento** correcto.',
        'En [Actividad](/docs/actividad/buscar-y-filtrar), revisa el **período** y los **filtros** activos, o toca **Quitar filtros**.',
        'Si era la inversión inicial de un proyecto, la encuentras dentro del proyecto.',
      ),
    ],
  },

  {
    slug: 'la-importacion-tiene-errores',
    category: 'ayuda',
    title: 'La importación de Excel tiene errores',
    summary: 'Filas con errores, columnas sin reconocer, límite diario y una importación que se cortó.',
    keywords: ['importación', 'excel', 'errores', 'filas', 'columnas', 'no reconoce', 'límite diario', 'se cortó', 'csv'],
    updated: UPDATED,
    related: ['importar/preparar-tu-planilla', 'importar/importar-desde-excel'],
    blocks: [
      h2('Filas con errores en la revisión'),
      p('El paso de revisión marca cada fila con problemas y explica por qué. Lo más común es una fecha que no es fecha, un monto con texto o un campo obligatorio vacío. Corrige la planilla y vuelve a subirla.'),
      h2('Las columnas no se reconocen'),
      p('En el paso de **Mapeo**, asocia a mano cada campo de Ruralit con la columna de tu planilla. Revisa que la primera fila tenga los encabezados.'),
      h2('Llegaste al límite del día'),
      p('En Gratis puedes iniciar 3 importaciones de Excel por día. Espera al día siguiente o pasa a Pro, que no tiene límite diario.'),
      h2('La importación se cortó'),
      warn('Si cerraste o recargaste la pestaña durante la importación, se detuvo. Revisa en Actividad hasta qué fila llegó antes de volver a importar, para no duplicar registros.'),
    ],
  },

  {
    slug: 'olvide-mi-pin',
    category: 'ayuda',
    title: 'Olvidé mi PIN',
    summary: 'Qué hacer si no recuerdas el PIN de 4 dígitos de este dispositivo.',
    keywords: ['pin', 'olvidé', 'bloqueado', 'no recuerdo', 'intentos', '5 minutos'],
    updated: UPDATED,
    related: ['seguridad/bloqueo-con-pin'],
    blocks: [
      p('El PIN se guarda solo en el dispositivo, así que nadie (tampoco nosotros) puede decírtelo.'),
      list(
        'Después de 10 intentos fallidos, Ruralit se bloquea 5 minutos. Espera y prueba con calma.',
        'Cerrar sesión desde la pantalla del PIN **no lo quita**: el PIN pertenece al dispositivo y se vuelve a pedir al entrar.',
      ),

      h2('Quitar el PIN de este dispositivo'),
      steps(
        'En el navegador, borra los **datos del sitio** de Ruralit (en Chrome: el candado junto a la dirección › Configuración del sitio › Borrar datos).',
        'Abre Ruralit de nuevo e inicia sesión con tu correo y contraseña.',
        'Si quieres, configura un PIN nuevo.',
      ),
      path('Ajustes', 'Mi cuenta', 'Seguridad', 'Bloqueo con PIN'),
      note('Tus registros están guardados en la nube: borrar los datos del sitio no borra nada de tu campo, solo las preferencias guardadas en ese navegador.'),
    ],
  },
];
