import { h2, list, note, p, steps, table, tip, warn } from '../blocks.js';

const UPDATED = '2026-12-06';

export const potrerosArticles = [
  {
    slug: 'tus-potreros',
    category: 'potreros',
    title: 'Tus potreros',
    summary: 'Carga los potreros del campo con su uso y su superficie, y ve de un vistazo dónde hay animales y cuáles descansan.',
    keywords: ['potreros', 'potrero', 'chacra', 'parcela', 'lote', 'uso', 'superficie', 'código', 'archivar', 'fuera del campo', 'pastoreo externo', 'campo natural', 'pradera', 'verdeo'],
    updated: UPDATED,
    related: ['potreros/ubicar-animales', 'potreros/el-mapa', 'agricultura/siembra-y-cosecha'],
    blocks: [
      p('**Potreros** reúne los potreros del campo, su uso y su superficie, y te muestra dónde están los animales hoy. Tiene tres vistas: **Mapa**, **Lista** y **Rotación**.'),
      list(
        '**En la computadora**: Potreros está en la barra lateral, dentro de «Gestión».',
        '**En el celular**: en Actividad, elige **Potreros** con el selector de arriba.',
      ),
      note('La **Lista** y la **Rotación** están en todos los planes. El **Mapa** es de Ruralit Pro: en Gratis sigues usando la lista con todos sus datos y sus animales.'),

      h2('Crear un potrero'),
      steps(
        'En **Potreros**, toca **Nuevo potrero**.',
        'Escribe el **nombre**, por ejemplo «Bajo del arroyo».',
        'Opcional: un **código** corto (P5), el **uso**, la **superficie declarada** en hectáreas y una nota.',
        'Si quieres, carga los **animales hoy** del potrero, o elige **Ubicar después**.',
        'Toca **Crear potrero**.',
      ),
      p('Los usos posibles son Campo natural, Campo natural mejorado, Pradera, Verdeo, Cultivo, Rastrojo, Monte, Bajo y Otro. Un potrero con uso **Cultivo** cuenta como **chacra**.'),
      tip('Si tu ganado pastorea en un campo de otro dueño, marca **Pastoreo fuera del campo** al crear el potrero. Aparece aparte, en **Fuera del campo**, y no entra en la carga de tu campo.'),

      h2('La lista'),
      p('Arriba ves cuántos potreros tienen animales, la **carga promedio** y los animales **sin ubicar**. Cada fila muestra:'),
      table(
        ['Columna', 'Qué indica'],
        ['**Potrero**', 'El nombre, la superficie y la carga en UG/ha.'],
        ['**Código y uso**', 'Los datos que cargaste.'],
        ['**Animales**', 'Las cabezas y cuántos días llevan, como «120 (12 días)», o los días de descanso, como «18 días de descanso».'],
        ['**Cultivo**', 'El cultivo, la pastura o el verdeo actual.'],
        ['**Superficie declarada**', 'La que cargaste, que puede diferir de la del dibujo en el mapa.'],
      ),
      p('Puedes buscar por nombre o código y filtrar por **Estado** (En uso, Archivados o Todos) y por **Tipo** (Todos, Ganaderos o Chacras).'),

      h2('La ficha del potrero'),
      p('Toca un potrero para abrir su ficha: la **ocupación** de hoy (con animales o en descanso), las **métricas**, las **ocupaciones** del período y el **cultivo** actual con su historial. Ver [Rotación y métricas](/docs/potreros/rotacion-y-metricas).'),

      h2('Archivar o eliminar'),
      list(
        '**Archivar**: el potrero deja de aparecer al cargar datos, pero se conserva su historial. Puedes recuperarlo cuando quieras.',
        '**Eliminar**: el potrero deja de aparecer en Potreros. Úsalo solo si lo cargaste por error.',
      ),
      note('Para crear, editar o archivar potreros necesitas permiso de edición en el establecimiento.'),
    ],
  },

  {
    slug: 'ubicar-animales',
    category: 'potreros',
    title: 'Ubicar animales y cambiarlos de potrero',
    summary: 'Indica cuántos animales hay en cada potrero y registra los pasajes de un potrero a otro.',
    keywords: ['ubicar animales', 'cambio de potrero', 'mover animales', 'pasar de potrero', 'sin ubicar', 'ocupación', 'pastoreo', 'rotar', 'mover todos'],
    updated: UPDATED,
    related: ['potreros/tus-potreros', 'potreros/rotacion-y-metricas', 'animales/arma-tu-rodeo'],
    blocks: [
      p('El rodeo dice cuántos animales tienes; los potreros dicen **dónde están**. Los animales que todavía no están en ningún potrero aparecen como **Sin ubicar**.'),

      h2('Ubicar animales'),
      p('**Ubicar animales** indica cuántos animales de cada categoría quedan en un potrero. La diferencia sale de Sin ubicar, o vuelve allí si son menos.'),
      steps(
        'Desde el **+** de la fila del potrero, su ficha o **Nuevo dato › Animales**, elige **Ubicar animales**.',
        'Elige el potrero.',
        'Carga las filas de **Categoría**, **Cantidad** y, si quieres, **Peso promedio (kg)**.',
        'Revisa la vista previa y guarda.',
      ),

      h2('Cambio de potrero'),
      p('**Cambio de potrero** registra animales que pasan de un potrero a otro, en la fecha que elijas. Con **Mover todos** cargas de una vez todo lo que hay en el potrero de origen.'),
      warn('Un cambio de potrero no se edita. Si te equivocas, bórralo desde [Actividad](/docs/actividad/editar-y-eliminar) y regístralo de nuevo.'),

      h2('Compras, ventas y nacimientos'),
      p('Las entradas y salidas del rodeo también llevan potrero: una compra dice a qué potrero entran los animales y una venta, de cuál salen. Ver [Comprar o vender animales](/docs/animales/compra-y-venta).'),
    ],
  },

  {
    slug: 'el-mapa',
    category: 'potreros',
    title: 'El mapa de potreros',
    summary: 'Dibuja los potreros sobre la imagen satelital, marca aguadas e instalaciones e importa tus archivos KML, KMZ o GeoJSON.',
    keywords: ['mapa', 'satélite', 'dibujar', 'kml', 'kmz', 'geojson', 'google earth', 'límite del campo', 'agua', 'aguada', 'bebedero', 'tajamar', 'instalaciones', 'galpón', 'portera', 'capas'],
    updated: UPDATED,
    related: ['potreros/tus-potreros', 'agricultura/siembra-y-cosecha', 'planes/gratis-pro-y-equipos'],
    blocks: [
      p('El **Mapa** muestra los potreros sobre una imagen satelital del campo, con sus animales y sus cultivos. Es parte de Ruralit Pro.'),

      h2('Agregar al mapa'),
      p('El botón **Agregar al mapa** ofrece:'),
      table(
        ['Opción', 'Qué haces'],
        ['**Potrero**', 'Dibujas el contorno de un potrero. Ruralit calcula la superficie y el perímetro del dibujo.'],
        ['**Agua o instalación**', 'Marcas un lugar, como un bebedero o una portera, o dibujas un área, como un tajamar o un galpón.'],
        ['**Límite del campo**', 'Dibujas el contorno del campo.'],
        ['**Importar archivo**', 'Traes potreros o el límite del campo desde un archivo KML, KMZ o GeoJSON.'],
      ),
      tip('Para cerrar un dibujo, toca el primer punto. Después puedes arrastrar los puntos para ajustar el borde; tocando un punto intermedio agregas uno nuevo.'),

      h2('Importar potreros'),
      p('Si ya tienes los potreros dibujados en Google Earth u otro programa, impórtalos. El archivo puede pesar hasta **5 MB** y traer hasta **300 potreros**. Si un potrero del archivo se superpone con uno que ya tienes, eliges **Reemplazar** u **Omitir**.'),

      h2('Capas'),
      p('El botón **Capas** elige qué se ve en el mapa: Potreros y chacras, Cultivos, Agua, Instalaciones y Límite del campo. Cada capa tiene sus propios filtros.'),

      h2('Ver otra fecha'),
      p('Con **Ver al…** eliges una fecha y el mapa muestra dónde estaban los animales y qué cultivos había ese día. **Ver todo el campo** vuelve a encuadrar el campo entero.'),

      h2('Sin Pro o sin conexión'),
      list(
        'En Gratis, el mapa muestra «El mapa de potreros es del plan Pro». Todo lo demás de Potreros sigue disponible.',
        'Sin conexión, el mapa no carga imágenes nuevas. La lista sigue con lo que ya leyó.',
      ),
    ],
  },

  {
    slug: 'rotacion-y-metricas',
    category: 'potreros',
    title: 'Rotación y métricas de pastoreo',
    summary: 'Cuándo estuvo ocupado cada potrero, cuánto descansó y qué carga tuvo.',
    keywords: ['rotación', 'descanso', 'ocupación', 'días con animales', 'días de descanso', 'carga', 'ug/ha', 'pastoreo acumulado', 'ug día', 'métricas', 'cabezas máximas'],
    updated: UPDATED,
    related: ['potreros/ubicar-animales', 'animales/ug-y-carga', 'potreros/tus-potreros'],
    blocks: [
      p('Cuando ubicas los animales en sus potreros, Ruralit arma la historia de cada uno: cuándo tuvo animales, cuánto descansó y qué carga soportó.'),

      h2('La rotación'),
      p('La vista **Rotación** muestra una fila por potrero a lo largo del período: los tramos **con animales** y los **en descanso**. Puedes elegir el período, filtrar por especie y por tipo, y ver los datos como tabla con los días en el período y las cabezas máximas.'),
      note('Antes del primer registro de animales de un potrero no se cuenta descanso. Toca un potrero para ver sus ocupaciones.'),

      h2('Las métricas de un potrero'),
      table(
        ['Métrica', 'Qué es'],
        ['**Carga hoy**', 'Las UG del potrero hoy sobre su superficie.'],
        ['**Carga promedio**', 'La carga promedio del período elegido.'],
        ['**Carga mientras estuvo ocupado**', 'La carga promedio de los días con animales.'],
        ['**Días con animales** y **Días de descanso**', 'Cuánto tiempo estuvo ocupado y cuánto descansó en el período.'],
        ['**Pastoreo acumulado**', 'Las UG·día por hectárea del período: por ejemplo, «como 120 días con 1 UG por hectárea».'],
      ),
      p('El gráfico **Carga en el tiempo** compara la carga del potrero con el promedio de los potreros. La pestaña **Ocupaciones** lista cada período con animales, con su carga y sus cabezas máximas.'),
      note('Los potreros fuera del campo muestran su pastoreo en UG·día, pero no entran en la carga del campo. Las cifras usan la superficie y los equivalentes vaca de hoy. Ver [UG y carga](/docs/animales/ug-y-carga).'),
    ],
  },
];
