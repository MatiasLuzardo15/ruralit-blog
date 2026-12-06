import { h2, h3, list, note, p, path, steps, table, tip, warn } from '../blocks.js';

const UPDATED = '2026-12-06';

export const animalesArticles = [
  {
    slug: 'arma-tu-rodeo',
    category: 'animales',
    title: 'Arma tu rodeo',
    summary: 'Lleva las cabezas por categoría, cada especie con su total, y mira cómo cambian mes a mes.',
    keywords: ['rodeo', 'hacienda', 'animales', 'categoría', 'existencia', 'vacas', 'vaquillonas', 'novillos', 'terneros', 'toros', 'ovinos', 'ovejas', 'corderos', 'armar rodeo', 'fecha de inicio', 'evolución', 'agregar animales'],
    updated: UPDATED,
    related: ['animales/eventos-del-rodeo', 'animales/ug-y-carga', 'animales/indicadores-ganaderos'],
    blocks: [
      p('En **Animales** llevas el rodeo: las cabezas de cada categoría, con vacunos y ovinos por separado, y cómo cambian mes a mes. Arriba ves las **UG totales**, la **carga (UG/ha)** y los **movimientos del período**.'),
      list(
        '**En la computadora**: Animales está en la barra lateral, dentro de «Gestión».',
        '**En el celular**: en Actividad, elige **Animales** con el selector de arriba.',
      ),

      h2('Las categorías'),
      table(
        ['Especie', 'Categorías'],
        ['**Vacunos**', 'Vacas, Vaquillonas, Novillos, Terneros, Terneras y Toros.'],
        ['**Ovinos**', 'Carneros, Ovejas, Borregas, Capones, Corderos y Corderas.'],
      ),
      p('Puedes sumar especies y categorías propias, y desactivar las que no usas, en **Ajustes › Categorías del rodeo**. Una categoría propia necesita su valor de UG y no recibe nacimientos ni se desteta.'),
      note('Cada especie lleva su propio total de cabezas: vacunos y ovinos nunca se suman. Las UG sí las suman, porque llevan todo a una misma medida. Ver [UG y carga](/docs/animales/ug-y-carga).'),

      h2('Armar el rodeo'),
      steps(
        'En **Animales**, toca **Armar rodeo**.',
        'Elige la **fecha de inicio del rodeo**: las cabezas que cargues son las que había ese día.',
        'Escribe las cabezas de cada categoría. Deja en **No incluir** las que no tienes.',
        'Guarda. Cada fila entra al rodeo con su categoría y sus cabezas a la fecha de inicio.',
      ),
      tip('Si algo falla a mitad de camino, vuelve a intentar: Ruralit solo crea lo que falta y no duplica lo que ya quedó.'),
      p('Para armar el rodeo necesitas permiso de edición. Si tu rol es **Solo ver**, pídele a quien administra el campo que lo arme.'),

      h2('Agregar animales después'),
      p('Con el rodeo armado, **Agregar animales** (en Animales o en **Nuevo dato › Animales**) te pregunta **¿Cómo llegaron?**, porque cada entrada queda con su causa:'),
      table(
        ['Opción', 'Qué registra'],
        ['**Compra**', 'Abre el gasto con **Actualizar stock**, para registrar el dinero y las cabezas juntos.'],
        ['**Nacimiento**', 'Crías que nacieron en el campo.'],
        ['**Estaban desde el inicio**', 'Animales que ya tenías al armar el rodeo: entran con la fecha de inicio.'],
        ['**Crear sin cabezas**', 'La existencia queda en 0 para cargarla después.'],
      ),

      h2('Existencias con nombre propio'),
      p('Una categoría puede tener varias **existencias**, cada una con su nombre, por ejemplo «Vaquillonas de primera cría». Usa **Con otro nombre** al agregarlas. Los indicadores, la evolución y los precios las suman por categoría.'),

      h2('Sin categoría y en proyectos'),
      list(
        '**Sin categoría**: ganado en cabezas que todavía no tiene categoría. No suma al rodeo, a las UG ni a los indicadores hasta que le asignes una con **Asignar categoría**.',
        '**En proyectos**: los animales de un proyecto. No suman al rodeo ni a las UG, y se editan desde el proyecto, en Balances › Proyectos.',
      ),
      tip('Si cargaste animales como insumo, ábrelos en **Insumos** y elige **Pasar al rodeo**. Ver [Agregar un insumo](/docs/insumos/agregar-un-insumo).'),

      h2('La evolución mes a mes'),
      p('**Evolución** muestra las cabezas de cada categoría al cierre de cada mes de los últimos 12 meses. Cuenta todos los movimientos hasta el último día del mes, también nacimientos, muertes y cambios de categoría. Un mes sin movimientos repite la existencia del anterior.'),
      note('Si Ruralit no puede leer el historial completo, no muestra totales incompletos: te avisa y te ofrece **Reintentar**.'),
    ],
  },

  {
    slug: 'eventos-del-rodeo',
    category: 'animales',
    title: 'Nacimientos, muertes, consumo, destete y recuento',
    summary: 'Cada evento del rodeo tiene su propio registro, con su causa o destino, y puede cargar varias existencias a la vez.',
    keywords: ['nacimiento', 'muerte', 'pérdida', 'mortandad', 'abigeato', 'extravío', 'consumo', 'faena', 'donación', 'destete', 'recuento', 'contar animales', 'evento'],
    updated: UPDATED,
    related: ['animales/arma-tu-rodeo', 'animales/compra-y-venta', 'animales/indicadores-ganaderos'],
    blocks: [
      p('Los animales que nacen, mueren, se consumen o se destetan se registran cada uno con su evento. Ábrelos desde **Nuevo dato › Animales**, desde el menú **Registrar** del rodeo o desde el menú de una existencia, que ya la deja elegida.'),

      h2('Los eventos'),
      table(
        ['Evento', 'Qué pide'],
        ['**Nacimiento**', 'Las crías que nacieron. Solo se ofrece en las categorías de crías.'],
        ['**Muerte o pérdida**', 'La causa: Enfermedad, Parto, Accidente, Clima, Predadores, Desconocida u Otra. También Abigeato y Extravío.'],
        ['**Consumo**', 'El destino: Consumo del establecimiento, Personal, Donación u Otro.'],
        ['**Destete**', 'Las crías que se destetan y a qué existencia pasan, de la misma categoría. Por ejemplo, de «Terneros al pie» a «Terneros destetados».'],
        ['**Recuento**', 'Las cabezas contadas de una existencia, con su motivo.'],
      ),
      p('Cada registro puede cargar varias existencias a la vez: deja vacías las que no cambian. Según el evento, también puedes anotar los **kilos**, que son el total de los animales de cada fila. Se guardan todas o ninguna. Al final completas la fecha y, si quieres, una nota.'),
      note('**Abigeato** y **extravío** son pérdidas: los animales salen del rodeo, pero no cuentan en la mortandad de los [indicadores ganaderos](/docs/animales/indicadores-ganaderos).'),

      h2('El recuento'),
      p('Cuando cuentas los animales y el número no coincide con Ruralit, usa **Recuento**. Escribe las **cabezas contadas**, la fecha y el motivo: **Diferencia de recuento**, **Error de carga** u **Otro**. Ruralit guarda la diferencia con el stock a esa fecha. Si coincide, no hay nada que ajustar.'),

      h2('Salidas que no alcanzan'),
      warn('Ruralit no guarda una salida mayor que las cabezas que hay en la existencia. Si te falta stock, revisa si quedó sin cargar una compra o un nacimiento, o haz un recuento con el total real.'),

      h2('Corregir un evento'),
      p('Los eventos se corrigen desde [Actividad](/docs/actividad/editar-y-eliminar), con el menú **⋯** de la fila. Un recuento se edita como la diferencia que guardó.'),
    ],
  },

  {
    slug: 'compra-y-venta',
    category: 'animales',
    title: 'Comprar o vender animales',
    summary: 'Una compra o una venta registra el dinero y las cabezas a la vez, con los kilos y el potrero.',
    keywords: ['compra', 'venta', 'vender novillos', 'comprar terneros', 'kilos', 'kg', 'peso', 'precio por kg', 'remate', 'consignatario', 'actualizar stock'],
    updated: UPDATED,
    related: ['registrar/ingresos-y-gastos', 'animales/eventos-del-rodeo', 'animales/indicadores-ganaderos'],
    blocks: [
      p('Una compra es un **gasto** y una venta es un **ingreso** que además cambian el rodeo. Por eso se registran con el formulario de dinero y la opción **Actualizar stock**.'),

      h2('Desde Animales'),
      p('En el menú de una existencia, **Compra** y **Venta** abren el gasto o el ingreso con esa existencia ya elegida. También puedes llegar desde **Nuevo dato › Animales › Movimiento de animales**.'),

      h2('Qué se completa'),
      table(
        ['Campo', 'Qué va'],
        ['**Monto, moneda y categoría**', 'Como en cualquier ingreso o gasto. Ver [Registrar un ingreso o un gasto](/docs/registrar/ingresos-y-gastos).'],
        ['**Cabezas**', 'Cuántos animales entran o salen.'],
        ['**Kilos**', 'Opcional: el total de los animales, no el promedio.'],
        ['**Potrero**', 'De cuál salen en una venta o a cuál entran en una compra.'],
      ),
      tip('Puedes escribir «13.500» o «450,5»: se admiten hasta dos decimales.'),

      h2('El precio por kilo'),
      p('Con los kilos cargados, el historial de la existencia muestra los kilos por cabeza y el precio por kg, por ejemplo «13.500 kg · 450 kg por cabeza · US$ 2,10 por kg». El precio por kg sale de dividir el monto por los kilos, en la moneda del registro. Si corriges el monto o los kilos, se recalcula.'),
      note('Los kilos de las ventas alimentan **Kg vendidos** y **Precio promedio por kg** en los [indicadores ganaderos](/docs/animales/indicadores-ganaderos).'),
    ],
  },

  {
    slug: 'cambiar-de-categoria',
    category: 'animales',
    title: 'Cambiar de categoría',
    summary: 'Pasa cabezas de una existencia a otra de la misma especie sin registrar una compra ni una venta.',
    keywords: ['cambiar de categoría', 'recategorizar', 'recría', 'terneros a novillos', 'terneras a vaquillonas', 'kilos', 'pasar de categoría'],
    updated: UPDATED,
    related: ['animales/arma-tu-rodeo', 'animales/eventos-del-rodeo', 'animales/indicadores-ganaderos'],
    blocks: [
      p('Los animales crecen y cambian de categoría: los terneros pasan a novillos, las terneras a vaquillonas. **Cambiar de categoría** mueve esas cabezas dentro del rodeo sin tocar el dinero. El total no cambia.'),

      h2('Cómo se hace'),
      steps(
        'En **Animales**, toca **Cambiar de categoría**, o búscalo en **Nuevo dato › Animales**.',
        'Elige la existencia de origen y la de destino. Las dos tienen que ser de la misma especie.',
        'Escribe cuántas **cabezas** cambian.',
        'Opcional: los **kilos** totales de los animales que cambian, la fecha y una nota, por ejemplo el lote o el motivo.',
        'Guarda.',
      ),
      p('El cambio queda en el historial de las dos existencias, como una salida y una entrada por cambio de categoría. Se guardan juntas: o quedan las dos o ninguna.'),
      warn('La existencia de origen tiene que tener las cabezas suficientes. Si no alcanzan, Ruralit no guarda el cambio.'),

      h3('Por qué no es una compra ni una venta'),
      p('Ningún animal entra ni sale del campo: solo cambia de categoría. Por eso no registra dinero ni cuenta como compra, venta, nacimiento o muerte en los [indicadores ganaderos](/docs/animales/indicadores-ganaderos).'),

      h2('Corregirlo'),
      p('Desde Actividad puedes editar un cambio de categoría: cambias las cabezas, los kilos, la fecha o la nota. El origen y el destino no cambian; si te equivocaste de existencia, bórralo y regístralo de nuevo.'),
    ],
  },

  {
    slug: 'ug-y-carga',
    category: 'animales',
    title: 'UG y carga por hectárea',
    summary: 'El equivalente vaca de tu rodeo, la carga sobre la superficie del campo y de dónde sale el valor de cada categoría.',
    keywords: ['ug', 'unidad ganadera', 'equivalente vaca', 'carga', 'ug/ha', 'carga animal', 'superficie', 'hectáreas', 'valores de referencia', 'categorías del rodeo'],
    updated: UPDATED,
    related: ['animales/arma-tu-rodeo', 'potreros/rotacion-y-metricas', 'animales/indicadores-ganaderos'],
    blocks: [
      p('La **UG** (unidad ganadera, o equivalente vaca) lleva animales distintos a una misma medida: **1 UG es una vaca de cría adulta que gesta y desteta un ternero**. Cada categoría vale una cantidad de UG por cabeza. Por eso las UG sí suman vacunos y ovinos.'),

      h2('En Animales'),
      table(
        ['Cifra', 'Qué es'],
        ['**UG totales**', 'Las cabezas de cada categoría del rodeo por su valor de UG.'],
        ['**Carga (UG/ha)**', 'Las UG totales sobre la superficie del campo.'],
      ),
      p('Toca cualquiera de las dos para ver el detalle por categoría o existencia y qué valor usa cada una.'),
      note('Para ver la carga, carga la superficie del campo en **Ajustes › Datos del establecimiento**. La carga usa la superficie total, no solo la de pastoreo.'),

      h2('De dónde sale el valor de cada categoría'),
      list(
        '**Valores de referencia**: Ruralit trae un valor de referencia para cada categoría.',
        '**Con valores del campo**: puedes poner tus propios valores en **Ajustes › Categorías del rodeo**.',
        '**Valor propio de una existencia**: desde el detalle de UG, tocando su valor. Pisa el de su categoría en este campo.',
      ),
      path('Ajustes', 'Este establecimiento', 'Categorías del rodeo'),
      p('Ahí ves las categorías activas, su equivalente vaca y las opciones rápidas de UG. Solo quienes pueden editar el establecimiento cambian estos valores.'),

      h2('En los potreros'),
      p('Cuando ubicas los animales en sus potreros, cada potrero muestra su propia carga en UG/ha. Ver [Rotación y métricas](/docs/potreros/rotacion-y-metricas).'),
    ],
  },

  {
    slug: 'indicadores-ganaderos',
    category: 'animales',
    title: 'Indicadores ganaderos',
    summary: 'El grupo «Ganadería» de Balances: UG y carga promedio, resultado por hectárea y por cabeza, mortandad, procreo, destete, kilos vendidos y valor del stock.',
    keywords: ['indicadores ganaderos', 'resultado por hectárea', 'resultado por cabeza', 'mortandad', 'procreo', 'destete', 'kg vendidos', 'precio promedio por kg', 'valor del stock', 'precio de referencia', 'ug promedio', 'carga promedio', 'existencia promedio'],
    updated: UPDATED,
    related: ['animales/arma-tu-rodeo', 'animales/ug-y-carga', 'balances/leer-el-balance'],
    blocks: [
      p('Cuando tu campo tiene rodeo, **Balances** suma el grupo **Ganadería** con los indicadores básicos del negocio. Usan el mismo período que el resto de Balances. Cada indicador explica cómo se calcula.'),
      note('Los indicadores ganaderos están en todos los planes. Cuentan solo el ganado del stock general: el de los proyectos queda fuera.'),

      h2('Los indicadores'),
      table(
        ['Indicador', 'Cómo se calcula'],
        ['**UG promedio**', 'El equivalente vaca promedio del período.'],
        ['**Carga promedio**', 'La UG promedio dividida por la superficie del campo.'],
        ['**Resultado por hectárea**', 'Resultado del período (ingresos menos gastos) dividido por la superficie del campo.'],
        ['**Resultado por cabeza**', 'Resultado del período dividido por la existencia promedio de la especie.'],
        ['**Mortandad**', 'Muertes del período sobre la existencia promedio. Abigeato y extravío no entran.'],
        ['**Procreo**', 'Nacimientos del período sobre las vacas (u ovejas) al inicio del ejercicio.'],
        ['**% de destete**', 'Crías destetadas en el período sobre las vacas (u ovejas) al inicio del ejercicio.'],
        ['**Kg vendidos**', 'Suma de los kilos cargados en las ventas de ganado del período.'],
        ['**Precio promedio por kg**', 'Monto de las ventas con kilos dividido por esos kilos, en cada moneda.'],
        ['**Valor del stock**', 'Cabezas al cierre por el precio de referencia de cada categoría, en cada moneda.'],
      ),
      p('La **existencia promedio** es el promedio de las cabezas al inicio del período y al cierre de cada mes transcurrido. Vacunos y ovinos se muestran por separado.'),
      warn('Mortandad, procreo y destete son **tasas simples**: no se anualizan ni usan datos de entore o de tacto. Sirven para seguir la tendencia de tu campo.'),

      h2('Si un indicador muestra «—»'),
      p('Falta un dato para calcularlo, y el indicador te dice cuál:'),
      table(
        ['Indicador', 'Qué cargar'],
        ['Resultado por hectárea y carga', 'La **superficie** del campo en Ajustes › Datos del establecimiento.'],
        ['Kg vendidos y precio por kg', 'Los **kilos** en las ventas de ganado, registradas como ingreso.'],
        ['Procreo y destete', 'Vacas (u ovejas) en el rodeo al inicio del ejercicio, y los nacimientos o destetes del período.'],
        ['Valor del stock', 'El **precio de referencia** de cada categoría.'],
      ),

      h2('El precio de referencia'),
      path('Animales', 'Precios de referencia'),
      p('Ahí cargas el valor de una cabeza de cada categoría, en una de las monedas del campo. Es un valor tuyo de referencia, no una cotización del mercado. Deja el precio vacío para quitarlo.'),

      h2('En el informe integral'),
      p('Con Ruralit Pro, el **informe integral** de [Reportes](/docs/reportes/tipos-de-reporte) incluye los indicadores ganaderos de cada ejercicio, por especie y por moneda.'),
    ],
  },
];
