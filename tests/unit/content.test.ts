import { describe, expect, it } from 'vitest'
import { isValidElement, type ReactElement } from 'react'
import { faq, publishedFaq } from '@/data/faq'
import { services } from '@/data/services'
import { distances } from '@/data/location'
import { tours } from '@/data/tours'
import { reviews, reviewsFor } from '@/data/reviews'
import { apartments, commonAmenities } from '@/data/apartments'
import { site } from '@/data/site'
import { fitApartment, fits, isEmail } from '@/lib/booking'
import { noBreak } from '@/components/ui/NoBreak'
import es from '../../messages/es.json'
import en from '../../messages/en.json'

describe('regla huéspedes ↔ departamento', () => {
  const caps = Object.fromEntries(apartments.map((a) => [String(a.n), a.pax]))
  it('6 huéspedes no entran en el D5 ni en D3/D4', () => {
    expect(fits(6, caps['5'])).toBe(false)
    expect(fits(6, caps['3'])).toBe(false)
    expect(fits(6, caps['1'])).toBe(true)
    expect(fits(2, caps['5'])).toBe(true)
  })
  it('si el depto elegido deja de entrar, vuelve a "Cualquiera"', () => {
    expect(fitApartment(6, '5', caps)).toEqual({ apartment: '', reset: true })
    expect(fitApartment(4, '3', caps)).toEqual({ apartment: '3', reset: false })
    expect(fitApartment(5, '', caps)).toEqual({ apartment: '', reset: false })
  })
  it('valida emails', () => {
    expect(isEmail('ana@correo.com')).toBe(true)
    expect(isEmail('ana@correo')).toBe(false)
    expect(isEmail('')).toBe(false)
  })
})

describe('preguntas frecuentes', () => {
  it('solo se publican las que tienen respuesta, en los dos idiomas', () => {
    expect(publishedFaq.length).toBeGreaterThan(0)
    for (const f of publishedFaq) {
      expect(f.answer.es.trim().length).toBeGreaterThan(10)
      expect(f.answer.en.trim().length).toBeGreaterThan(10)
    }
    const hidden = faq.filter((f) => f.answer === null).map((f) => f.id)
    expect(publishedFaq.some((f) => hidden.includes(f.id))).toBe(false)
  })
  it('los ids son únicos (se usan en GA)', () => {
    expect(new Set(faq.map((f) => f.id)).size).toBe(faq.length)
  })
})

describe('textos pedidos por el cliente', () => {
  it('las distancias dicen siempre si son a pie o en auto', () => {
    for (const d of distances) {
      expect(d.value.es).toMatch(/a pie|en auto/)
      expect(d.value.en).toMatch(/on foot|by car/)
    }
    for (const t of tours) expect(t.distance.es, t.id).toMatch(/a pie|en auto/)
  })
  it('las excursiones no prometen reservas ni coordinación', () => {
    const all = JSON.stringify([tours, es.Tours, en.Tours])
    expect(all).not.toMatch(/reservamos|coordinamos|lo coordinamos|we book|we arrange|itinerar/i)
  })
  it('sin "Reservar" en botones ni "pax"', () => {
    const msgs = JSON.stringify([es, en])
    expect(msgs).not.toMatch(/"Reservar|Reservá tu estadía|Book via WhatsApp|Book your stay|\\bpax\\b/)
  })
  it('"Fin del Mundo" / "End of the World" siempre con mayúsculas', () => {
    const all = JSON.stringify([es, en, apartments, tours])
    expect(all).not.toMatch(/fin del mundo|end of the world/)
  })
  it('Wi-Fi: siempre "Wi-Fi gratis" / "Free Wi-Fi" (nada de "Wi-Fi libre")', () => {
    const all = JSON.stringify([es, en, commonAmenities, services])
    expect(all).not.toMatch(/Wi-Fi libre|WiFi|Wifi/)
  })
  it('lavasecarropas separado de los lockers', () => {
    expect(es.Facts.lockersText).not.toMatch(/lavasecarropas/i)
    expect(services.some((s) => s.id === 'washer')).toBe(true)
  })
  it('las comodidades de cada depto incluyen todos los servicios con el mismo texto', () => {
    for (const l of ['es', 'en'] as const)
      for (const s of services) expect(commonAmenities[l], s.id).toContain(s.label[l])
  })
  it('hero: 3 fotos con alt en ES y EN', () => {
    expect(site.heroSlides).toHaveLength(3)
    for (const s of site.heroSlides) {
      expect(s.alt.es.length).toBeGreaterThan(10)
      expect(s.alt.en.length).toBeGreaterThan(10)
    }
  })
  it('reseñas: primero las recientes y sin la que contradice la distancia al centro', () => {
    const list = reviewsFor('es')
    expect(list[0].source).toBe('airbnb')
    expect(reviews.some((r) => /20 minutos del centro si estás en auto/.test(r.text))).toBe(false)
    for (const r of reviews) if (r.source === 'web') expect(r.rating).toBeUndefined()
  })
})

describe('noBreak', () => {
  it('envuelve Wi-Fi en un span que no se corta', () => {
    const out = noBreak('Wi-Fi gratis en todas las unidades')
    expect(Array.isArray(out)).toBe(true)
    const span = (out as ReactElement[]).find(
      (n) => isValidElement(n) && (n.props as { className?: string }).className === 'whitespace-nowrap',
    )
    expect(span).toBeDefined()
    expect(noBreak('Sin términos')).toBe('Sin términos')
  })
})

describe('iteración 1.2 · definiciones del 01/12', () => {
  it('reseñas de Google: con puntaje, nombre abreviado y sin la de "15 minutos caminando"', () => {
    const google = reviews.filter((r) => r.source === 'google')
    expect(google.length).toBeGreaterThanOrEqual(3)
    for (const r of google) {
      expect(r.rating).toBe(5)
      expect(r.name).toMatch(/^\S+ [A-ZÁÉÍÓÚ]\.$/)
    }
    expect(reviews.some((r) => /15 minutos/.test(r.text))).toBe(false)
  })
  it('FAQ: locker en planta baja y sin la pregunta del idioma (no figura en el sitio actual)', () => {
    expect(faq.some((f) => f.id === 'language')).toBe(false)
    expect(publishedFaq.find((f) => f.id === 'luggage')?.answer.es).toMatch(/planta baja/)
  })
  it('D5: "Info adicional" con el texto del sitio actual', () => {
    expect(apartments[4].notes?.es[0]).toBe(
      'El departamento se encuentra en el 4° piso. Se accede con ascensor hasta el 3° piso y luego hay un tramo por escalera.',
    )
    expect(es.Apartment.goodToKnow).toBe('Info adicional')
  })
})

describe('inglés: una sola variante (americano, como el sitio actual) y notación de moneda', () => {
  const data = { apartments, tours, services, distances, faq, heroSlides: site.heroSlides }
  // solo los textos en inglés de los datos ({ es, en } → en) + todos los mensajes en inglés
  const enOnly = (v: unknown): unknown =>
    Array.isArray(v)
      ? v.map(enOnly)
      : v && typeof v === 'object'
        ? 'en' in v && 'es' in v
          ? (v as { en: unknown }).en
          : Object.values(v).map(enOnly)
        : null
  // de los mensajes, solo los valores (los nombres de las claves no son texto visible)
  const messages = Object.values(en).flatMap((sec) => Object.values(sec))
  const text = JSON.stringify([messages, enOnly(data), commonAmenities.en])
  it('sin grafías británicas ni mezcla de variantes', () => {
    expect(text).not.toMatch(
      /enquir|cosy|travell|centre|neighbour|colour|favour|organis|take-away|\blift\b|large single bed|\bpeople\b/i,
    )
  })
  it('precios en inglés con US$ (U$S queda solo en español)', () => {
    expect(text).not.toContain('U$S')
    expect(JSON.stringify(es)).not.toContain('US$')
  })
  it('las mismas claves en los dos idiomas y ninguna traducción vacía', () => {
    for (const sec of Object.keys(es) as (keyof typeof es)[]) {
      expect(Object.keys(en[sec]).sort(), sec).toEqual(Object.keys(es[sec]).sort())
      for (const v of Object.values(en[sec])) expect(String(v).trim().length).toBeGreaterThan(0)
    }
  })
})
