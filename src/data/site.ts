import type { Locale } from '@/i18n/routing'
import type { ImageId } from './image-manifest'

export type L<T = string> = Record<Locale, T>

/** Datos de contacto y negocio. Fuente: diseño aprobado + sitio anterior (monteoliviasuites.com.ar). */
export const site = {
  name: 'Monte Olivia Suites',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://monteoliviasuites.com.ar').replace(/\/$/, ''),
  whatsapp: '5492916421561',
  phoneDisplay: '+54 9 291 642 1561',
  email: 'info@monteoliviasuites.com.ar',
  address: {
    street: 'Primer Argentino 108',
    postalCode: '9410',
    city: 'Ushuaia',
    region: 'Tierra del Fuego',
    country: 'AR',
    countryName: { es: 'Argentina', en: 'Argentina' } satisfies L,
  },
  // Primer Argentino 108. Coincide con la ficha "Monte Olivia Suites" de Google Maps (el pin viejo estaba ~270 m corrido).
  geo: { lat: -54.8187886, lng: -68.3337861 },
  /** Abre la ficha del negocio en Google Maps (la búsqueda por nombre + dirección la resuelve exacta) */
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Monte+Olivia+Suites%2C+Primer+Argentino+108%2C+Ushuaia',
  /** "Cómo llegar": indicaciones hasta la ficha del negocio */
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Monte+Olivia+Suites%2C+Primer+Argentino+108%2C+Ushuaia',
  /** Mapa embebido sin API key: muestra la ficha del negocio (nombre, puntaje y pin exacto). */
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Monte%20Olivia%20Suites%2C%20Primer%20Argentino%20108%2C%20Ushuaia&z=16&hl=es&output=embed',
  /**
   * Ficha de Google ("Monte Olivia Suites"): puntaje y cantidad de opiniones vistos el 01/12/2026.
   * MANUAL: se actualiza en el mantenimiento periódico (.docs/runbook.md §8). Automatizarlo: .docs/roadmap.md.
   */
  google: { rating: 5, count: 22, checkedAt: '2026-12-01' },
  social: {
    instagram: 'https://www.instagram.com/monteoliviasuites',
    facebook: 'https://www.facebook.com/MonteOliviaSuites',
    airbnb: 'https://www.airbnb.com.ar/users/profile/1469290339358464740',
  },
  /**
   * Fotos del hero (carrusel con fundido). La primera es el LCP. Martín propone 3 para que el cliente elija:
   * cuando elija, dejar solo esa (con una sola foto el carrusel queda fijo).
   */
  heroSlides: [
    {
      id: 'depto-4-04',
      alt: {
        es: 'Balcón del Departamento 4 con vista a Ushuaia',
        en: 'Apartment 4 balcony overlooking Ushuaia',
      },
    },
    {
      id: 'depto-3-portada',
      alt: {
        es: 'Comedor luminoso del Departamento 3 con salida al balcón',
        en: 'Bright dining area in Apartment 3 opening onto the balcony',
      },
    },
    {
      id: 'depto-3-04',
      alt: { es: 'Vista desde el balcón del Departamento 3', en: 'View from the Apartment 3 balcony' },
    },
  ] satisfies { id: ImageId; alt: L }[],
  /** Video de fondo del hero (solo desktop). null = hero con imagen. Ver .docs/roadmap.md */
  heroVideo: null as null | { mp4: string; webm?: string },
  foundingYear: 2019,
  /** Año del copyright (fijo para que las páginas sigan siendo estáticas). */
  copyrightYear: 2026,
} as const

/**
 * Deploy de preview/desarrollo en Vercel (rama develop): no se indexa (noindex + robots Disallow).
 * Se evalúa en el build; local y producción se indexan normal.
 */
export const isPreviewDeploy =
  process.env.VERCEL_ENV === 'preview' || process.env.VERCEL_ENV === 'development'

export const seasons = {
  low: {
    label: { es: 'Temporada baja', en: 'Low season' },
    months: { es: 'Abril a junio · Octubre y noviembre', en: 'April–June · October & November' },
  },
  high: {
    label: { es: 'Temporada alta', en: 'High season' },
    months: { es: 'Julio a septiembre · Diciembre a marzo', en: 'July–September · December–March' },
  },
} as const

export function waUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export function mailtoUrl(subject: string, body?: string) {
  const q = [`subject=${encodeURIComponent(subject)}`]
  if (body) q.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${site.email}?${q.join('&')}`
}
