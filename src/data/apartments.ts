import type { Locale } from '@/i18n/routing'
import type { ImageId } from './image-manifest'
import type { L } from './site'
import { serviceLabel } from './services'

export type RoomKey =
  | 'overview'
  | 'living'
  | 'dining'
  | 'kitchen'
  | 'bedroom'
  | 'twin'
  | 'bathroom'
  | 'balcony'
  | 'detail'
  | 'hall'
  | 'laundry'
  // compartidas / del edificio
  | 'breakfast'
  | 'aperitif'
  | 'lockers'
  | 'parking'
  | 'building'
export type PriceTier = { minPax: number; maxPax: number; usd: number }
export type ApartmentImage = { id: ImageId; room: RoomKey }

export type Apartment = {
  n: 1 | 2 | 3 | 4 | 5
  pax: number
  bedrooms: number
  beds: L
  sizeLine: L
  /** Distribución para las cards de la home: dormitorios, camas, sofá cama, balcón y vista (lo que diferencia a cada uno) */
  layout: L
  /** Descripción corta (home + meta description) */
  summary: L
  p1: L
  p2: L
  rooms: L<string[]>
  /** Extras propios de esta unidad, se suman a `commonAmenities` */
  extraAmenities?: L<string[]>
  /** "Info adicional" de la ficha (accesibilidad, piso, etc.). Texto del sitio actual. No va en las cards de la home */
  notes?: L<string[]>
  prices: { low: PriceTier[]; high: PriceTier[] }
  /**
   * Fotos de images/apartments/depto-N (la primera es la portada elegida por el cliente) y al final
   * las compartidas (`buildingPhotos`: mesa servida, picada, lockers, cochera y fachada, images/building).
   * Las 5 primeras forman el mosaico de /departamentos y la grilla de la ficha (usar horizontales); el resto se ve en el lightbox.
   */
  images: ApartmentImage[]
  /** Tres fotos para el carrusel de la home */
  carousel: [ImageId, ImageId, ImageId]
  airbnbUrl?: string
}

export const roomCaption: Record<RoomKey, L> = {
  overview: { es: 'Vista general', en: 'Overview' },
  living: { es: 'Living', en: 'Living room' },
  dining: { es: 'Comedor', en: 'Dining area' },
  kitchen: { es: 'Cocina', en: 'Kitchen' },
  bedroom: { es: 'Dormitorio', en: 'Bedroom' },
  twin: { es: 'Dormitorio con dos camas', en: 'Twin bedroom' },
  bathroom: { es: 'Baño', en: 'Bathroom' },
  balcony: { es: 'Balcón y vista', en: 'Balcony and view' },
  detail: { es: 'Detalle', en: 'Detail' },
  hall: { es: 'Pasillo', en: 'Hallway' },
  laundry: { es: 'Lavadero', en: 'Laundry area' },
  breakfast: { es: 'Mesa servida', en: 'Table setting' },
  aperitif: { es: 'Picada con vino', en: 'Wine and charcuterie' },
  lockers: { es: 'Lockers para esquís y valijas', en: 'Lockers for skis and luggage' },
  parking: { es: 'Cochera', en: 'Parking' },
  building: { es: 'Fachada del edificio', en: 'Building exterior' },
}

/**
 * Comodidades de todas las unidades: los servicios de `services.ts` (mismo texto que en /departamentos) + equipamiento
 * del departamento publicado en el sitio anterior.
 */
const amenities = (locale: 'es' | 'en') => {
  const sv = (id: string) => serviceLabel(id, locale)
  const es = locale === 'es'
  return [
    sv('wifi'),
    'Smart TV',
    es ? 'Calefacción' : 'Heating',
    es ? 'Cocina equipada con vajilla completa' : 'Fully equipped kitchen, tableware included',
    sv('washer'),
    sv('dishwasher'),
    sv('coffee'),
    sv('linens'),
    sv('cleaning'),
    es ? 'Caja de seguridad y cortinas black-out' : 'In-room safe and blackout curtains',
    sv('locker'),
    sv('luggage'),
    sv('parking'),
  ]
}
export const commonAmenities: L<string[]> = { es: amenities('es'), en: amenities('en') }

/**
 * Fotos compartidas (images/building) que cierran la galería de todos los departamentos: mesa servida (sirve para
 * cualquier depto, según el cliente), picada recortada sin el ambiente, lockers, cochera y la fachada al final.
 */
export const SHARED_ROOMS: RoomKey[] = ['breakfast', 'aperitif', 'lockers', 'parking', 'building']
const buildingPhotos: ApartmentImage[] = [
  { id: 'desayuno-3', room: 'breakfast' },
  { id: 'mesa-vino', room: 'aperitif' },
  { id: 'lockers-1', room: 'lockers' },
  { id: 'lockers-2', room: 'lockers' },
  { id: 'cochera', room: 'parking' },
  { id: 'edificio-fachada', room: 'building' },
]

export const apartments: Apartment[] = [
  {
    n: 1,
    pax: 6,
    bedrooms: 2,
    beds: {
      es: '1 cama King · 2 camas de plaza y media · sofá cama',
      en: '1 king bed · 2 twin beds · sofa bed',
    },
    sizeLine: {
      es: 'Living-comedor · 2 dormitorios · Cocina completa',
      en: 'Living-dining room · 2 bedrooms · Full kitchen',
    },
    layout: {
      es: '2 dormitorios: cama King y 2 camas de 1½ plaza · sofá cama en el living',
      en: '2 bedrooms: king bed and 2 twin beds · sofa bed in the living room',
    },
    summary: {
      es: 'Amplio, moderno y muy luminoso. Living-comedor espacioso y cocina completamente equipada.',
      en: 'Spacious, modern and very bright, with a large living-dining room and a fully equipped kitchen.',
    },
    p1: {
      es: 'Amplio, moderno y con mucho estilo. Excelentes terminaciones y detalles de decoración que lo hacen muy cálido y confortable. Cuenta con un living-comedor espacioso y una cocina grande, completamente equipada.',
      en: 'Spacious, modern and stylish. Excellent finishes and decorative details make it very warm and comfortable. It has a spacious living-dining room and a large, fully equipped kitchen.',
    },
    p2: {
      es: 'Dos dormitorios luminosos con placard — uno con cama King y otro con dos camas de plaza y media — más un sofá cama en el living para el quinto y sexto huésped. Baño completo. Pensado para familias o grupos que quieren espacio de sobra.',
      en: 'Two bright bedrooms with closets — one with a king bed and one with two twin beds — plus a sofa bed in the living room for a fifth and sixth guest. Full bathroom. Designed for families or groups who want plenty of room.',
    },
    rooms: {
      es: ['Living-comedor', 'Cocina completa', '2 dormitorios', 'Sofá cama', 'Baño completo'],
      en: ['Living-dining room', 'Full kitchen', '2 bedrooms', 'Sofa bed', 'Full bathroom'],
    },
    prices: {
      low: [
        { minPax: 1, maxPax: 4, usd: 140 },
        { minPax: 5, maxPax: 6, usd: 170 },
      ],
      high: [
        { minPax: 1, maxPax: 4, usd: 150 },
        { minPax: 5, maxPax: 6, usd: 185 },
      ],
    },
    images: [
      { id: 'depto-1-portada', room: 'dining' },
      { id: 'depto-1-02', room: 'living' },
      { id: 'depto-1-03', room: 'kitchen' },
      { id: 'depto-1-05', room: 'bedroom' },
      { id: 'depto-1-08', room: 'twin' },
      { id: 'depto-1-04', room: 'living' },
      { id: 'depto-1-09', room: 'bedroom' },
      { id: 'depto-1-07', room: 'twin' },
      { id: 'depto-1-06', room: 'laundry' },
      ...buildingPhotos,
    ],
    carousel: ['depto-1-portada', 'depto-1-02', 'depto-1-05'],
    airbnbUrl: 'https://www.airbnb.com.ar/rooms/40944379',
  },
  {
    n: 2,
    pax: 6,
    bedrooms: 2,
    beds: {
      es: '1 cama King · 2 camas de plaza y media · sofá cama',
      en: '1 king bed · 2 twin beds · sofa bed',
    },
    sizeLine: {
      es: 'Living-comedor · 2 dormitorios · Cocina completa',
      en: 'Living-dining room · 2 bedrooms · Full kitchen',
    },
    layout: {
      es: '2 dormitorios: cama King y 2 camas de 1½ plaza · sofá cama · vista a las montañas desde el living',
      en: '2 bedrooms: king bed and 2 twin beds · sofa bed · mountain views from the living room',
    },
    summary: {
      es: 'Espacioso y confortable, con living luminoso y cocina completa. Ideal para familias y grupos.',
      en: 'Spacious and comfortable, with a bright living room and a full kitchen. Ideal for families and groups.',
    },
    p1: {
      es: 'Espacioso, luminoso y muy confortable. El living-comedor se integra con la cocina completa y una gran mesa familiar, ideal para compartir después de un día de excursiones.',
      en: 'Spacious, bright and very comfortable. The living-dining room flows into the full kitchen and a large family table, ideal for gathering after a day of sightseeing.',
    },
    p2: {
      es: 'Dos dormitorios — uno con cama King y otro con dos camas de plaza y media — y sofá cama en el living, con capacidad para hasta seis huéspedes. Decoración cálida, calefacción en todos los ambientes y vista a las montañas desde el living.',
      en: 'Two bedrooms — one with a king bed and one with two twin beds — and a sofa bed in the living room, sleeping up to six guests. Warm decor, heating in every room and mountain views from the living room.',
    },
    rooms: {
      es: ['Living-comedor', 'Cocina completa', '2 dormitorios', 'Sofá cama', 'Baño completo'],
      en: ['Living-dining room', 'Full kitchen', '2 bedrooms', 'Sofa bed', 'Full bathroom'],
    },
    prices: {
      low: [
        { minPax: 1, maxPax: 4, usd: 140 },
        { minPax: 5, maxPax: 6, usd: 170 },
      ],
      high: [
        { minPax: 1, maxPax: 4, usd: 150 },
        { minPax: 5, maxPax: 6, usd: 185 },
      ],
    },
    images: [
      { id: 'depto-2-portada', room: 'living' },
      { id: 'depto-2-05', room: 'dining' },
      { id: 'depto-2-02', room: 'kitchen' },
      { id: 'depto-2-10', room: 'bedroom' },
      { id: 'depto-2-11', room: 'twin' },
      { id: 'depto-2-03', room: 'living' },
      { id: 'depto-2-04', room: 'living' },
      { id: 'depto-2-06', room: 'kitchen' },
      { id: 'depto-2-07', room: 'kitchen' },
      { id: 'depto-2-09', room: 'bathroom' },
      { id: 'depto-2-13', room: 'bathroom' },
      { id: 'depto-2-08', room: 'hall' },
      { id: 'depto-2-12', room: 'laundry' },
      ...buildingPhotos,
    ],
    carousel: ['depto-2-portada', 'depto-2-05', 'depto-2-02'],
    airbnbUrl: 'https://www.airbnb.com.ar/rooms/40942339',
  },
  {
    n: 3,
    pax: 4,
    bedrooms: 1,
    beds: { es: '1 cama King · sofá cama Queen', en: '1 king bed · queen sofa bed' },
    sizeLine: {
      es: 'Living · 1 dormitorio · Cocina completa · Balcón',
      en: 'Living room · 1 bedroom · Full kitchen · Balcony',
    },
    layout: {
      es: '1 dormitorio con cama King · sofá cama Queen en el living · gran balcón con vista',
      en: '1 bedroom with a king bed · queen sofa bed in the living room · large balcony with views',
    },
    summary: {
      es: 'Cálido y funcional, pensado para parejas — con lugar para uno o dos huéspedes más y un gran balcón.',
      en: 'Warm and functional, designed for couples — with room for one or two extra guests and a large balcony.',
    },
    p1: {
      es: 'Cálido y funcional, pensado para parejas que buscan comodidad, con lugar para uno o dos huéspedes más. Luminoso, con decoración cuidada en cada detalle y un gran balcón con hermosas vistas.',
      en: 'Warm and functional, designed for couples seeking comfort — with room for one or two more guests. Bright, with thoughtful decor down to the last detail and a large balcony with beautiful views.',
    },
    p2: {
      es: 'Dormitorio con cama King, placard y caja de seguridad; living con sofá cama Queen, cocina completa y baño completo. Una base cómoda para recorrer Ushuaia y volver a descansar.',
      en: 'Bedroom with a king bed, closet and safe; living room with a queen sofa bed, full kitchen and full bathroom. A comfortable base for exploring Ushuaia and coming back to rest.',
    },
    rooms: {
      es: ['Living', 'Cocina completa', '1 dormitorio', 'Sofá cama', 'Baño completo', 'Balcón'],
      en: ['Living room', 'Full kitchen', '1 bedroom', 'Sofa bed', 'Full bathroom', 'Balcony'],
    },
    extraAmenities: { es: ['Gran balcón con vista'], en: ['Large balcony with views'] },
    prices: {
      low: [
        { minPax: 1, maxPax: 2, usd: 100 },
        { minPax: 3, maxPax: 4, usd: 125 },
      ],
      high: [
        { minPax: 1, maxPax: 2, usd: 110 },
        { minPax: 3, maxPax: 4, usd: 135 },
      ],
    },
    images: [
      { id: 'depto-3-portada', room: 'dining' },
      { id: 'depto-3-03', room: 'living' },
      { id: 'depto-3-04', room: 'balcony' },
      { id: 'depto-3-11', room: 'bedroom' },
      { id: 'depto-3-05', room: 'kitchen' },
      { id: 'depto-3-02', room: 'living' },
      { id: 'depto-3-12', room: 'balcony' },
      { id: 'depto-3-06', room: 'kitchen' },
      { id: 'depto-3-07', room: 'bedroom' },
      { id: 'depto-3-09', room: 'bedroom' },
      { id: 'depto-3-08', room: 'detail' },
      { id: 'depto-3-10', room: 'bathroom' },
      ...buildingPhotos,
    ],
    carousel: ['depto-3-portada', 'depto-3-12', 'depto-3-11'],
    airbnbUrl: 'https://www.airbnb.com.ar/rooms/41084545',
  },
  {
    n: 4,
    pax: 4,
    bedrooms: 2,
    beds: { es: '1 cama King · 2 camas de plaza y media', en: '1 king bed · 2 twin beds' },
    sizeLine: {
      es: 'Living-comedor · 2 dormitorios · Cocina completa · Balcón',
      en: 'Living-dining room · 2 bedrooms · Full kitchen · Balcony',
    },
    layout: {
      es: '2 dormitorios: cama King y 2 camas de 1½ plaza · sin sofá cama · gran balcón con vista',
      en: '2 bedrooms: king bed and 2 twin beds · no sofa bed · large balcony with views',
    },
    summary: {
      es: 'Cómodo y completo para cuatro huéspedes, con dos dormitorios y un gran balcón con vista.',
      en: 'Comfortable and fully equipped for four guests, with two bedrooms and a large balcony with views.',
    },
    p1: {
      es: 'Cómodo y completo para cuatro huéspedes. Living-comedor con cocina equipada y dos dormitorios independientes, para que cada uno tenga su espacio. Gran balcón con hermosas vistas.',
      en: 'Comfortable and fully equipped for four guests. Living-dining room with a fully equipped kitchen and two separate bedrooms, so everyone has their own space. Large balcony with beautiful views.',
    },
    p2: {
      es: 'Dormitorio principal con cama King y segundo dormitorio con dos camas de plaza y media, ambos con placard y caja de seguridad. Baño completo, calefacción y todos los servicios incluidos.',
      en: 'Main bedroom with a king bed and a second bedroom with two twin beds, both with closets and a safe. Full bathroom, heating and all amenities included.',
    },
    rooms: {
      es: ['Living-comedor', 'Cocina completa', '2 dormitorios', 'Baño completo', 'Balcón'],
      en: ['Living-dining room', 'Full kitchen', '2 bedrooms', 'Full bathroom', 'Balcony'],
    },
    extraAmenities: { es: ['Gran balcón con vista'], en: ['Large balcony with views'] },
    prices: {
      low: [{ minPax: 1, maxPax: 4, usd: 135 }],
      high: [{ minPax: 1, maxPax: 4, usd: 145 }],
    },
    images: [
      { id: 'depto-4-portada', room: 'living' },
      { id: 'depto-4-02', room: 'dining' },
      { id: 'depto-4-04', room: 'balcony' },
      { id: 'depto-4-08', room: 'bedroom' },
      { id: 'depto-4-10', room: 'twin' },
      { id: 'depto-4-12', room: 'dining' },
      { id: 'depto-4-07', room: 'detail' },
      { id: 'depto-4-05', room: 'kitchen' },
      { id: 'depto-4-06', room: 'kitchen' },
      { id: 'depto-4-09', room: 'bathroom' },
      { id: 'depto-4-11', room: 'laundry' },
      ...buildingPhotos,
    ],
    carousel: ['depto-4-portada', 'depto-4-12', 'depto-4-08'],
    airbnbUrl: 'https://www.airbnb.com.ar/rooms/40944392',
  },
  {
    n: 5,
    pax: 2,
    bedrooms: 0,
    beds: { es: '1 cama King', en: '1 king bed' },
    sizeLine: {
      es: 'Monoambiente · Cocina completa · Baño privado',
      en: 'Studio · Full kitchen · Private bathroom',
    },
    layout: {
      es: 'Monoambiente con cama King y barra desayunadora',
      en: 'Studio with a king bed and breakfast bar',
    },
    summary: {
      es: 'Compacto y acogedor, ideal para dos. La base perfecta para explorar Ushuaia.',
      en: 'Compact and cozy, ideal for two — the perfect base for exploring Ushuaia.',
    },
    p1: {
      es: 'Compacto y acogedor, ideal para dos. Un monoambiente con cama King, mesa, barra desayunadora, cocina completa y baño privado, con la misma calidez y terminaciones que el resto del edificio.',
      en: 'Compact and cozy, ideal for two. A studio with a king bed, table, breakfast bar, full kitchen and private bathroom, with the same warmth and finishes as the rest of the building.',
    },
    p2: {
      es: 'La opción más accesible para una escapada a Ushuaia: todo lo necesario para descansar bien y salir a recorrer el Fin del Mundo.',
      en: 'The most affordable option for an Ushuaia getaway: everything you need to rest well and head out to explore the End of the World.',
    },
    rooms: {
      es: ['Monoambiente', 'Cocina completa', 'Cama King', 'Barra desayunadora', 'Baño privado'],
      en: ['Studio', 'Full kitchen', 'King bed', 'Breakfast bar', 'Private bathroom'],
    },
    notes: {
      es: [
        'El departamento se encuentra en el 4° piso. Se accede con ascensor hasta el 3° piso y luego hay un tramo por escalera.',
      ],
      en: [
        'The apartment is on the 4th floor. The elevator goes up to the 3rd floor, and from there it is one flight of stairs.',
      ],
    },
    prices: {
      low: [{ minPax: 2, maxPax: 2, usd: 69 }],
      high: [{ minPax: 2, maxPax: 2, usd: 79 }],
    },
    images: [
      { id: 'depto-5-portada', room: 'bedroom' },
      { id: 'depto-5-07', room: 'overview' },
      { id: 'depto-5-03', room: 'kitchen' },
      { id: 'depto-5-02', room: 'hall' },
      { id: 'depto-5-04', room: 'kitchen' },
      { id: 'depto-5-05', room: 'detail' },
      { id: 'depto-5-06', room: 'bathroom' },
      ...buildingPhotos,
    ],
    carousel: ['depto-5-portada', 'depto-5-07', 'depto-5-03'],
    airbnbUrl: 'https://www.airbnb.com.ar/rooms/40943900',
  },
]

export const apartmentSlug = (n: number, locale: Locale) =>
  locale === 'es' ? `departamento-${n}` : `apartment-${n}`

export function apartmentFromSlug(slug: string, locale: Locale) {
  const m = slug.match(locale === 'es' ? /^departamento-(\d)$/ : /^apartment-(\d)$/)
  return m ? apartments.find((a) => a.n === Number(m[1])) : undefined
}

export const minPrice = (a: Apartment) => Math.min(...a.prices.low.map((p) => p.usd))
export const allPrices = apartments.flatMap((a) => [...a.prices.low, ...a.prices.high].map((p) => p.usd))

/**
 * Tramo de huéspedes en palabras (el cliente pidió "personas" en lugar de "pax"):
 * "2 personas" · "Hasta 4 personas" · "1 a 4 personas" · "1 o 2 personas" · "5 o 6 personas".
 */
export function tierLabel(t: PriceTier, single: boolean, locale: Locale) {
  const es = locale === 'es'
  if (t.minPax === t.maxPax) return es ? `${t.maxPax} personas` : `${t.maxPax} guests`
  if (single) return es ? `Hasta ${t.maxPax} personas` : `Up to ${t.maxPax} guests`
  if (t.maxPax - t.minPax === 1)
    return es ? `${t.minPax} o ${t.maxPax} personas` : `${t.minPax}–${t.maxPax} guests`
  return es ? `${t.minPax} a ${t.maxPax} personas` : `${t.minPax}–${t.maxPax} guests`
}

/** Precio en dólares: "U$S 140" en español (uso argentino) y "US$140" en inglés (notación internacional). */
export const money = (usd: number, locale: Locale) => (locale === 'es' ? `U$S ${usd}` : `US$${usd}`)

/** Línea compacta para la home: "1 a 4 personas U$S 140 · 5 o 6 personas U$S 170" o "U$S 135" */
export function priceLine(tiers: PriceTier[], locale: Locale) {
  if (tiers.length === 1) return money(tiers[0].usd, locale)
  return tiers.map((t) => `${tierLabel(t, false, locale)} ${money(t.usd, locale)}`).join(' · ')
}
