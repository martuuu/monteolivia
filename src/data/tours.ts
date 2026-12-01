import type { ImageId } from './image-manifest'
import type { L } from './site'

export type Tour = { id: string; name: L; desc: L; distance: L; contact: L; image: ImageId }

/**
 * Las 4 primeras son las del diseño aprobado; las 4 siguientes vienen de la sección Excursiones del sitio anterior.
 * Distancias del diseño a validar con el cliente (.docs/pending.md).
 */
export const tours: Tour[] = [
  {
    id: 'canal-beagle',
    name: { es: 'Canal Beagle', en: 'Beagle Channel' },
    desc: {
      es: 'Navegación al Faro Les Éclaireurs e Isla de los Lobos.',
      en: 'Boat trip to Les Éclaireurs Lighthouse and Sea Lion Island.',
    },
    distance: { es: 'Puerto de Ushuaia · 7 min en auto', en: 'Port of Ushuaia · 7 min by car' },
    contact: { es: 'Salidas desde el muelle turístico', en: 'Departures from the tourist pier' },
    image: 'hero-maintenance',
  },
  {
    id: 'parque-nacional',
    name: { es: 'Parque Nacional', en: 'National Park' },
    desc: {
      es: 'Tierra del Fuego y Bahía Lapataia, medio día entre bosques y costa.',
      en: 'Tierra del Fuego and Lapataia Bay: half a day among forests and shoreline.',
    },
    distance: { es: '12 km · 20 min en auto', en: '12 km · 20 min by car' },
    contact: { es: 'En auto, transfer o excursión', en: 'By car, shuttle or guided tour' },
    image: 'landscape-45',
  },
  {
    id: 'tren-fin-del-mundo',
    name: { es: 'Tren del Fin del Mundo', en: 'End of the World Train' },
    desc: {
      es: 'El histórico ferrocarril austral, dentro del Parque Nacional.',
      en: 'The historic Southern Fuegian Railway, inside the National Park.',
    },
    distance: { es: '8 km · 15 min en auto', en: '8 km · 15 min by car' },
    contact: { es: 'Estación del Fin del Mundo · boletería', en: 'End of the World Station · ticket office' },
    image: 'landscape-5',
  },
  {
    id: 'laguna-esmeralda',
    name: { es: 'Laguna Esmeralda', en: 'Laguna Esmeralda' },
    desc: {
      es: 'Trekking de día completo hasta la laguna turquesa.',
      en: 'Full-day hike to the turquoise lagoon.',
    },
    distance: { es: '18 km · 25 min en auto', en: '18 km · 25 min by car' },
    contact: { es: 'Por tu cuenta o con guías habilitados', en: 'On your own or with licensed guides' },
    image: 'landscape-9',
  },
  {
    id: 'glaciar-martial',
    name: { es: 'Glaciar Martial', en: 'Martial Glacier' },
    desc: {
      es: 'Sin salir de la ciudad: miradores panorámicos, casa de té y el sendero al glaciar.',
      en: 'Without leaving town: panoramic viewpoints, a tea house and the trail up to the glacier.',
    },
    distance: { es: '15 min en auto', en: '15 min by car' },
    contact: {
      es: 'Sendero libre · te pasamos el recorrido',
      en: 'Self-guided trail · we’ll share the route',
    },
    image: 'landscape-41',
  },
  {
    id: 'invierno',
    name: { es: 'Actividades de invierno', en: 'Winter activities' },
    desc: {
      es: 'Esquí, raquetas y paseos en la nieve: una de las temporadas más largas del país.',
      en: 'Skiing, snowshoeing and snow walks: one of the longest seasons in the country.',
    },
    distance: { es: 'Centros invernales · 20–30 min en auto', en: 'Winter resorts · 20–30 min by car' },
    contact: { es: 'Locker para tu equipo · te asesoramos', en: 'Locker for your gear · ask us for advice' },
    image: 'landscape-3',
  },
  {
    id: 'city-tour',
    name: { es: 'City tour', en: 'City tour' },
    desc: {
      es: 'El casco céntrico en diez cuadras: la calle San Martín, museos y la costanera.',
      en: 'Downtown in ten blocks: San Martín Street, museums and the waterfront.',
    },
    distance: { es: 'Centro · 7 min en auto · 35 min a pie', en: 'Downtown · 7 min by car · 35 min on foot' },
    contact: { es: 'A tu ritmo · te damos recomendaciones', en: 'At your own pace · we’ll share our tips' },
    image: 'hero-404',
  },
  {
    id: 'lagos',
    name: { es: 'Lagos Escondido y Fagnano', en: 'Lakes Escondido and Fagnano' },
    desc: {
      es: 'Excursión de día completo por la ruta 3, entre bosques, montañas y uno de los lagos más grandes de América.',
      en: 'A full-day trip along Route 3 through forests and mountains to one of the largest lakes in the Americas.',
    },
    distance: { es: '≈100 km en auto · día completo', en: '≈100 km by car · full day' },
    contact: { es: 'En auto o con operadores locales', en: 'By car or with local operators' },
    image: 'landscape-37',
  },
]
