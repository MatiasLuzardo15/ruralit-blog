import { flow, h2, list, node, note, p, path, steps, table, tip, warn } from '../blocks.js';

const UPDATED = '2026-12-06';

export const registrarArticles = [
  {
    slug: 'nuevo-dato',
    category: 'registrar',
    title: 'Nuevo dato: todo lo que puedes registrar',
    summary: 'Un solo lugar para cargar ingresos, gastos, insumos, animales, siembras, cosechas, tareas y proyectos, o para importar un archivo.',
    keywords: ['registrar', 'cargar', 'nuevo dato', 'nuevo registro', 'botón +', 'más', 'agregar', 'anotar', 'alta', 'menú de registro'],
    updated: UPDATED,
    related: ['registrar/ingresos-y-gastos', 'ruli/que-es-ruli', 'importar/importar-desde-excel'],
    blocks: [
      p('Todo lo que pasa en el campo se carga desde **Nuevo dato**. Eliges qué quieres registrar y se abre su formulario. Cada tipo de registro tiene el suyo, con solo los campos que le corresponden.'),

      h2('Dónde está'),
      list(
        '**En la computadora**: el botón **Nuevo dato**, arriba, junto al nombre del establecimiento.',
        '**En el celular**: el botón redondo **+**. Abre la hoja «Nuevo registro».',
      ),
      p('Muchas secciones tienen además sus propios accesos. Por ejemplo, el menú **⋯** de un insumo o el **+** de un potrero abren el mismo formulario con ese insumo o ese potrero ya elegido.'),

      h2('Qué puedes registrar'),
      table(
        ['Grupo', 'Registros'],
        ['**Movimientos**', 'Ingreso y Gasto: el dinero que entra y sale del establecimiento.'],
        ['**Insumos**', 'Nuevo insumo y Cambio de stock (suma, resta o ajusta un insumo).'],
        ['**Animales**', 'Agregar animales, Movimiento de animales (compra o venta), Nacimiento, Muerte o pérdida, Consumo, Destete, Recuento, Cambiar de categoría, Ubicar animales y Cambio de potrero.'],
        ['**Agricultura**', 'Siembra y Cosecha de un cultivo, una pastura o un verdeo en un potrero.'],
        ['**Tareas**', 'Una tarea nueva, eligiendo su categoría: Agricultura, Ganadería, Sanidad, Mantenimiento, Estructura u Otros.'],
        ['**Proyectos**', 'Nuevo proyecto: una actividad, una inversión, una meta o un activo.'],
        ['**Importar datos**', 'Excel de movimientos, Excel de stock y Factura PDF.'],
      ),
      note('La importación de facturas en PDF no se ofrece en iPhone. Puedes hacerla desde la computadora o desde un teléfono Android.'),

      h2('Con Ruli'),
      p('En Ruralit Pro también puedes contarle a [Ruli](/docs/ruli/que-es-ruli) lo que pasó, escribiendo o con un audio. Ruli arma la propuesta de registro y solo la guarda si la confirmas. **Nuevo dato** sigue disponible para cargar a mano.'),

      h2('Un dato, varias secciones'),
      flow(
        'Lo que registras se refleja solo donde corresponde: no hace falta cargarlo dos veces.',
        node('person', 'Registras', 'Venta de 20 novillos'),
        node('ruralit', 'Ruralit guarda', 'El ingreso y la salida de cabezas'),
        node('stock', 'Animales', 'El rodeo baja en 20 cabezas'),
        node('chart', 'Balances y Actividad', 'El ingreso aparece en el período'),
      ),
      note('Si tu rol en el establecimiento es **Solo ver**, Nuevo dato aparece desactivado: puedes consultar todo, pero no cargar.'),
    ],
  },

  {
    slug: 'ingresos-y-gastos',
    category: 'registrar',
    title: 'Registrar un ingreso o un gasto',
    summary: 'El formulario de dinero: monto, moneda, categoría, fecha y nota, con proyecto, stock e impuestos opcionales.',
    keywords: ['ingreso', 'gasto', 'formulario', 'registrar ingreso', 'registrar gasto', 'venta', 'compra', 'pago', 'cobro', 'manual', 'nota', 'fecha'],
    updated: UPDATED,
    related: ['registrar/categorias', 'registrar/otra-moneda', 'impuestos/impuestos-en-cada-registro'],
    blocks: [
      p('Un **ingreso** es dinero que entró al establecimiento y un **gasto**, dinero que salió. Los dos se cargan con el mismo formulario.'),
      path('Nuevo dato', 'Movimientos', 'Ingreso o Gasto'),

      h2('Los campos'),
      table(
        ['Campo', 'Qué va'],
        ['**Monto**', 'El importe de la operación. Tiene que ser mayor que 0.'],
        ['**Moneda**', 'Una de las monedas activas del establecimiento.'],
        ['**Categoría**', 'A qué corresponde: Venta de animales, Combustible, Sanidad… Puedes crear una nueva sin salir del formulario.'],
        ['**Fecha**', 'Hoy por defecto. Cámbiala si cargas algo atrasado.'],
        ['**Nota**', 'Opcional: proveedor, número de factura, a quién se le vendió. Mientras la escribes, Ruralit sugiere una categoría.'],
      ),
      p('Al terminar, toca **Guardar**. Si estás corrigiendo un registro, el botón dice **Guardar cambios**.'),

      h2('Opciones'),
      list(
        '**Proyecto**: para seguir cuánto deja o cuesta algo. Eliges un proyecto activo o lo creas sin salir del registro. Ver [Registrar en un proyecto](/docs/proyectos/registrar-en-un-proyecto).',
        '**Actualizar stock**: vincula el dinero con el inventario. En un gasto suma stock por una compra; en un ingreso resta stock por una venta. Completas el recurso, la cantidad y la unidad.',
        '**Impuestos**: si configuraste tu perfil fiscal, el formulario muestra el desglose. Ver [Impuestos en cada registro](/docs/impuestos/impuestos-en-cada-registro).',
      ),

      h2('Comprar o vender animales'),
      p('Si el recurso de **Actualizar stock** son animales del rodeo, el formulario también pide los **kilos** (el total de los animales, para calcular el precio por kilo) y el **potrero**: de cuál salen en una venta o a cuál entran en una compra.'),
      tip('Desde la fila de un animal o de un insumo, las opciones **Compra** y **Venta** abren este mismo formulario con el recurso ya elegido.'),
      warn('Si la fecha cae en un ejercicio contable **cerrado**, no vas a poder guardar. Ver [Cerrar el ejercicio](/docs/balances/cerrar-el-ejercicio).'),
    ],
  },

  {
    slug: 'categorias',
    category: 'registrar',
    title: 'Categorías de ingresos y gastos',
    summary: 'Cómo se organizan las categorías, cómo crear y editar las tuyas, y para qué sirven el rubro y el código.',
    keywords: ['categoría', 'clasificación', 'macrocategoría', 'código contable', 'rubro', 'crear categoría', 'renombrar', 'eliminar categoría', 'sin categoría'],
    updated: UPDATED,
    related: ['registrar/ingresos-y-gastos', 'primeros-pasos/configuracion-inicial', 'balances/leer-el-balance'],
    blocks: [
      p('Cada ingreso y cada gasto lleva una **categoría**: Venta de animales, Combustible, Sanidad, Alimentación… Las categorías son las que después te dicen, en Balances, de dónde viene el dinero y a dónde se va.'),

      h2('De dónde salen'),
      p('Al crear el establecimiento, Ruralit carga categorías sugeridas según el **rubro** que elegiste. Cada establecimiento tiene las suyas: lo que cambias en un campo no afecta a los demás.'),

      h2('Administrar categorías'),
      path('Ajustes', 'Este establecimiento', 'Categorías de ingresos'),
      path('Ajustes', 'Este establecimiento', 'Categorías de gastos'),
      p('Desde ahí creas categorías nuevas, les cambias el nombre y quitas las que no usas.'),
      list(
        '**Rubro**: el grupo al que pertenece la categoría (por ejemplo, «Sanidad» agrupa Vacunas, Medicamentos y Antiparasitarios). Ordena el selector y agrupa el balance.',
        '**Código**: opcional, para que coincida con el plan de cuentas de tu contador.',
      ),

      h2('Crear una categoría mientras registras'),
      p('No hace falta ir a Ajustes: en el formulario de ingreso o gasto puedes crear una categoría desde el mismo selector.'),

      h2('Si quitas una categoría'),
      p('Los registros que la usaban **no se borran**. En Balances quedan agrupados como sin categoría hasta que los reasignes.'),
      note('Un establecimiento **Personalizado** empieza sin categorías: crea al menos una antes de registrar ingresos o gastos. Solo quienes pueden editar el establecimiento crean o modifican categorías.'),
    ],
  },

  {
    slug: 'otra-moneda',
    category: 'registrar',
    title: 'Registrar en pesos, dólares u otra moneda',
    summary: 'Cada registro guarda su moneda y su cotización. Ruralit no mezcla monedas: las suma por separado.',
    keywords: ['moneda', 'dólares', 'pesos', 'usd', 'uyu', 'ars', 'cotización', 'tipo de cambio', 'divisa', 'convertir'],
    updated: UPDATED,
    related: ['ajustes/monedas-y-cotizaciones', 'balances/varias-monedas', 'registrar/ingresos-y-gastos'],
    blocks: [
      p('En el campo es común vender en dólares y pagar en pesos. Ruralit guarda cada operación **en la moneda en que ocurrió**, con su cotización, y nunca convierte por su cuenta.'),

      h2('Elegir la moneda de un registro'),
      p('En el formulario de ingreso o gasto, elige la moneda junto al monto. Solo aparecen las monedas **activas** del establecimiento, que se configuran en [Monedas y cotizaciones](/docs/ajustes/monedas-y-cotizaciones).'),

      h2('La cotización'),
      p('Al registrar en una moneda distinta de la principal, el formulario consulta la **cotización del día** y la deja editable: puedes escribir la que usaste de verdad. Si la consulta no responde, escríbela a mano.'),
      p('Si el movimiento pertenece a un proyecto, la cotización también se usa para el resultado del proyecto.'),

      h2('Cómo se suman'),
      p('Balances y Actividad trabajan como **cuentas paralelas**: los pesos se suman con pesos y los dólares con dólares. Así ningún resultado depende de un tipo de cambio que no elegiste.'),
      tip('Con un monto en la moneda principal, la opción **Convertir a dólares** calcula el equivalente con la cotización que escribas. Si tocas **Usar dólares**, el registro se guarda en dólares. Para usarla, USD tiene que estar activa en **Ajustes › Monedas**.'),
    ],
  },
];
