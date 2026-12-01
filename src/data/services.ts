import type { LineIconName } from '@/components/icons'
import type { L } from './site'

/**
 * Servicios incluidos en los 5 departamentos (pedido del cliente: Wi-Fi, ropa blanca, limpieza cada 3 días,
 * Nespresso, lavasecarropas, lavavajillas, lockers y guardado de equipaje, con el lavasecarropas separado de los lockers).
 * Se muestran en /departamentos ("Incluido en todos los departamentos") y, con el mismo texto, en las
 * "Comodidades" de cada departamento (`commonAmenities` en apartments.ts). Fuente: sitio anterior + Airbnb.
 */
export type Service = { id: string; icon: LineIconName; label: L }

export const services: Service[] = [
  { id: 'wifi', icon: 'wifi', label: { es: 'Wi-Fi gratis', en: 'Free Wi-Fi' } },
  {
    id: 'linens',
    icon: 'linens',
    label: { es: 'Ropa blanca y toallas de primera calidad', en: 'Top-quality bed linens and towels' },
  },
  {
    id: 'cleaning',
    icon: 'cleaning',
    label: {
      es: 'Limpieza y cambio de ropa blanca cada 3 días',
      en: 'Cleaning and fresh linens every 3 days',
    },
  },
  {
    id: 'coffee',
    icon: 'coffee',
    label: { es: 'Cafetera Nespresso con cápsulas', en: 'Nespresso machine with capsules' },
  },
  { id: 'washer', icon: 'washer', label: { es: 'Lavasecarropas', en: 'Washer-dryer' } },
  { id: 'dishwasher', icon: 'dishes', label: { es: 'Lavavajillas', en: 'Dishwasher' } },
  {
    id: 'locker',
    icon: 'lock',
    label: {
      es: 'Locker con llave en planta baja para esquís y valijas',
      en: 'Private locker with key on the ground floor for skis and luggage',
    },
  },
  {
    id: 'luggage',
    icon: 'luggage',
    // PENDIENTE (cliente): si también se puede antes del check-in, cambiar a
    // 'Guardado de equipaje antes del check-in y después del check-out'.
    label: { es: 'Guardado de equipaje al hacer el check-out', en: 'Luggage storage after check-out' },
  },
  {
    id: 'parking',
    icon: 'car',
    label: { es: 'Estacionamiento sin cargo, a pedido', en: 'Free parking on request' },
  },
]

export const serviceLabel = (id: string, locale: keyof L) => {
  const s = services.find((x) => x.id === id)
  if (!s) throw new Error(`Servicio inexistente: ${id}`)
  return s.label[locale]
}
