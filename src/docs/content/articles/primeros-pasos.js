import { flow, h2, h3, list, node, note, p, path, steps, table, tip, warn } from '../blocks.js';

const UPDATED = '2026-12-06';

export const primerosPasosArticles = [
  {
    slug: 'que-es-ruralit',
    category: 'primeros-pasos',
    title: 'Qué es Ruralit y cómo está organizado',
    summary: 'La app para llevar el campo con tu equipo: animales, potreros, insumos, tareas y dinero en un solo lugar. Aquí ves qué hace cada sección.',
    keywords: ['introducción', 'secciones', 'empezar', 'qué es', 'menú', 'para qué sirve', 'ganadería', 'campo'],
    updated: UPDATED,
    related: ['primeros-pasos/configuracion-inicial', 'primeros-pasos/moverte-por-ruralit', 'ruli/que-es-ruli'],
    blocks: [
      p('Ruralit es la app para llevar el campo. Anotas lo que pasa en tu establecimiento (una venta de novillos, un pasaje de potrero, las bolsas de ración que entraron, la vacunación que hay que hacer) y la app lo ordena: lo suma, lo compara y lo deja listo para compartir con tu equipo, tu familia o tu contador.'),
      p('Está pensada para la ganadería y también sirve para lechería, agricultura, ovinos, servicios o campos mixtos. Funciona igual en la computadora y en el celular.'),

      h2('Las secciones'),
      table(
        ['Sección', 'Para qué sirve'],
        ['**Asistente**', 'En Ruralit Pro, el chat con [Ruli](/docs/ruli/que-es-ruli): le preguntas por tus datos o le cuentas lo que pasó y te propone el registro.'],
        ['**Actividad**', 'Todo lo que se registró en el campo, en una sola lista que puedes buscar, filtrar y exportar.'],
        ['**Balances**', 'El resultado del período: ingresos, gastos, indicadores ganaderos y proyectos.'],
        ['**Potreros**', 'Los potreros con su uso, su superficie, dónde están los animales y cuánto descansó cada uno.'],
        ['**Tareas**', 'Lo que hay que hacer en el campo y quién lo hace, con su orden de trabajo.'],
        ['**Animales**', 'El rodeo por categoría, con sus UG, su carga y sus movimientos.'],
        ['**Insumos**', 'Lo que guardas, usas y produces, con su saldo y su stock mínimo.'],
        ['**Equipo**', 'Las personas del campo, sus roles y los chats.'],
        ['**Reportes**', 'Informes en PDF y CSV para compartir. Incluido en Ruralit Pro.'],
        ['**Ajustes**', 'Tu cuenta, el establecimiento, las monedas, las categorías, los impuestos y la seguridad.'],
      ),

      h2('Cómo se conecta todo'),
      flow(
        'Un solo registro alimenta varias secciones a la vez: no hace falta cargar el mismo dato dos veces.',
        node('person', 'Registras', 'Venta de 20 novillos del potrero 3'),
        node('ruralit', 'Ruralit guarda', 'El ingreso, las cabezas y el potrero'),
        node('stock', 'Animales y Potreros', 'El rodeo y el potrero se actualizan'),
        node('chart', 'Balances', 'El resultado del período también'),
      ),
      list(
        'Todo se registra desde **Nuevo dato**. Ver [Nuevo dato](/docs/registrar/nuevo-dato).',
        'Un ingreso o un gasto puede **mover stock** y pertenecer a un **proyecto**.',
        'Si configuras tu **perfil fiscal**, Ruralit calcula el IVA de cada operación.',
        'Si compartes el establecimiento, **todo el equipo** ve los mismos datos al instante.',
      ),

      h2('Establecimientos'),
      p('Todo lo que registras pertenece a un **establecimiento** (tu campo). Puedes tener más de uno y cambiar entre ellos sin mezclar los números: cada uno tiene sus categorías, monedas, animales, potreros, insumos y equipo. Cuántos puedes tener depende de tu plan; lo ves en [Gratis, Pro y Equipos](/docs/planes/gratis-pro-y-equipos).'),

      h2('Dónde se usa'),
      p('Ruralit funciona en el navegador de la computadora, la tablet o el celular, y se puede agregar a la pantalla de inicio del teléfono. Tu cuenta y tus datos son los mismos en todos los dispositivos. Necesita conexión a internet. Ver [Ruralit en el celular](/docs/primeros-pasos/ruralit-en-el-celular).'),
    ],
  },

  {
    slug: 'crear-tu-cuenta',
    category: 'primeros-pasos',
    title: 'Crear tu cuenta e iniciar sesión',
    summary: 'Regístrate con tu correo o con Google, verifica tu correo, acepta los términos y recupera el acceso si olvidas la contraseña.',
    keywords: ['registro', 'registrarse', 'crear cuenta', 'contraseña', 'olvidé', 'recuperar', 'google', 'login', 'entrar', 'verificar correo', 'términos', 'teléfono', 'celular'],
    updated: UPDATED,
    related: ['primeros-pasos/configuracion-inicial', 'seguridad/verificacion-en-dos-pasos', 'ayuda/no-puedo-entrar'],
    blocks: [
      p('Para usar Ruralit necesitas una cuenta. Puedes crearla con tu correo y una contraseña, o entrar con tu cuenta de Google. Después, la sesión queda abierta en ese dispositivo hasta que la cierres.'),

      h2('Crear una cuenta con correo'),
      steps(
        'En la pantalla de inicio, toca **¿No tienes una cuenta? Regístrate gratis**.',
        'Escribe tu correo, tu **teléfono celular** y una contraseña de **al menos 6 caracteres**, y confírmala.',
        'Toca **Crear mi cuenta**. Te llega un correo para **verificar tu dirección**: abre el enlace.',
        'Vuelve a Ruralit e inicia sesión con tu correo y tu contraseña.',
      ),
      p('El teléfono se usa para avisarte por WhatsApp y para que Ruli te reconozca cuando le escribes. Lo cambias cuando quieras en **Ajustes › Datos del perfil**.'),
      note('Hasta que verifiques el correo no vas a poder iniciar sesión. Si no te llegó, revisa la carpeta de correo no deseado.'),

      h2('Entrar con Google'),
      p('En la pantalla de inicio de sesión, debajo del formulario, elige **Google** en «O continúa con». No necesitas una contraseña aparte.'),

      h2('Aceptar los términos'),
      p('La primera vez que entras, Ruralit te pide aceptar los [Términos de uso](/terminos/) y la [Política de privacidad](/privacidad/) antes de crear tu establecimiento. Si las condiciones cambian, te lo vuelve a pedir una vez.'),

      h2('Si olvidaste la contraseña'),
      steps(
        'En la pantalla de inicio de sesión, toca **¿Olvidaste tu contraseña?**.',
        'Escribe el correo de tu cuenta. Te enviamos un enlace.',
        'Abre el enlace, escribe la contraseña nueva dos veces y guárdala.',
      ),
      warn('Si haces muchos intentos seguidos, Ruralit te pide esperar unos minutos antes de volver a probar. Es una protección contra accesos no autorizados.'),

      h2('Cerrar sesión'),
      p('Abre el menú de tu cuenta y elige **Cerrar sesión**. Cerrar sesión no borra nada: tus datos quedan guardados.'),
    ],
  },

  {
    slug: 'configuracion-inicial',
    category: 'primeros-pasos',
    title: 'Configuración inicial: tu campo en cinco pasos',
    summary: 'Tu nombre, el campo, el rubro y las cuentas. Lo que eliges en cada paso y cómo cambiarlo después.',
    keywords: ['configurar', 'setup', 'país', 'rubro', 'tipo de producción', 'ejercicio agrícola', 'año civil', 'monedas', 'categorías iniciales', 'hectáreas', 'superficie', 'crear establecimiento'],
    updated: UPDATED,
    related: ['primeros-pasos/que-es-ruralit', 'balances/ano-civil-o-ejercicio-agricola', 'ajustes/monedas-y-cotizaciones'],
    blocks: [
      p('Después de crear tu cuenta, Ruralit te acompaña con una **configuración inicial** para dejar tu campo listo. Son cinco pasos cortos y todo se puede cambiar después desde Ajustes.'),

      h2('Los cinco pasos'),
      table(
        ['Paso', 'Qué eliges', 'Para qué sirve'],
        ['**Tú**', 'Tu nombre.', 'Aparece en tu perfil y en la actividad del equipo.'],
        ['**Campo**', 'El nombre del campo, el país, el dueño o la familia y, si quieres, la superficie en hectáreas.', 'Crea tu establecimiento. El país sugiere las monedas.'],
        ['**Rubro**', 'Ganadería, Lechería, Agricultura, Servicios, Ovina, Mixto o Personalizado.', 'Carga las categorías iniciales de ingresos y gastos.'],
        ['**Cuentas**', 'Las monedas con las que trabajas y el ejercicio: año civil o ejercicio agrícola.', 'Define cómo se registran y se agrupan los números.'],
        ['**Revisión**', 'Un resumen de todo.', 'Confirmas y se crea el campo.'],
      ),

      h2('Rubro y categorías'),
      p('El rubro decide con qué categorías empiezas. Ganadería trae categorías de hacienda y sanidad; Lechería, de tambo; Agricultura, de cultivos, cosecha e insumos; Servicios, de maquinaria y trabajos a terceros. **Mixto** combina varios rubros y **Personalizado** empieza sin categorías, para que armes las tuyas.'),
      p('Las categorías no quedan fijas: puedes crear, renombrar o quitar las que quieras. Ver [Categorías de ingresos y gastos](/docs/registrar/categorias).'),

      h2('Monedas y ejercicio'),
      list(
        '**Monedas**: deja al menos una, por ejemplo pesos y dólares. La primera es la moneda principal del campo.',
        '**Año civil**: de enero a diciembre.',
        '**Ejercicio agrícola**: de julio a junio, para leer los números por zafra o campaña.',
      ),
      p('Más detalle en [Año civil o ejercicio agrícola](/docs/balances/ano-civil-o-ejercicio-agricola).'),

      h2('La superficie'),
      p('La superficie en hectáreas es opcional, pero sirve para calcular la carga por hectárea y el resultado por hectárea. Puedes cargarla después en **Ajustes › Datos del establecimiento**.'),

      h2('Cambiar algo después'),
      path('Ajustes', 'Este establecimiento', 'Datos del establecimiento'),
      p('Desde ahí cambias el nombre, la superficie y el tipo de producción. Las monedas están en **Monedas**, las categorías en **Categorías de ingresos** y **Categorías de gastos**, y el ejercicio en **Período contable y archivo**.'),
      tip('Cada establecimiento nuevo pasa por su propia configuración: rubro, ejercicio y monedas pueden ser distintos en cada uno.'),
    ],
  },

  {
    slug: 'moverte-por-ruralit',
    category: 'primeros-pasos',
    title: 'Moverte por Ruralit en la computadora y en el celular',
    summary: 'La barra lateral en la computadora, la barra de abajo en el celular, el cambio de establecimiento y los avisos.',
    keywords: ['navegación', 'menú', 'barra lateral', 'barra inferior', 'más', 'cambiar establecimiento', 'notificaciones', 'avisos', 'campana', 'tema', 'modo oscuro'],
    updated: UPDATED,
    related: ['primeros-pasos/que-es-ruralit', 'ajustes/tus-establecimientos', 'primeros-pasos/ruralit-en-el-celular'],
    blocks: [
      p('Ruralit adapta su navegación al tamaño de la pantalla. Las secciones son las mismas; lo que cambia es dónde están los accesos.'),

      h2('En la computadora'),
      p('A la izquierda está la **barra lateral**:'),
      list(
        'Arriba, el botón **Asistente** («Pregúntame algo») para hablar con Ruli.',
        '**Actividad** y **Balances**.',
        '**Gestión**: Potreros, Tareas, Animales e Insumos.',
        '**Otros**: Equipo.',
      ),
      p('En la cabecera están el **selector de establecimiento**, el botón **Nuevo dato**, la campana de avisos, el ícono de **Reportes** y el engranaje de **Ajustes**. El menú de tu cuenta tiene el tema (claro, oscuro o automático), Ajustes, **Ayuda y comentarios** y Cerrar sesión. La barra lateral se puede contraer para dejar más espacio a los datos.'),

      h2('En el celular'),
      p('Abajo hay una barra con **Asistente**, **Actividad**, **Tareas**, **Balances** y **Más**.'),
      list(
        '**Más** abre Reportes, Equipo y Ajustes.',
        'En Actividad, un selector arriba te lleva a **Insumos**, **Animales** y **Potreros**.',
        'El botón redondo **+** abre **Nuevo registro**, para cargar cualquier dato.',
      ),

      h2('Cambiar de establecimiento'),
      p('Si tienes más de un campo, o te compartieron alguno, el **selector de establecimiento** te deja pasar de uno a otro. Al cambiar, toda la app pasa a mostrar los datos del campo elegido.'),
      note('Lo que registras siempre queda en el establecimiento activo. Antes de cargar, mira el nombre del campo arriba de la pantalla.'),
    ],
  },

  {
    slug: 'ruralit-en-el-celular',
    category: 'primeros-pasos',
    title: 'Ruralit en el celular',
    summary: 'Ruralit se usa desde el navegador. Agrégala a la pantalla de inicio para abrirla como una app más.',
    keywords: ['móvil', 'celular', 'teléfono', 'instalar', 'pantalla de inicio', 'app', 'android', 'iphone', 'pwa', 'acceso directo'],
    updated: UPDATED,
    related: ['primeros-pasos/moverte-por-ruralit', 'ruli/que-es-ruli', 'seguridad/bloqueo-con-pin'],
    blocks: [
      p('Ruralit está pensado para usarse en el campo. En el celular tienes las mismas secciones que en la computadora, con una navegación adaptada al pulgar. Necesita conexión a internet.'),
      p('Ruralit no se descarga de una tienda: se abre en el navegador, en Android o en iPhone, y se agrega a la pantalla de inicio.'),

      h2('Agregarlo a la pantalla de inicio'),
      h3('En Android (Chrome)'),
      steps(
        'Abre Ruralit en Chrome e inicia sesión.',
        'Toca el menú de los tres puntos.',
        'Elige **Agregar a la pantalla principal** o **Instalar aplicación**.',
      ),
      h3('En iPhone (Safari)'),
      steps(
        'Abre Ruralit en Safari e inicia sesión.',
        'Toca el botón **Compartir**.',
        'Elige **Agregar a inicio**.',
      ),
      p('A partir de ahí Ruralit aparece con su ícono junto a tus otras apps y se abre a pantalla completa. Ruralit no está publicada en Play Store ni en App Store.'),

      h2('Lo que más se usa desde el teléfono'),
      list(
        '**Cargar lo que pasó** con el botón **+**: un pasaje de potrero, un nacimiento, un gasto.',
        '**Preguntarle a Ruli** en Asistente, o escribirle por WhatsApp. Ver [Qué es Ruli](/docs/ruli/que-es-ruli).',
        '**Ver tus tareas** del día y marcarlas como hechas.',
        'Mirar el **balance del mes** en un minuto.',
      ),
      tip('Si compartes el teléfono con otras personas, activa el [bloqueo con PIN](/docs/seguridad/bloqueo-con-pin): pide un código para abrir Ruralit en ese dispositivo.'),
    ],
  },
];
