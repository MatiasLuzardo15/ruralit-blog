import { flow, h2, list, node, note, p, path, steps, table, tip, warn } from '../blocks.js';

const UPDATED = '2026-12-06';

export const insumosArticles = [
  {
    slug: 'que-son-los-insumos',
    category: 'insumos',
    title: 'Qué son los insumos y cómo se cuentan',
    summary: 'Lo que guardas, usas y produces en el campo, con su unidad y su saldo, separado del dinero y de los animales.',
    keywords: ['insumos', 'inventario', 'stock', 'existencias', 'saldo', 'ración', 'fertilizante', 'semilla', 'vacuna', 'gasoil', 'unidad', 'proyectos'],
    updated: UPDATED,
    related: ['insumos/agregar-un-insumo', 'insumos/cambios-de-stock', 'insumos/stock-minimo-y-alertas'],
    blocks: [
      p('**Insumos** es lo que guardas, usas y produces en el campo: ración, semillas, fertilizantes, vacunas, gasoil, fardos o lo que quieras contar. Cada insumo tiene su unidad y su saldo, y es independiente del dinero.'),
      p('Los animales no van aquí: se cuentan por categoría en [Animales](/docs/animales/arma-tu-rodeo).'),
      list(
        '**En la computadora**: Insumos está en la barra lateral, dentro de «Gestión».',
        '**En el celular**: en Actividad, elige **Insumos** con el selector de arriba.',
      ),

      h2('El resumen'),
      table(
        ['Tarjeta', 'Qué muestra'],
        ['**Insumos con stock**', 'Cuántos insumos tienen saldo.'],
        ['**Cambios del período**', 'Las entradas y salidas del período elegido.'],
        ['**Bajo el mínimo**', 'Cuántos están por debajo de su stock mínimo. Tócala para ver cuáles necesitan reposición.'],
        ['**Mayor cambio del período**', 'El insumo que más se movió.'],
      ),
      p('Debajo está la tabla de insumos, con búsqueda por nombre, tipo o unidad y filtros de **Alcance** y **Estado**. Puedes descargarla en CSV o imprimirla en PDF.'),

      h2('Cómo se calcula el saldo'),
      p('El saldo de un insumo es la suma de sus **entradas** menos la suma de sus **salidas**. No se escribe a mano: se recalcula con cada cambio que registras.'),
      flow(
        'Ejemplo de un insumo a lo largo de un mes.',
        node('stock', 'Stock inicial', '+40 bolsas'),
        node('stock', 'Ingreso', '+60 bolsas'),
        node('stock', 'Uso', '−35 bolsas'),
        node('chart', 'Saldo', '65 bolsas'),
      ),

      h2('Del campo o de un proyecto'),
      p('Un insumo puede ser del **stock general** del campo o de un **proyecto**. El filtro **Alcance** te deja ver unos, otros o todos.'),
      note('Los insumos de un proyecto se editan desde la hoja de ese proyecto, en **Balances › Proyectos**.'),
    ],
  },

  {
    slug: 'agregar-un-insumo',
    category: 'insumos',
    title: 'Agregar un insumo',
    summary: 'Nombre, unidad, stock inicial y stock mínimo: lo necesario para empezar a contar un insumo.',
    keywords: ['nuevo insumo', 'crear insumo', 'agregar recurso', 'stock inicial', 'grupo', 'clase', 'ícono', 'pasar al rodeo', 'quitar insumo'],
    updated: UPDATED,
    related: ['insumos/que-son-los-insumos', 'insumos/stock-minimo-y-alertas', 'importar/importar-desde-excel'],
    blocks: [
      steps(
        'Abre **Nuevo dato › Insumos › Nuevo insumo**, o el botón de agregar de la pantalla Insumos.',
        'Escribe el **nombre**, por ejemplo «Ración 18%».',
        'Elige la **unidad** y, si quieres, el grupo, la clase (Semilla, Fertilizante, Fitosanitario, Vacuna, Antiparasitario o Medicamento) y el ícono.',
        'Carga el **stock inicial**: lo que tienes hoy. Los cambios siguientes se registran como movimientos.',
        'Opcional: un **stock mínimo** para que te avisemos cuando quede por debajo.',
        'Guarda.',
      ),
      tip('Si ya existe un insumo con ese nombre en el stock general, Ruralit no crea uno duplicado.'),

      h2('Cargar muchos de una vez'),
      p('Si tienes el inventario en una planilla, impórtalo con **Nuevo dato › Importar datos › Excel de stock**. Ver [Importar desde Excel](/docs/importar/importar-desde-excel).'),

      h2('Si cargaste animales como insumo'),
      p('Abre la ficha del insumo y elige **Pasar al rodeo**. Eliges la categoría y si entra como existencia nueva o se suma a una que ya tienes. Su historial pasa a contarse en cabezas.'),
      warn('**Pasar al rodeo** no se puede deshacer desde la app. Solo pasan insumos del stock general que se cuentan por unidades enteras y sin saldo negativo.'),

      h2('Editar o quitar un insumo'),
      p('Desde la ficha del insumo, en **Datos del recurso**, cambias el nombre, la unidad, el grupo o el ícono. También puedes quitarlo del stock; Ruralit te pide confirmar antes.'),
    ],
  },

  {
    slug: 'cambios-de-stock',
    category: 'insumos',
    title: 'Ingresos, usos y recuentos de insumos',
    summary: 'Registra lo que entra, lo que se usa y lo que contaste, con o sin dinero.',
    keywords: ['cambio de stock', 'ingreso', 'entrada', 'uso', 'consumo', 'salida', 'recuento', 'contar', 'compra', 'venta', 'actualizar stock', 'historial del insumo', 'stock negativo'],
    updated: UPDATED,
    related: ['insumos/que-son-los-insumos', 'registrar/ingresos-y-gastos', 'actividad/editar-y-eliminar'],
    blocks: [
      p('Cada vez que algo entra o sale, registras un cambio en el insumo y el saldo se actualiza solo. Desde el menú **⋯** de la fila o desde la ficha del insumo tienes tres accesos. También están en **Nuevo dato › Insumos › Cambio de stock**.'),

      h2('Los cambios'),
      table(
        ['Cambio', 'Qué registra'],
        ['**Ingreso**', 'Lo que entra al stock. Eliges **Con gasto** (registra el gasto y el stock se actualiza con él) o **Sin gasto** (solo entra al stock, sin dinero).'],
        ['**Uso**', 'Lo que se usó, con una nota opcional: lote, potrero o para qué se usó.'],
        ['**Recuento**', 'La cantidad contada. Ruralit guarda la diferencia con el stock a esa fecha, con su motivo: Diferencia de recuento, Error de carga u Otro.'],
      ),

      h2('Comprar o vender con dinero'),
      p('Una compra o una venta con dinero es un gasto o un ingreso con **Actualizar stock**: un solo registro mueve el dinero y el insumo. Ver [Registrar un ingreso o un gasto](/docs/registrar/ingresos-y-gastos).'),

      h2('El historial de un insumo'),
      p('La ficha muestra el **stock actual** y los **Últimos cambios**, cada uno con su causa. Para corregir o borrar un cambio, búscalo en [Actividad](/docs/actividad/editar-y-eliminar).'),

      h2('Salidas que no alcanzan'),
      warn('Ruralit no guarda una salida mayor que el stock disponible. Si un insumo quedó en negativo de antes, registra lo que falta con su causa o haz un recuento con el total real; mientras tanto no se le puede restar.'),
    ],
  },

  {
    slug: 'stock-minimo-y-alertas',
    category: 'insumos',
    title: 'Stock mínimo y alertas de stock bajo',
    summary: 'Define lo mínimo que necesitas de cada insumo y entérate antes de que falte.',
    keywords: ['stock mínimo', 'mínimo', 'alerta', 'stock bajo', 'faltante', 'aviso', 'correo', 'reposición', 'bajo el mínimo'],
    updated: UPDATED,
    related: ['insumos/agregar-un-insumo', 'ajustes/notificaciones', 'planes/gratis-pro-y-equipos'],
    blocks: [
      p('El **stock mínimo** es la cantidad por debajo de la cual un insumo empieza a preocuparte: la ración para la próxima semana, el gasoil para la cosecha, las dosis de vacuna.'),

      h2('Configurarlo'),
      steps(
        'Abre la ficha del insumo.',
        'En **Stock mínimo**, activa **Avisar cuando el stock esté bajo** y escribe la cantidad.',
        'Toca **Guardar mínimo**.',
      ),
      p('También puedes cargarlo al crear el insumo.'),

      h2('Los estados'),
      table(
        ['Estado', 'Qué significa'],
        ['**Sobre el mínimo**', 'Hay más que el mínimo.'],
        ['**Bajo el mínimo**', 'Está por debajo del mínimo que definiste.'],
        ['**Sin mínimo**', 'El insumo no tiene un mínimo configurado.'],
      ),
      p('La tarjeta **Bajo el mínimo** del resumen te muestra cuántos insumos necesitan reposición.'),

      h2('Alertas por correo'),
      path('Ajustes', 'Mi cuenta', 'Notificaciones', 'Alertas de stock bajo'),
      p('Con esta alerta activada, recibes un correo cuando un insumo baja de su stock mínimo. Si son varios, llega un solo correo.'),
      note('Las alertas de stock bajo por correo están incluidas en Ruralit Pro. Los estados en pantalla están en todos los planes.'),
    ],
  },
];
