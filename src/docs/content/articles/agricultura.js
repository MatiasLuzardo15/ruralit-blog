import { h2, list, note, p, steps, table, tip } from '../blocks.js';

const UPDATED = '2026-12-06';

export const agriculturaArticles = [
  {
    slug: 'siembra-y-cosecha',
    category: 'agricultura',
    title: 'Registrar una siembra o una cosecha',
    summary: 'Anota qué cultivo, pastura o verdeo hay en cada potrero, desde cuándo y cuándo terminó.',
    keywords: ['siembra', 'sembrar', 'cosecha', 'cosechar', 'cultivo', 'pastura', 'verdeo', 'mezcla', 'pradera', 'chacra', 'fin del cultivo', 'sigue en curso'],
    updated: UPDATED,
    related: ['agricultura/cultivos-del-campo', 'potreros/tus-potreros', 'potreros/el-mapa'],
    blocks: [
      p('Cada potrero puede tener un **cultivo actual**: un cultivo, una pastura o un verdeo. Se carga con una **siembra** y termina con una **cosecha** o fin.'),

      h2('Registrar una siembra'),
      steps(
        'Abre **Nuevo dato › Agricultura › Siembra**, o el **+** de la fila del potrero.',
        'Elige el **potrero**.',
        'Elige el **cultivo**. Para una mezcla, como una pradera, marca varios: hasta seis.',
        'Completa la **fecha de siembra**.',
        'Si ya terminó, carga la fecha de **Cosecha o fin**. Si no, deja marcado **Sigue en curso**.',
        'Guarda.',
      ),
      tip('Si el cultivo no está en la lista, agrégalo ahí mismo con **Otro cultivo**. El primero que elijas da el color del potrero en el mapa.'),

      h2('Registrar una cosecha o el fin'),
      p('**Nuevo dato › Agricultura › Cosecha** cierra el cultivo de un potrero: una cosecha, el fin de un verdeo o la roturación de una pastura. Eliges el potrero y la fecha.'),

      h2('Dónde se ve'),
      list(
        'En la columna **Cultivo** de la lista de potreros.',
        'En la ficha del potrero, con el **historial de cultivos**.',
        'En la capa **Cultivos** del [mapa](/docs/potreros/el-mapa), también en una fecha pasada con **Ver al…**.',
        'En [Actividad](/docs/actividad/el-historial), con el resto de los registros.',
      ),
      note('Un potrero externo no lleva cultivo, y un potrero archivado conserva sus cultivos pero no suma nuevos.'),
    ],
  },

  {
    slug: 'cultivos-del-campo',
    category: 'agricultura',
    title: 'La lista de cultivos del campo',
    summary: 'Los cultivos, pasturas y verdeos que ofrece la siembra: agrega, renombra, archiva o elimina los tuyos.',
    keywords: ['cultivos del campo', 'lista de cultivos', 'catálogo', 'agregar cultivo', 'renombrar', 'archivar cultivo', 'moha', 'sorgo', 'avena', 'raigrás'],
    updated: UPDATED,
    related: ['agricultura/siembra-y-cosecha', 'potreros/tus-potreros'],
    blocks: [
      p('Cada establecimiento tiene su lista de **cultivos del campo**. Es la que aparece al registrar una siembra.'),
      p('Ábrela desde el botón **Cultivos** de la lista de potreros, o desde la sección de cultivo de la ficha de un potrero.'),

      h2('Qué puedes hacer'),
      table(
        ['Acción', 'Qué pasa'],
        ['**Agregar**', 'Escribe el nombre, por ejemplo «Moha», y toca Agregar.'],
        ['**Renombrar**', 'Cambia el nombre en toda la app.'],
        ['**Archivar**', 'Deja de ofrecerse en la siembra, pero los potreros que lo usaron lo conservan. Puedes **Recuperar** cuando quieras.'],
        ['**Eliminar**', 'Quita el cultivo de la lista.'],
      ),
      note('La lista admite hasta 100 cultivos. Si llegas al límite, archiva o elimina alguno para sumar otro. Para editarla necesitas permiso de edición; con **Solo ver** puedes consultarla.'),
    ],
  },
];
