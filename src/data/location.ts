import type { LineIconName } from '@/components/icons'
import type { L } from './site'

/**
 * Distancias desde Primer Argentino 108, siempre con el modo (a pie / en auto), como pidió el cliente.
 * Calculadas con ruteo real (OSRM, 11/2026) desde site.geo y redondeadas hacia arriba:
 * centro (San Martín) 7 min en auto / ~34 min a pie · puerto 7 min en auto / ~38 min a pie · aeropuerto 4 km ·
 * La Anónima 175 m · La Victoria 200 m · Carrefour 880 m · parada de colectivo 170 m · taxis 190 m.
 * Coinciden con las reseñas recientes ("del centro estás a unos 10 minutos en auto").
 */
export type Distance = { id: string; icon: LineIconName; place: L; value: L }

export const distances: Distance[] = [
  {
    id: 'supermarket',
    icon: 'cart',
    place: { es: 'Supermercados y rotiserías', en: 'Supermarkets and takeout' },
    value: { es: '200 m · 3 min a pie', en: '200 m · 3 min on foot' },
  },
  {
    id: 'transport',
    icon: 'bus',
    place: { es: 'Colectivo y parada de taxis', en: 'Bus stop and taxi stand' },
    value: { es: '2 cuadras · 3 min a pie', en: '2 blocks · 3 min on foot' },
  },
  {
    id: 'center',
    icon: 'pin',
    place: { es: 'Centro (calle San Martín)', en: 'Downtown (San Martín Street)' },
    value: { es: '7 min en auto · 35 min a pie', en: '7 min by car · 35 min on foot' },
  },
  {
    id: 'port',
    icon: 'ship',
    place: { es: 'Puerto y muelle turístico', en: 'Port and tourist pier' },
    value: { es: '7 min en auto · 40 min a pie', en: '7 min by car · 40 min on foot' },
  },
  {
    id: 'airport',
    icon: 'plane',
    place: { es: 'Aeropuerto', en: 'Airport' },
    value: { es: '10 min en auto', en: '10 min by car' },
  },
]
