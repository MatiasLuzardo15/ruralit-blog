import { h2, list, note, p, path, steps, table, tip, warn } from '../blocks.js';

const UPDATED = '2026-12-06';

export const actividadArticles = [
  {
    slug: 'el-historial',
    category: 'actividad',
    title: 'Actividad: todo lo que se registró',
    summary: 'Una sola lista con cada ingreso, gasto, cambio de insumos, evento del rodeo, siembra y cosecha del establecimiento.',
    keywords: ['actividad', 'historial', 'libreta', 'movimientos', 'lista', 'registros', 'quién cargó', 'período', 'todo el historial', 'mis registros'],
    updated: UPDATED,
    related: ['actividad/buscar-y-filtrar', 'actividad/editar-y-eliminar', 'equipo/cambios-del-equipo'],
    blocks: [
      p('**Actividad** es la lista de todo lo que se registró en el establecimiento: el dinero, los insumos, los animales, los potreros y los cultivos. Lo que cargas desde **Nuevo dato**, desde una sección o por importación aparece aquí.'),
      list(
        '**En la computadora**: Actividad está en la barra lateral, arriba de Balances.',
        '**En el celular**: en la barra de abajo. Arriba de la lista, un selector te lleva a **Insumos**, **Animales** y **Potreros**.',
      ),

      h2('Cada registro'),
      p('Cada fila cuenta qué pasó en una frase corta, por ejemplo «Gasto en Sanidad del proyecto Engorde 2026», con su fecha, quién lo cargó y la cifra: el monto en dinero o la cantidad de cabezas o de insumo. La lista se ordena por la fecha del registro.'),
      p('Toca una fila para abrir su **hoja de información**: el detalle completo, la fecha en que se cargó y, según el tipo, accesos como **Ver en Insumos**, **Ver en Animales** o **Ver en Potreros**.'),

      h2('El período'),
      p('El selector de período de la cabecera muestra **Todo** el historial al entrar y siempre indica las fechas reales que estás viendo. Puedes elegir, entre otros, **Hoy**, **Últimos 30 días**, **Este mes**, **Mes anterior**, **Trimestre en curso**, **Ejercicio en curso**, **Desde una fecha** o **Rango de fechas**. Toca **Aplicar** para confirmar o **Restablecer** para volver a Todo.'),

      h2('Las pestañas'),
      table(
        ['Pestaña', 'Qué muestra'],
        ['**Todos**', 'Todo lo registrado en el establecimiento.'],
        ['**Mis registros**', 'Solo lo que cargaste tú.'],
        ['**Cambios del equipo**', 'Quién creó, editó o borró cada registro, con la opción de revertir. Ver [Cambios del equipo](/docs/equipo/cambios-del-equipo).'],
      ),
      note('**Cambios del equipo** aparece para quienes tienen permiso para ver el historial y está incluido en Ruralit Pro.'),

      h2('Recorrer la lista'),
      p('Al pie eliges cuántas filas ver por página: 30, 50 o 100. Si un registro se está guardando, la lista lo avisa y lo muestra en cuanto se confirma.'),
    ],
  },

  {
    slug: 'buscar-y-filtrar',
    category: 'actividad',
    title: 'Buscar y filtrar en Actividad',
    summary: 'Encuentra un registro por texto o monto, o filtra por tipo, categoría, moneda, proyecto, persona, recurso o potrero.',
    keywords: ['buscar', 'filtro', 'filtros', 'encontrar', 'categoría', 'moneda', 'proyecto', 'cargado por', 'recurso', 'potrero', 'monto exacto', 'quitar filtros'],
    updated: UPDATED,
    related: ['actividad/el-historial', 'actividad/exportar-e-imprimir', 'registrar/categorias'],
    blocks: [
      p('Cuando la lista crece, la búsqueda y los filtros te llevan directo al registro que buscas.'),

      h2('La búsqueda'),
      p('Escribe en **Buscar en Actividad**. La búsqueda encuentra el texto del registro, los nombres de categorías, insumos y potreros, la nota, **un monto exacto** y el nombre de quien lo cargó.'),
      tip('Si buscas un monto, escríbelo tal como se cargó: «12500» encuentra los registros de exactamente ese importe.'),

      h2('Los filtros'),
      p('El botón **Filtros** muestra cuántos tienes activos y abre la lista de opciones:'),
      table(
        ['Filtro', 'Opciones'],
        ['**Tipos de registro**', 'Finanzas, Insumos, Animales y Proyectos. Sin marcar ninguno, se muestran todos.'],
        ['**Categoría**', 'Una o varias categorías de ingresos y gastos, con su rubro.'],
        ['**Moneda**', 'Todas las monedas o una en particular.'],
        ['**Proyecto**', 'Todos, Sin proyecto o un proyecto.'],
        ['**Cargado por**', 'Una persona del equipo.'],
        ['**Recurso**', 'Un insumo o una existencia de animales.'],
        ['**Potrero**', 'Un potrero del campo.'],
      ),
      p('Cada filtro activo se ve como un chip debajo de la cabecera: tócalo para quitarlo. Con dos o más, aparece **Quitar filtros** para limpiarlos todos.'),
      note('Algunos filtros acotan el tipo de registro: con una categoría o una moneda la lista muestra solo ingresos y gastos; con un recurso, solo registros de insumos y animales.'),

      h2('Si no aparece nada'),
      p('Si la lista dice «Ningún registro coincide con los filtros», quita algún filtro o amplía el período. Revisa también que estés en el **establecimiento** correcto.'),
    ],
  },

  {
    slug: 'editar-y-eliminar',
    category: 'actividad',
    title: 'Corregir o borrar registros',
    summary: 'Edita un registro desde su menú, bórralo viendo antes qué se va con él, o selecciona varios a la vez.',
    keywords: ['editar', 'corregir', 'modificar', 'borrar', 'eliminar', 'seleccionar', 'varios', 'error', 'stock vinculado', 'deshacer'],
    updated: UPDATED,
    related: ['actividad/el-historial', 'equipo/cambios-del-equipo', 'balances/cerrar-el-ejercicio'],
    blocks: [
      p('Todo registro se puede corregir. Cada fila de Actividad tiene un menú **⋯** con tres opciones: **Ver**, **Editar** y **Borrar**.'),

      h2('Editar un registro'),
      steps(
        'En **Actividad**, abre el menú **⋯** de la fila.',
        'Toca **Editar**. Se abre el mismo formulario con el que se cargó.',
        'Corrige lo que haga falta y toca **Guardar cambios**.',
      ),

      h2('Borrar un registro'),
      p('Elige **Borrar** en el menú de la fila. Antes de confirmar, Ruralit te muestra **qué se borra**: si un ingreso o un gasto actualizó el stock, al borrarlo también se borra ese cambio de insumos o de animales.'),

      h2('Borrar varios a la vez'),
      steps(
        'Toca **Seleccionar**.',
        'Marca los registros, o usa **Seleccionar todo** para marcar la página.',
        'Toca **Borrar** y confirma.',
      ),
      note('La selección funciona dentro de la página que estás viendo.'),

      h2('Cuándo no se puede'),
      list(
        'Si tu rol es **Solo ver**, las opciones de editar y borrar no están disponibles. Ver [Roles y permisos](/docs/equipo/roles-y-permisos).',
        'Si el registro es de otra persona, puede que tu rol solo te deje editar o borrar lo tuyo. El menú te explica el motivo.',
      ),
      warn('Si la fecha del registro cae en un **ejercicio contable cerrado**, hay que reabrirlo antes de cambiarlo. Ver [Cerrar el ejercicio](/docs/balances/cerrar-el-ejercicio).'),
      tip('En Ruralit Pro, cada edición y cada borrado quedan en [Cambios del equipo](/docs/equipo/cambios-del-equipo), donde quien tiene permiso puede revertirlos.'),
    ],
  },

  {
    slug: 'exportar-e-imprimir',
    category: 'actividad',
    title: 'Exportar o imprimir desde Actividad',
    summary: 'Descarga los ingresos y gastos de la lista en CSV o imprímelos en PDF, con el período y los filtros que elegiste.',
    keywords: ['exportar', 'csv', 'excel', 'planilla', 'imprimir', 'pdf', 'descargar', 'contador'],
    updated: UPDATED,
    related: ['actividad/buscar-y-filtrar', 'reportes/tipos-de-reporte', 'planes/gratis-pro-y-equipos'],
    blocks: [
      p('Los botones de exportación de Actividad trabajan sobre lo que estás viendo: primero elige el período y los filtros, después exporta.'),

      h2('CSV o PDF'),
      table(
        ['Botón', 'Qué obtienes'],
        ['**Descargar CSV de ingresos y gastos**', 'Un archivo `.csv` que abres con Excel, Google Sheets o el programa de tu contador.'],
        ['**Imprimir PDF de ingresos y gastos**', 'Una versión lista para imprimir o guardar como PDF. Se abre en una pestaña nueva del navegador.'],
      ),
      note('La exportación incluye los **ingresos y gastos** de la lista. Si el navegador bloquea la pestaña del PDF, permite que Ruralit abra pestañas nuevas.'),

      h2('Con Ruralit Pro'),
      p('En Pro, exportar abre **Reportes** con el mismo período y los mismos filtros, para que elijas entre todos los informes: balance, insumos y animales, proyectos o el informe integral. Ver [Tipos de reporte](/docs/reportes/tipos-de-reporte).'),
    ],
  },
];
