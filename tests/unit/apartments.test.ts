import { describe, expect, it } from 'vitest'
import { apartmentFromSlug, apartments, priceLine, tierLabel } from '@/data/apartments'
import { imageManifest } from '@/data/image-manifest'

describe('apartments data', () => {
  it('has 5 apartments with valid images', () => {
    expect(apartments).toHaveLength(5)
    for (const a of apartments) {
      expect(a.images.length).toBeGreaterThanOrEqual(5)
      for (const img of [...a.images.map((i) => i.id), ...a.carousel])
        expect(imageManifest[img]).toBeDefined()
    }
  })
  it('usa fotos de su carpeta (portada primero) y cierra con las del edificio', () => {
    for (const a of apartments) {
      expect(a.images[0].id).toBe(`depto-${a.n}-portada`)
      expect(a.carousel[0]).toBe(`depto-${a.n}-portada`)
      for (const id of [...a.images.map((i) => i.id), ...a.carousel]) {
        const src = imageManifest[id].src
        // propias del depto o compartidas del edificio (mesa servida, lockers, cochera, fachada)
        expect(src.includes(`/apartments/depto-${a.n}/`) || src.includes('/building/'), id).toBe(true)
      }
      // cierra con las fotos del edificio y la fachada al final
      expect(a.images.at(-1)?.id).toBe('edificio-fachada')
      expect(a.images.some((i) => i.room === 'lockers')).toBe(true)
      // las 5 del mosaico/grilla son horizontales
      for (const im of a.images.slice(0, 5)) {
        const { width, height } = imageManifest[im.id]
        expect(width, im.id).toBeGreaterThan(height)
      }
      expect(new Set(a.images.map((i) => i.id)).size).toBe(a.images.length)
    }
  })
  it('los carruseles de la home no repiten fotos entre departamentos', () => {
    const md5 = (id: string) => imageManifest[id as keyof typeof imageManifest].blurDataURL
    const seen = new Map<string, string>()
    for (const a of apartments) {
      for (const id of a.carousel) {
        const key = md5(id)
        expect(seen.get(key), `${id} repite ${seen.get(key)}`).toBeUndefined()
        seen.set(key, id)
      }
    }
  })
  it('matches the approved rates (diseño + sitio anterior), en "personas"', () => {
    expect(priceLine(apartments[0].prices.low, 'es')).toBe('1 a 4 personas U$S 140 · 5 o 6 personas U$S 170')
    expect(priceLine(apartments[2].prices.high, 'es')).toBe('1 o 2 personas U$S 110 · 3 o 4 personas U$S 135')
    expect(priceLine(apartments[0].prices.low, 'en')).toBe('1–4 guests US$140 · 5–6 guests US$170')
    expect(priceLine(apartments[3].prices.low, 'es')).toBe('U$S 135')
    expect(tierLabel(apartments[3].prices.low[0], true, 'es')).toBe('Hasta 4 personas')
    expect(tierLabel(apartments[3].prices.low[0], true, 'en')).toBe('Up to 4 guests')
    expect(tierLabel(apartments[4].prices.high[0], true, 'es')).toBe('2 personas')
    // nunca más "pax" en las etiquetas
    for (const a of apartments)
      for (const t of [...a.prices.low, ...a.prices.high])
        for (const l of ['es', 'en'] as const)
          expect(tierLabel(t, a.prices.low.length === 1, l)).not.toMatch(/pax/)
  })
  it('cada depto tiene distribución propia (diferencias pedidas por el cliente)', () => {
    for (const l of ['es', 'en'] as const) {
      const lines = apartments.map((a) => a.layout[l])
      expect(new Set(lines).size).toBe(apartments.length)
    }
  })
  it('todas las galerías cierran con mesa servida, picada, lockers, cochera y fachada', () => {
    for (const a of apartments) {
      expect(a.images.slice(-6).map((i) => i.id)).toEqual([
        'desayuno-3',
        'mesa-vino',
        'lockers-1',
        'lockers-2',
        'cochera',
        'edificio-fachada',
      ])
    }
    // correcciones del cliente: el comedor de sillas blancas es del D4 y el balcón del D4-03 es del D3
    expect(apartments[0].images.some((i) => i.id.startsWith('desayuno-') && i.id !== 'desayuno-3')).toBe(
      false,
    )
    expect(apartments[3].images.some((i) => i.id === 'depto-4-12')).toBe(true)
    expect(apartments[2].images.some((i) => i.id === 'depto-3-12')).toBe(true)
  })
  it('resolves localized slugs', () => {
    expect(apartmentFromSlug('departamento-2', 'es')?.n).toBe(2)
    expect(apartmentFromSlug('apartment-2', 'en')?.n).toBe(2)
    expect(apartmentFromSlug('apartment-2', 'es')).toBeUndefined()
    expect(apartmentFromSlug('departamento-9', 'es')).toBeUndefined()
  })
})
