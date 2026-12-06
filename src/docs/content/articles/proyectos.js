import { h2, h3, list, note, p, path, phrase, steps, table, tip, warn } from '../blocks.js';

const UPDATED = '2026-12-06';

export const proyectosArticles = [
  {
    slug: 'que-es-un-proyecto',
    category: 'proyectos',
    title: 'Qué es un proyecto y qué tipo elegir',
    summary: 'Saber cuánto deja una actividad, recuperar lo que invertiste, ahorrar para una meta o seguir un activo: cuatro formas de medir algo por separado.',
    keywords: ['proyecto', 'inversión', 'actividad', 'meta de ahorro', 'activo', 'mejora', 'tipos', 'modo', 'campaña', 'lote', 'zafra', 'recuperar', 'dónde está proyectos'],
    updated: UPDATED,
    related: ['proyectos/crear-un-proyecto', 'proyectos/registrar-en-un-proyecto', 'proyectos/seguir-un-proyecto'],
    blocks: [
      p('Un **proyecto** separa un trabajo, una compra o un objetivo del resto del campo, para medirlo por su cuenta. Agrupa los ingresos y gastos, los insumos o animales y las notas que le pertenecen.'),

      h2('Dónde está'),
      p('Proyectos no es una sección propia. Lo usas en dos lugares:'),
      list(
        '**En el registro**: la opción **Proyecto** del formulario de ingresos y gastos vincula el registro a un proyecto, o crea uno nuevo. También puedes crearlo desde **Nuevo dato › Proyectos**.',
        '**En Balances**: la tarjeta **Proyectos** muestra los proyectos activos, y cada proyecto se abre en su propia hoja.',
      ),
      tip('Los enlaces que ya tenías a Proyectos siguen funcionando: ahora abren Balances con la hoja de Proyectos o la del proyecto.'),

      h2('Los cuatro tipos'),
      p('Al crear un proyecto, Ruralit te pregunta **¿Para qué es?**:'),
      table(
        ['Opción', 'Para qué sirve', 'Ejemplos'],
        ['**Saber cuánto deja una actividad**', 'Medir ingresos, gastos y resultado de un lote, una campaña o un trabajo.', 'Recría de un lote, la zafra de soja, un trabajo para terceros.'],
        ['**Recuperar lo que invertí**', 'Controlar cuánto falta para recuperar una compra o un gasto importante.', 'Compra de terneros, una reforma del tambo.'],
        ['**Ahorrar para una meta**', 'Juntar capital hasta llegar a un objetivo.', 'Fondo de reserva, ahorro para una sembradora.'],
        ['**Seguir un activo o una mejora**', 'Registrar costos, estado y evolución de un bien o una mejora.', 'El tractor principal, un galpón, un equipo de riego.'],
      ),

      h2('Cómo se relaciona con el resto'),
      list(
        'Los **ingresos y gastos** vinculados a un proyecto siguen en Actividad y en Balances, con el nombre del proyecto.',
        'Los **insumos y animales** del proyecto aparecen en Insumos y en Animales, aparte del stock general. No cuentan en el rodeo, en las UG ni en los indicadores ganaderos.',
        'Las **notas** viven dentro del proyecto: documentan sin mover dinero ni stock.',
      ),
    ],
  },

  {
    slug: 'crear-un-proyecto',
    category: 'proyectos',
    title: 'Crear un proyecto',
    summary: 'Nombre, para qué es y una cifra opcional. El resto va en «Más detalles» o se completa después.',
    keywords: ['nuevo proyecto', 'crear', 'capital inicial', 'cuánto invertiste', 'monto objetivo', 'presupuesto estimado', 'ahorro inicial', 'costo inicial', 'más detalles', 'stock inicial del proyecto'],
    updated: UPDATED,
    related: ['proyectos/que-es-un-proyecto', 'proyectos/registrar-en-un-proyecto'],
    blocks: [
      h2('Desde dónde'),
      list(
        '**Desde el registro**: enciende la opción **Proyecto** y elige **Nuevo proyecto**, la última fila de la lista. El proyecto nuevo queda elegido en el registro que estabas cargando, sin perder lo que ya escribiste.',
        '**Desde Nuevo dato**: en el grupo **Proyectos**, elige **Nuevo proyecto**.',
        '**Desde Balances**: abre la hoja **Proyectos** y toca **Nuevo proyecto**.',
      ),

      h2('Los datos'),
      steps(
        'Escribe el **nombre**.',
        'Elige **¿Para qué es?**: una de las cuatro opciones.',
        'Si quieres, completa la cifra que corresponde: el presupuesto estimado, cuánto invertiste, el monto objetivo o el costo inicial.',
        'Toca **Crear proyecto**.',
      ),
      p('La moneda es la del campo. Las fechas, el rubro, el resultado esperado, la frecuencia y el aporte de una meta, el valor actual, la próxima revisión y el stock inicial del proyecto están en **Más detalles**, plegado. También los completas después desde **Editar**, en la hoja del proyecto.'),

      h2('El monto inicial'),
      p('Lo que invertiste o el costo inicial se registra como un **gasto del proyecto**; el ahorro inicial de una meta, como un **ingreso del proyecto**.'),
      note('Si estás creando el proyecto desde el registro y el gasto que estás cargando es justamente la inversión, deja vacío el monto inicial: si no, quedaría dos veces.'),

      h2('Stock del proyecto'),
      p('En **Más detalles** puedes dejar configurado el recurso físico del proyecto con su cantidad inicial: animales, hectáreas, bolsas u otro recurso. Ese stock pertenece al proyecto y no al stock general del campo.'),
    ],
  },

  {
    slug: 'registrar-en-un-proyecto',
    category: 'proyectos',
    title: 'Registrar gastos, ingresos, stock y notas en un proyecto',
    summary: 'El dinero se carga con el registro principal; la hoja del proyecto suma notas, movimientos de stock propios y la frase rápida.',
    keywords: ['registro de proyecto', 'nota', 'novedad', 'problema', 'mantenimiento', 'movimiento de stock', 'gasto del proyecto', 'ingreso del proyecto', 'vincular', 'asociar movimientos', 'anota lo que pasó'],
    updated: UPDATED,
    related: ['proyectos/seguir-un-proyecto', 'registrar/ingresos-y-gastos'],
    blocks: [
      h2('Ingresos y gastos'),
      p('Los ingresos y gastos de un proyecto se cargan con el **registro principal**, el mismo de siempre:'),
      steps(
        'Abre un ingreso o un gasto desde **Nuevo dato**, o toca **Registrar ingreso** o **Registrar gasto** en la hoja del proyecto: el proyecto ya queda puesto.',
        'Enciende la opción **Proyecto** («Para seguir cuánto deja o cuesta algo») y elige el proyecto.',
        'Completa el resto y confirma.',
      ),
      p('Si el proyecto tiene stock, al elegirlo el registro ofrece solo sus recursos. Un ingreso de un proyecto con stock enciende **Actualizar stock** con la venta del recurso. Si lo apagas, Ruralit te avisa: el ingreso suma dinero, pero no cuenta como recuperación ni descuenta stock.'),

      h2('Notas y stock propio'),
      p('En la hoja del proyecto, en Balances, tienes además:'),
      list(
        '**Agregar nota**: una novedad con fecha y etiqueta (novedad, observación, evento, problema, mantenimiento u otro). No mueve dinero ni stock.',
        '**Movimiento de stock**: sumar o restar stock de un recurso del proyecto, por ejemplo un nacimiento, una pérdida, un consumo o un ajuste.',
      ),
      warn('No se puede restar más stock del que tiene el recurso del proyecto.'),

      h2('Con una frase'),
      p('**Anota lo que pasó**, en la hoja del proyecto, entiende una frase y abre el formulario que corresponde con los datos cargados: el registro principal para el dinero, una compra o una venta; **Movimiento de stock** para el resto del stock, y **Agregar nota** para lo demás. Nunca guarda solo: revisas y confirmas.'),
      phrase('Se rompió el bebedero del potrero 3', [
        ['Abre', 'Agregar nota'],
      ], 'Sin dinero ni stock, queda preparado como nota del proyecto.'),

      h2('Vincular registros que ya cargaste'),
      p('Desde la hoja del proyecto, **Asociar movimientos** te deja elegir ingresos y gastos ya guardados. También puedes editar un registro desde [Actividad](/docs/actividad/editar-y-eliminar) y cambiar o quitar su proyecto.'),
    ],
  },

  {
    slug: 'seguir-un-proyecto',
    category: 'proyectos',
    title: 'Seguir tus proyectos en Balances',
    summary: 'La tarjeta Proyectos, la hoja con activos y finalizados, y la hoja de cada proyecto con su cifra principal, evolución y línea de tiempo.',
    keywords: ['seguimiento', 'balances', 'tarjeta proyectos', 'hoja del proyecto', 'progreso', 'avance de la meta', 'línea de tiempo', 'activos', 'finalizados', 'ver en actividad', 'filtro proyecto'],
    updated: UPDATED,
    related: ['proyectos/finalizar-un-proyecto', 'proyectos/registrar-en-un-proyecto', 'balances/leer-el-balance'],
    blocks: [
      h2('La tarjeta Proyectos'),
      path('Balances', 'Proyectos'),
      p('La tarjeta muestra una fila por proyecto activo, con su cifra principal y una barra de avance si tiene meta. Sus números van **desde el inicio de cada proyecto**: no siguen el período del tablero. Si el campo no tiene proyectos, la tarjeta no aparece; el alta está en el registro.'),
      p('**Ver todos ›** abre la hoja **Proyectos**, con **Activos** y **Finalizados** y el botón **Nuevo proyecto**. Un proyecto pausado sigue en Activos, con su estado en la etiqueta.'),

      h2('La hoja de cada proyecto'),
      list(
        'El nombre, el tipo y el estado.',
        'La **cifra principal** y el avance (abajo).',
        'Ingresos, gastos y neto.',
        'La **evolución** en un gráfico que abre su detalle por fecha.',
        '**Registros y notas** en una sola línea de tiempo.',
        'El **stock del proyecto**, si tiene.',
        'Las acciones: Registrar ingreso, Registrar gasto, Agregar nota, Movimiento de stock, Asociar movimientos, Editar, Ver en Actividad, Finalizar o Reabrir, PDF y Eliminar.',
      ),
      table(
        ['Tipo', 'Cifra principal'],
        ['Saber cuánto deja una actividad', 'Ingresos menos gastos registrados en esta actividad.'],
        ['Recuperar lo que invertí', 'Cuánto falta recuperar.'],
        ['Ahorrar para una meta', 'El avance de la meta: aportes netos frente al monto objetivo.'],
        ['Seguir un activo o una mejora', 'El costo acumulado del bien.'],
      ),
      p('Las acciones de registro y edición aparecen solo si tu rol permite editar.'),

      h2('En Actividad'),
      p('El filtro **Proyecto** de Actividad muestra todos los registros, los que no tienen proyecto o los de un proyecto. **Ver en Actividad**, desde la hoja, aplica ese filtro con todo el historial del proyecto.'),
      tip('Si un proyecto usa varias monedas, su resumen las consolida con la cotización guardada en cada registro.'),
    ],
  },

  {
    slug: 'finalizar-un-proyecto',
    category: 'proyectos',
    title: 'Finalizar un proyecto y su informe',
    summary: 'Cierra el proyecto cuando termina, consulta su resumen final, reábrelo si hace falta y genera su PDF.',
    keywords: ['finalizar', 'cerrar proyecto', 'terminar', 'reabrir', 'resumen final', 'pdf', 'reporte del proyecto', 'eliminar proyecto'],
    updated: UPDATED,
    related: ['proyectos/seguir-un-proyecto', 'reportes/tipos-de-reporte'],
    blocks: [
      h2('Finalizar'),
      steps(
        'En Balances, abre la hoja del proyecto.',
        'Toca **Finalizar** y confirma.',
        'El proyecto pasa a **Finalizados**, con su **resumen final**.',
      ),
      p('Un proyecto finalizado usa la misma hoja: muestra el resumen final en lugar de las acciones de registro. Si hace falta, lo puedes **Reabrir**.'),

      h2('El informe en PDF'),
      p('**PDF**, en la hoja del proyecto, abre su informe en [Reportes](/docs/reportes/tipos-de-reporte), con el rendimiento y **todos** los registros del proyecto.'),

      h3('Eliminar un proyecto'),
      p('Si eliminas un proyecto, sus **ingresos y gastos no se borran**: siguen en Actividad y en Balances.'),
      note('Finalizar es lo habitual cuando un proyecto terminó. Eliminar es para proyectos creados por error.'),
    ],
  },
];
