import { h2, h3, list, note, p, path, phrase, steps, table, tip, warn } from '../blocks.js';

const UPDATED = '2026-11-28';

export const ganaderiaArticles = [
  {
    slug: 'arma-tu-rodeo',
    category: 'ganaderia',
    title: 'Arma tu rodeo',
    summary: 'Lleva las cabezas de tu campo por categoría, con vacunos y ovinos por separado, y mira cómo cambian mes a mes.',
    keywords: ['rodeo', 'hacienda', 'categoría', 'vacas', 'vaquillonas', 'novillos', 'terneros', 'terneras', 'toros', 'ovinos', 'ovejas', 'corderos', 'carneros', 'borregas', 'capones', 'existencia', 'evolución', 'cabezas', 'armar rodeo'],
    updated: UPDATED,
    related: ['ganaderia/cambiar-de-categoria', 'ganaderia/indicadores-ganaderos', 'stock/que-es-el-stock'],
    blocks: [
      p('El **rodeo** ordena tu ganado del stock general por **categoría**. Cada categoría es un recurso de ganado en cabezas, así que sigue funcionando como el resto de Stock: compras, ventas, nacimientos y muertes cambian su existencia.'),

      h2('Las categorías'),
      table(
        ['Especie', 'Categorías'],
        ['**Vacunos**', 'Vacas, Vaquillonas, Novillos, Terneros, Terneras y Toros.'],
        ['**Ovinos**', 'Carneros, Ovejas, Borregas, Capones, Corderos y Corderas.'],
      ),
      p('Puedes cambiar el nombre de cada categoría. Cada una existe una sola vez por campo. Bueyes, novillitos, chivos u otras se siguen cargando como recursos de ganado sin categoría, y esos no cuentan en el rodeo.'),
      note('Vacunos y ovinos son especies aparte: cada una tiene su propio total y nunca se suman.'),

      h2('Cuándo aparece'),
      list(
        'Con el tipo de producción **Ganadería** o **Lechería**, Stock te ofrece el rodeo de vacunos.',
        'Con **Ovina**, el de ovinos.',
        'Con **Mixto**, los dos.',
      ),
      p('El tipo de producción está en Ajustes › Este establecimiento › Datos del establecimiento. Para armar el rodeo necesitas permiso de edición. Cuando el campo ya tiene categorías, la tarjeta **Rodeo** se ve con cualquier rubro y cualquier rol.'),

      h2('Armar el rodeo'),
      steps(
        'En **Stock**, toca **Armar rodeo** en la tarjeta Rodeo.',
        'Revisa la lista de categorías. Puedes cambiar los nombres y elegir cuáles incluir.',
        'Si quieres, escribe la **existencia inicial** de cada una, en cabezas enteras. Queda con la fecha de hoy.',
        'Toca **Crear** para dar de alta las categorías.',
      ),
      tip('Si algo falla a mitad de camino, vuelve a intentar: Ruralit solo crea las categorías que faltan y no duplica las que ya quedaron.'),
      p('Si ya tienes un rodeo armado y te falta alguna categoría, la tarjeta muestra **Agregar categorías**.'),

      h2('Si ya llevabas tu ganado en Stock'),
      p('No hace falta empezar de cero. Abre la edición de tu recurso de ganado en cabezas del stock general y elige su **Categoría del rodeo**. Las categorías que ya usa otro recurso aparecen deshabilitadas.'),
      p('Si al armar el rodeo un nombre coincide con un recurso que ya tienes sin categoría, Ruralit te pide cambiar el nombre o asignarle la categoría desde su edición.'),

      h2('La evolución mes a mes'),
      p('**Evolución** muestra las cabezas de cada categoría al cierre de cada mes de los últimos 12 meses. Cuenta todos los movimientos hasta el último día del mes, también nacimientos, muertes y cambios de categoría. Un mes sin movimientos repite la existencia del anterior.'),
      note('Si Ruralit no puede leer el historial completo, no muestra totales incompletos: te avisa y te ofrece **Reintentar**.'),

      h2('El ganado de los proyectos'),
      p('El rodeo cuenta solo el ganado del **stock general**. Los animales que pertenecen a un proyecto no se suman al rodeo ni a los indicadores ganaderos: el proyecto conserva sus propias cifras.'),

      h2('En los reportes'),
      p('Con Ruralit Pro, el reporte **Stock y recursos** (PDF y CSV) agrupa el ganado por categoría y por especie, con el total de vacunos y el de ovinos.'),
    ],
  },

  {
    slug: 'cambiar-de-categoria',
    category: 'ganaderia',
    title: 'Cambiar de categoría y cargar los kilos',
    summary: 'Pasa cabezas de una categoría a otra sin registrar una compra ni una venta, y anota los kilos en compras, ventas, nacimientos y muertes.',
    keywords: ['cambiar de categoría', 'recategorizar', 'destete', 'recría', 'terneros a novillos', 'kilos', 'kg', 'peso', 'precio por kg', 'kilos por cabeza', 'venta de hacienda', 'entrada inteligente'],
    updated: UPDATED,
    related: ['ganaderia/arma-tu-rodeo', 'ganaderia/indicadores-ganaderos', 'stock/registrar-cambios-de-stock'],
    blocks: [
      p('Los animales crecen y cambian de categoría: los terneros pasan a novillos al destete o en la recría, las terneras a vaquillonas. **Cambiar de categoría** mueve esas cabezas dentro del rodeo sin tocar el dinero.'),

      h2('Cambiar de categoría'),
      steps(
        'En **Stock**, toca **Cambiar de categoría** en la tarjeta Rodeo.',
        'Elige la categoría de origen y la de destino. Las dos tienen que ser de la misma especie.',
        'Escribe cuántas **cabezas** cambian.',
        'Opcional: los **kilos** totales de los animales que cambian, la fecha y una nota (por ejemplo, el lote o el motivo).',
        'Guarda.',
      ),
      p('El cambio queda en el historial de las dos categorías, como una salida y una entrada por cambio de categoría. Se guardan juntas: o quedan las dos o ninguna. El total del rodeo no cambia.'),
      warn('La categoría de origen tiene que tener las cabezas suficientes. Si no alcanzan, Ruralit no guarda el cambio.'),

      h3('Por qué no es una compra ni una venta'),
      p('Ningún animal entra ni sale del campo: solo cambia de categoría. Por eso no registra dinero ni cuenta como compra, venta, nacimiento o muerte en los [indicadores ganaderos](/docs/ganaderia/indicadores-ganaderos).'),

      h2('Kilos en compras, ventas, nacimientos y muertes'),
      p('En un recurso de ganado en cabezas puedes anotar los **kilos** de la operación. Son opcionales y siempre son el total de la operación.'),
      list(
        '**En Stock**: al **Sumar** o **Restar**, elige el **Motivo** (Compra, Nacimiento o Ajuste al sumar; Venta, Muerte o Ajuste al restar) y completa **Kilos**. Los ajustes no llevan kilos.',
        '**En el registro de un ingreso o un gasto**: dentro de **Actualizar stock**, el campo **Kilos (opcional)** aparece cuando el recurso es ganado en cabezas, con el precio por kg estimado.',
        '**En la hoja de stock de Inicio**: Compra, Venta, Nacimiento y Muerte también llevan Kilos.',
      ),
      tip('Puedes escribir «13.500» o «450,5»: se admiten hasta dos decimales.'),

      h2('El precio por kg en el historial'),
      p('Cuando una venta o una compra con kilos está vinculada a su movimiento de dinero, el historial del recurso muestra los kilos, los kilos por cabeza y el precio por kg, por ejemplo «13.500 kg · 450 kg por cabeza · US$ 2,10 por kg». El precio por kg sale de dividir el monto por los kilos, en la moneda del movimiento. No se guarda aparte: si corriges el monto o los kilos, se recalcula.'),

      h2('Con una frase'),
      p('En el registro rápido de Inicio, Ruralit reconoce el peso del ganado en la frase.'),
      phrase('Vendí 30 novillos de 450 kg a 2,10 usd el kilo', [
        ['Tipo', 'Ingreso'],
        ['Monto', 'USD 28.350'],
        ['Stock', 'Venta · −30 cabezas · Novillos'],
        ['Kilos', '13.500 kg'],
      ], '«De 450 kg», «450 kilos promedio» o «450 kg cada uno» son kilos por cabeza. «Con 13.500 kg» o «13.500 kg en total» son el total.'),
      p('Con el precio por kilo («a 2,10 usd el kilo», «por kg» o «/kg») y los kilos, Ruralit calcula el monto total. Como siempre, revisas la vista previa antes de guardar.'),
    ],
  },

  {
    slug: 'indicadores-ganaderos',
    category: 'ganaderia',
    title: 'Indicadores ganaderos',
    summary: 'El grupo «Ganadería» de Balances: resultado por hectárea y por cabeza, mortandad, procreo, kilos vendidos, precio por kg, peso de cada rubro y valor del stock.',
    keywords: ['indicadores ganaderos', 'resultado por hectárea', 'resultado por cabeza', 'mortandad', 'procreo', 'kg vendidos', 'precio promedio por kg', 'peso de cada rubro', 'valor del stock', 'precio de referencia', 'superficie', 'hectáreas', 'existencia promedio'],
    updated: UPDATED,
    related: ['ganaderia/arma-tu-rodeo', 'ganaderia/cambiar-de-categoria', 'balances/leer-el-balance'],
    blocks: [
      p('Cuando tu campo es ganadero y tiene rodeo, **Balances** suma el grupo **Ganadería** con los indicadores básicos del negocio. Usan el mismo período y la misma vista que el resto del tablero (mensual, trimestral o anual, por año civil o ejercicio). Toca el grupo para abrir **Indicadores ganaderos**, con cómo se calcula cada uno, la tabla por categoría y el peso de cada rubro de gasto.'),
      note('Los indicadores ganaderos están en todos los planes.'),

      h2('Los indicadores'),
      table(
        ['Indicador', 'Cómo se calcula'],
        ['**Resultado por hectárea**', 'Resultado del período (ingresos menos gastos) dividido por la superficie del campo.'],
        ['**Resultado por cabeza**', 'Resultado del período dividido por la existencia promedio de la especie. No reparte el resultado entre especies.'],
        ['**Mortandad**', 'Muertes del período sobre la existencia promedio.'],
        ['**Procreo**', 'Nacimientos del período sobre las vacas (u ovejas) al inicio del ejercicio.'],
        ['**Kg vendidos**', 'Suma de los kilos cargados en las ventas de ganado del período.'],
        ['**Precio promedio por kg**', 'Monto de las ventas con kilos dividido por esos kilos, en cada moneda.'],
        ['**Peso de cada rubro de gasto**', 'Gasto de cada rubro sobre el gasto total, comparado con el ejercicio anterior.'],
        ['**Valor del stock**', 'Cabezas al cierre por el precio de referencia de cada categoría, en cada moneda.'],
      ),
      p('La **existencia promedio** es el promedio de las cabezas al inicio del período y al cierre de cada mes transcurrido. Vacunos y ovinos se muestran por separado.'),
      warn('Mortandad y procreo son **tasas simples**: no se anualizan ni usan datos de entore o de tacto. Sirven para seguir la tendencia de tu campo.'),
      p('Los cambios de categoría no cuentan como compras, ventas, nacimientos ni muertes. Y, como el rodeo, los indicadores cuentan solo el ganado del stock general: el de los proyectos queda fuera.'),

      h2('Cada moneda por separado'),
      p('Ruralit no convierte monedas: cada indicador en dinero va en su moneda. El grupo muestra la moneda que elegiste en Balances y te avisa si los datos están en otra.'),

      h2('Si un indicador muestra «—»'),
      p('Falta un dato para calcularlo, y el indicador te dice cuál:'),
      table(
        ['Indicador', 'Qué cargar'],
        ['Resultado por hectárea', 'La **superficie (ha)** del campo en Ajustes › Este establecimiento › Datos del establecimiento. Solo la carga un administrador.'],
        ['Kg vendidos y precio por kg', 'Los **kilos** en las ventas de ganado. El precio por kg necesita además que la venta tenga su monto en Movimientos.'],
        ['Procreo', 'Vacas (u ovejas) en el rodeo al inicio del ejercicio.'],
        ['Valor del stock', 'El **precio de referencia** de cada categoría.'],
        ['Resultado por cabeza y mortandad', 'Cabezas en el rodeo durante el período.'],
      ),

      h2('El precio de referencia'),
      path('Stock', 'Rodeo', 'Precios de referencia'),
      p('Ahí cargas el valor de una cabeza de cada categoría, en una de las monedas del campo. Es un valor tuyo de referencia, no una cotización del mercado. Deja el precio vacío para quitarlo. Para cargarlo necesitas permiso de edición.'),

      h2('En el informe integral'),
      p('Con Ruralit Pro, el **informe integral** de [Reportes](/docs/reportes/tipos-de-reporte) incluye los indicadores ganaderos de cada ejercicio, por especie y por moneda, con todas las categorías y todos los rubros de gasto, en PDF y en CSV.'),
    ],
  },
];
