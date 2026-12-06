import { h2, list, note, p, steps, table, tip } from '../blocks.js';

const UPDATED = '2026-12-06';

export const reportesArticles = [
  {
    slug: 'tipos-de-reporte',
    category: 'reportes',
    title: 'Los tipos de reporte',
    summary: 'Movimientos, Balance, Stock y recursos, Proyecto, Informe integral y Ejercicio archivado: qué cuenta cada uno.',
    keywords: ['reporte', 'informe', 'informe integral', 'pdf', 'csv', 'ejercicio archivado', 'balance', 'stock', 'insumos', 'animales', 'proyecto', 'contador', 'banco'],
    updated: UPDATED,
    related: ['reportes/generar-un-reporte', 'planes/gratis-pro-y-equipos'],
    blocks: [
      p('**Reportes** prepara información para compartir (con tu contador, el banco, un socio o la familia) sin alterar los datos originales. Eliges qué historia quieres contar y Ruralit arma el archivo con el establecimiento y los filtros actuales.'),
      h2('Dónde está'),
      list(
        '**En la computadora**: el ícono de **Reportes** en la cabecera.',
        '**En el celular**: **Más › Reportes**.',
      ),
      p('Reportes se abre sobre la sección en la que estás. Desde Actividad, exportar también te lleva a Reportes con el mismo período y los mismos filtros.'),
      note('Reportes está incluido en **Ruralit Pro**. En Gratis el acceso no aparece, pero puedes exportar los ingresos y gastos en CSV o PDF desde [Actividad](/docs/actividad/exportar-e-imprimir).'),

      h2('Los reportes'),
      table(
        ['Reporte', 'Qué muestra', 'Formatos'],
        ['**Movimientos**', 'El detalle de ingresos y gastos de un período.', 'PDF, CSV'],
        ['**Balance**', 'El resultado y la composición financiera del período.', 'PDF, CSV'],
        ['**Stock y recursos**', 'Insumos y animales: existencias y cambios físicos. El ganado va por categoría y por especie.', 'PDF, CSV'],
        ['**Proyecto**', 'El seguimiento financiero de un proyecto.', 'PDF'],
        ['**Informe integral**', 'Una visión completa del establecimiento: dinero, stock, indicadores ganaderos, proyectos e impuestos.', 'PDF, CSV'],
        ['**Ejercicio archivado**', 'Un cierre contable histórico, tal como quedó guardado.', 'PDF, CSV'],
      ),

      h2('Completos, siempre'),
      p('Un reporte de movimientos imprime **todos** los registros que entran en el alcance que elegiste (período, moneda, categoría, proyecto), sin recortes. Los gráficos y rankings pueden destacar lo principal, pero la tabla de detalle siempre está completa. Si Ruralit no puede comprobar que tiene todos los registros, prefiere no generar el archivo antes que entregarte uno incompleto.'),
    ],
  },

  {
    slug: 'generar-un-reporte',
    category: 'reportes',
    title: 'Generar y descargar un reporte',
    summary: 'Elige el reporte, acota período y contenido, activa las secciones opcionales, mira la vista previa y descarga.',
    keywords: ['generar', 'descargar', 'exportar', 'período personalizado', 'filtros', 'vista previa', 'notas', 'análisis', 'pdf', 'csv'],
    updated: UPDATED,
    related: ['reportes/tipos-de-reporte', 'balances/cerrar-el-ejercicio'],
    blocks: [
      steps(
        '**Elige el reporte** en la lista lateral (en el celular, en el selector de arriba). Los campos se adaptan al reporte elegido.',
        '**Acota período y contenido**: período, tipo de movimiento, categoría, proyecto y moneda. Solo aparecen los campos que corresponden.',
        '**Elige detalle y formato**: activa las secciones opcionales (notas, análisis) y elige PDF o CSV.',
        'Revisa la **vista previa** con los números principales.',
        '**Descarga**. El botón final valida la configuración y prepara el archivo.',
      ),

      h2('Períodos'),
      list(
        '**Mensual**: un mes.',
        '**Trimestral**: un trimestre.',
        '**Anual**: un año.',
        '**Personalizado**: cualquier rango entre dos fechas.',
      ),
      tip('El CSV abre en Excel o Google Sheets; el PDF está pensado para imprimir o mandar por correo o WhatsApp.'),
    ],
  },
];
