import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { gaEvents, opened, prepare } from './helpers'
import { apartments } from '../../src/data/apartments'
import { site } from '../../src/data/site'

const d1Photos = apartments[0].images.length

test.beforeEach(async ({ page }) => prepare(page))

test('formulario de consulta arma el mensaje de WhatsApp y trackea', async ({ page }) => {
  await page.goto('/#consultas')
  const form = page.locator('#consultas form')
  await form.getByLabel('Nombre').fill('Ana')
  await form.getByLabel('Llegada').fill('2027-01-10')
  await form.getByLabel('Salida').fill('2027-01-14')
  await form.getByLabel('Huéspedes').selectOption('4')
  await form.getByLabel('Departamento').selectOption('3')
  await form.getByRole('button', { name: 'Enviar por WhatsApp' }).click()
  const [url] = await opened(page)
  expect(url).toContain(`https://wa.me/${site.whatsapp}?text=`)
  const text = decodeURIComponent(url.split('text=')[1])
  expect(text).toContain('Nombre: Ana')
  expect(text).toContain('Fechas: 10/01/2027 → 14/01/2027')
  expect(text).toContain('Noches: 4')
  expect(text).toContain('Departamento: N° 3')
  const ev = (await gaEvents(page)).find((e) => e.name === 'booking_submit')
  expect(ev?.params).toMatchObject({
    channel: 'whatsapp',
    source: 'home_form',
    apartment: '3',
    nights: 4,
    page_type: 'home',
  })
})

test('clicks de WhatsApp llevan location y departamento', async ({ page }) => {
  await page.goto('/')
  await page
    .locator('[data-track="whatsapp_click"][data-track-location="apartment_card"][data-track-apartment="2"]')
    .evaluate((a: HTMLAnchorElement) => {
      a.removeAttribute('target')
      a.addEventListener('click', (e) => e.preventDefault())
      a.click()
    })
  const ev = (await gaEvents(page)).find((e) => e.name === 'whatsapp_click')
  expect(ev?.params).toMatchObject({
    location: 'apartment_card',
    apartment: 2,
    locale: 'es',
    link_domain: 'wa.me',
  })
})

test('section_view y section_time', async ({ page }) => {
  await page.goto('/')
  await page.locator('#tarifas').scrollIntoViewIfNeeded()
  await page.waitForTimeout(2300)
  await page.locator('#ubicacion').scrollIntoViewIfNeeded()
  await page.waitForTimeout(600)
  const events = await gaEvents(page)
  expect(events.some((e) => e.name === 'section_view' && e.params.section_id === 'tarifas')).toBeTruthy()
  const time = events.find((e) => e.name === 'section_time' && e.params.section_id === 'tarifas')
  expect(Number(time?.params.seconds)).toBeGreaterThanOrEqual(2)
})

test('lightbox de galería: abrir, navegar con teclado y cerrar con Esc', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }) // el marquee se detiene (si no, el tile nunca está "estable")
  await page.goto('/#galeria')
  await page.locator('#galeria button[aria-label^="Ampliar foto"]').first().click()
  const dialog = page.locator('dialog[open]')
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText('1 / 16')
  await page.keyboard.press('ArrowRight')
  await expect(dialog).toContainText('2 / 16')
  await page.keyboard.press('Escape')
  await expect(page.locator('dialog[open]')).toHaveCount(0)
  expect((await gaEvents(page)).some((e) => e.name === 'lightbox_open')).toBeTruthy()
})

test('mosaico de departamento abre lightbox con todas las fotos', async ({ page }) => {
  await page.goto('/departamentos/departamento-1')
  await page.getByRole('button', { name: new RegExp(`Ver las ${d1Photos} fotos`) }).click()
  await expect(page.locator('dialog[open]')).toContainText(`1 / ${d1Photos}`)
  await expect(page.locator('dialog[open]')).toContainText('Departamento 1')
})

test('widget de consulta del departamento', async ({ page }) => {
  await page.goto('/en/apartments/apartment-4')
  const widget = page.locator('text=Check availability').locator('..')
  await widget.getByLabel('Check-in').fill('2027-07-01')
  await widget.getByLabel('Check-out').fill('2027-07-08')
  await widget.getByRole('button', { name: 'WhatsApp' }).click()
  const [url] = await opened(page)
  const text = decodeURIComponent(url.split('text=')[1])
  expect(text).toContain('Apartment 4 (up to 4 guests)')
  expect(text).toContain('Nights: 7')
})

test('cambio de idioma conserva la página', async ({ page }) => {
  await page.goto('/departamentos/departamento-2')
  await page.locator('a[hreflang="en"]').first().click()
  await expect(page).toHaveURL(/\/en\/apartments\/apartment-2$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

test('modal de reseña: validación y envío (fallback mailto sin Resend)', async ({ page }) => {
  await page.goto('/#opiniones')
  await page.getByRole('button', { name: 'Dejar comentario' }).click()
  const dialog = page.locator('dialog[open]')
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', { name: 'Enviar comentario' }).click()
  await expect(dialog.getByRole('alert')).toBeVisible()
})

for (const path of ['/', '/departamentos', '/departamentos/departamento-1', '/en', '/no-existe']) {
  test(`accesibilidad (axe) ${path}`, async ({ page }) => {
    // sin animaciones de entrada: axe mide contraste con la opacidad final
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(path)
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .exclude('iframe')
      .analyze()
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
    expect(
      serious.map(
        (v) =>
          `${v.id}: ${v.nodes
            .map((n) => n.target.join(' '))
            .slice(0, 3)
            .join(' | ')}`,
      ),
    ).toEqual([])
  })
}

test('marquee de reseñas: se mueve, se pausa con hover y las flechas avanzan', async ({ page }) => {
  await page.goto('/#opiniones')
  const section = page.locator('#opiniones')
  const x = () =>
    section.locator('.mo-marquee-track').evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41)
  await section.locator('.mo-marquee').scrollIntoViewIfNeeded()
  await page.mouse.move(5, 5)
  const a = await x()
  await page.waitForTimeout(600)
  expect(await x()).toBeLessThan(a) // avanza solo hacia la izquierda
  const box = (await section.locator('.mo-marquee').boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.waitForTimeout(150)
  const b = await x()
  await page.waitForTimeout(600)
  expect(Math.abs((await x()) - b)).toBeLessThan(1) // pausado con hover
  await page.mouse.move(5, 5)
  const c = await x()
  await section.getByRole('button', { name: 'Reseña siguiente' }).click()
  await page.waitForTimeout(900)
  expect(c - (await x())).toBeGreaterThan(300) // avanzó ~una tarjeta
  await expect(section.locator('figure').first()).toContainText('★★★★★')
  expect(
    (await gaEvents(page)).some((e) => e.name === 'carousel_interact' && e.params.carousel === 'reviews'),
  ).toBeTruthy()
})

test('galería: la fila de abajo también abre el lightbox', async ({ page }) => {
  await page.goto('/#galeria')
  const rows = page.locator('#galeria .mo-marquee')
  await rows.nth(1).scrollIntoViewIfNeeded()
  await page.waitForTimeout(400) // termina el scroll suave
  const box = (await rows.nth(1).boundingBox())!
  // click en el centro de la fila de abajo apenas carga (antes mostraba la copia inert)
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  await expect(page.locator('dialog[open]')).toBeVisible()
  await expect(page.locator('dialog[open]')).toContainText('/ 16')
})

test('navegar entre páginas usa View Transition', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    const d = document as unknown as { startViewTransition?: (...a: unknown[]) => unknown; __vt: number }
    d.__vt = 0
    const orig = d.startViewTransition?.bind(d)
    if (orig) d.startViewTransition = (...a: unknown[]) => ((d.__vt += 1), orig(...a))
  })
  await page.locator('header nav').getByRole('link', { name: 'Departamentos' }).click()
  await expect(page).toHaveURL(/\/departamentos$/)
  expect(await page.evaluate(() => (document as unknown as { __vt: number }).__vt)).toBeGreaterThan(0)
})

test('galería de la home: solo paisajes', async ({ page }) => {
  await page.goto('/#galeria')
  const srcs = await page
    .locator('#galeria img')
    .evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).currentSrc || (i as HTMLImageElement).src))
  expect(srcs.length).toBeGreaterThan(0)
  expect(srcs.some((s) => decodeURIComponent(s).includes('/images/apartments/'))).toBeFalsy()
})

test('h1 animado conserva el texto completo y nombre accesible', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Tu refugio en el Fin del Mundo' })).toBeVisible()
  await page.goto('/en')
  await expect(
    page.getByRole('heading', { level: 1, name: 'Your retreat at the End of the World' }),
  ).toBeVisible()
})

test('selector de departamentos: activo según scroll', async ({ page }) => {
  await page.goto('/departamentos')
  const picker = page.getByRole('navigation', { name: 'Ir a un departamento' })
  await expect(picker.getByRole('link')).toHaveCount(5)
  await picker.getByRole('link', { name: /Departamento 3/ }).click()
  await expect(page).toHaveURL(/#depto-3$/)
  await expect(picker.getByRole('link', { name: /Departamento 3/ })).toHaveAttribute('aria-current', 'true')
})

test('ficha: galería propia (no el mosaico) y columna de reserva', async ({ page }) => {
  await page.goto('/departamentos/departamento-2')
  await expect(page.locator('.aspect-\\[6\\/5\\]')).toHaveCount(0)
  await page
    .getByRole('button', { name: /^Ampliar foto/ })
    .first()
    .click()
  await expect(page.locator('dialog[open]')).toContainText('Departamento 2')
  await page.keyboard.press('Escape')
  await expect(page.getByText('Consultar disponibilidad')).toBeVisible()
})

// ---------------- Iteración 1.2 (feedback del cliente) ----------------

test('formulario: huéspedes y departamento relacionados (6 huéspedes no permite el D5)', async ({ page }) => {
  await page.goto('/#consultas')
  const form = page.locator('#consultas form')
  await form.getByLabel('Departamento').selectOption('5')
  await form.getByLabel('Huéspedes').selectOption('6')
  await expect(form.getByLabel('Departamento')).toHaveValue('')
  await expect(form.locator('#booking-fit-notice')).toContainText('Departamento 5')
  const disabled = (v: string) =>
    form
      .locator(`select[name="apartment"] option[value="${v}"]`)
      .evaluate((o) => (o as HTMLOptionElement).disabled)
  expect(await disabled('5')).toBe(true)
  expect(await disabled('3')).toBe(true)
  expect(await disabled('1')).toBe(false)
})

test('formulario: email obligatorio solo para enviar por correo y fallback sin Resend', async ({ page }) => {
  await page.goto('/#consultas')
  const form = page.locator('#consultas form')
  await page.waitForTimeout(3100) // anti-bots: el servidor ignora envíos en <3 s
  await form.getByRole('button', { name: 'Enviar por email' }).click()
  await expect(form.getByLabel('Tu email')).toHaveAttribute('aria-invalid', 'true')
  await form.getByLabel('Tu email').fill('ana@correo.com')
  // sin RESEND_API_KEY en e2e: abre el correo del visitante con la consulta lista
  await form.getByRole('button', { name: 'Enviar por email' }).click()
  await expect(form.getByRole('status')).toContainText(/correo/)
  const ev = (await gaEvents(page)).find((e) => e.name === 'booking_submit' && e.params.channel === 'email')
  expect(JSON.stringify(ev?.params)).not.toContain('ana@correo.com')
})

test('consulta rápida por WhatsApp sin completar el formulario', async ({ page }) => {
  await page.goto('/#consultas')
  await expect(
    page.locator('#consultas a[data-track="whatsapp_click"][data-track-location="booking_quick"]'),
  ).toHaveAttribute('href', new RegExp(`wa\\.me/${site.whatsapp}`))
})

test('header: Ubicación y Opiniones en el menú y CTA que abre WhatsApp', async ({ page }) => {
  await page.setViewportSize({ width: 1081, height: 800 })
  await page.goto('/')
  const nav = page.locator('header nav')
  await expect(nav.getByRole('link', { name: 'Ubicación' })).toBeVisible()
  await expect(nav.getByRole('link', { name: 'Opiniones' })).toBeVisible()
  const cta = nav.locator('a[data-track="whatsapp_click"]')
  await expect(cta).toHaveAttribute('href', /wa\.me/)
  // el CTA entra sin cortarse ni desbordar el header
  const header = (await page.locator('header').boundingBox())!
  const box = (await cta.boundingBox())!
  expect(box.x + box.width).toBeLessThanOrEqual(header.x + header.width)
  expect(box.height).toBeLessThan(60)
  // visible solo "Consultanos" (pedido de Martín); el nombre accesible aclara que es por WhatsApp
  await expect(cta).toHaveText(/^Consultanos/)
  await expect(cta).toHaveAccessibleName('Consultanos por WhatsApp')
})

test('heros sin chips ("Ushuaia · Tierra del Fuego" / "Monte Olivia Suites · Ushuaia")', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#inicio')).not.toContainText(/Tierra del Fuego/i)
  await page.goto('/departamentos')
  await expect(page.locator('#inicio')).not.toContainText(/Monte Olivia Suites · Ushuaia/i)
  await expect(page.locator('#inicio h1')).toHaveText('Departamentos')
})

test('cards de la home y ubicación: "Consultanos" con ícono de WhatsApp, sin el teléfono', async ({
  page,
}) => {
  await page.goto('/')
  const card = page.locator('a[data-track="whatsapp_click"][data-track-location="apartment_card"]').first()
  await expect(card).toHaveText(/^Consultanos/)
  await expect(card.locator('svg')).toHaveCount(1)
  const loc = page.locator('#ubicacion a[data-track="whatsapp_click"]')
  await expect(loc).toHaveText(/^Consultanos/)
  await expect(page.locator('#ubicacion')).not.toContainText(site.phoneDisplay)
  // la FAQ conserva el texto completo
  await expect(page.locator('#preguntas a[data-track="whatsapp_click"]')).toHaveText(
    /Consultanos por WhatsApp/,
  )
})

test('orden de la home: lo que ayuda a elegir primero', async ({ page }) => {
  await page.goto('/')
  const ids = await page
    .locator('main section[id]')
    .evaluateAll((els) => els.map((e) => e.id).filter((id) => id !== 'esencial'))
  expect(ids).toEqual([
    'inicio',
    'departamentos',
    'tarifas',
    'ubicacion',
    'opiniones',
    'preguntas',
    'consultas',
    'galeria',
    'excursiones',
  ])
})

test('preguntas frecuentes: abren, cierran y mandan faq_open una vez', async ({ page }) => {
  await page.goto('/#preguntas')
  const q = page.locator('#preguntas details').first()
  await q.locator('summary').click()
  await expect(q).toHaveAttribute('open', '')
  await q.locator('summary').click()
  await expect(q).not.toHaveAttribute('open', '')
  const evs = (await gaEvents(page)).filter((e) => e.name === 'faq_open')
  expect(evs).toHaveLength(1)
  expect(evs[0].params).toMatchObject({ question_id: 'checkin' })
  await expect(page.locator('#preguntas')).toContainText('14 a 20 h')
})

test('ubicación: título propio, distancias con modo y Google Maps cargado de entrada', async ({ page }) => {
  await page.goto('/#ubicacion')
  const section = page.locator('#ubicacion')
  await expect(section.getByRole('heading', { level: 2 })).toBeVisible()
  await expect(section).toContainText('7 min en auto')
  await expect(section).toContainText('a pie')
  // sin botón para cargar: el iframe está desde el principio, con la ficha del negocio
  await expect(section.locator('iframe')).toHaveAttribute('src', /maps\.google\.com.*Monte%20Olivia%20Suites/)
  await expect(section.getByRole('link', { name: /Abrir en Google Maps/ })).toHaveCount(0)
  // tarjeta y mapa del mismo alto (desktop)
  const [a, b] = await Promise.all([
    section.locator('.bg-teal-dark').boundingBox(),
    section.locator('iframe').boundingBox(),
  ])
  expect(Math.abs(a!.height - b!.height)).toBeLessThan(2)
})

test('/departamentos: "Incluido en todos los departamentos" y comodidades con el mismo texto', async ({
  page,
}) => {
  await page.goto('/departamentos')
  const block = page.locator('#servicios')
  await expect(block).toContainText('Incluido en todos los departamentos')
  await expect(block).toContainText('Cafetera Nespresso con cápsulas')
  await expect(page.locator('#depto-1')).toContainText('Cafetera Nespresso con cápsulas')
  await expect(page.locator('#depto-1')).toContainText('Limpieza y cambio de ropa blanca cada 3 días')
  // en la home ya no está la franja
  await page.goto('/')
  await expect(page.locator('#servicios')).toHaveCount(0)
})

test('hero: 3 fotos, la primera es la LCP y hay pausa', async ({ page }) => {
  await page.goto('/')
  const hero = page.locator('#inicio')
  await expect(hero.locator('img').first()).toHaveAttribute('fetchpriority', 'high')
  const controls = hero.getByRole('group', { name: 'Fotos del hero' })
  await expect(controls.getByRole('button')).toHaveCount(4)
  await controls.getByRole('button', { name: 'Ver foto 2 de 3' }).click()
  await expect(controls.getByRole('button', { name: 'Ver foto 2 de 3' })).toHaveAttribute(
    'aria-current',
    'true',
  )
  await controls.getByRole('button', { name: 'Pausar fotos' }).click()
  await expect(controls.getByRole('button', { name: 'Reanudar fotos' })).toBeVisible()
  expect((await gaEvents(page)).some((e) => e.name === 'hero_slide' && e.params.slide === 2)).toBeTruthy()
})

test('cards de la home: "Hasta 6 huéspedes", distribución y tarifas en personas', async ({ page }) => {
  await page.goto('/#departamentos')
  const section = page.locator('#departamentos')
  await expect(section.locator('article').first()).toContainText('Hasta')
  // la nota del D5 ya no va en la card (queda como "Info adicional" en la ficha)
  await expect(section.locator('article').nth(4)).not.toContainText('ascensor')
  await expect(section).not.toContainText(' pax')
  await expect(section).toContainText('1 a 4 personas')
})

test('tarifas: meses de cada temporada y "por departamento y por noche, en dólares"', async ({ page }) => {
  await page.goto('/#tarifas')
  const section = page.locator('#tarifas')
  await expect(section).toContainText('Valores por departamento y por noche, en dólares (U$S)')
  await expect(section).toContainText('Abril a junio')
  await expect(section).toContainText('Julio a septiembre')
  await expect(section).toContainText('1 a 4 personas')
  // la clave de temporadas ya no se repite arriba de las cards de departamentos
  await expect(page.locator('#departamentos')).not.toContainText('Valores por departamento y por noche')
})

test('D5: "Info adicional" con el texto del sitio actual, en la ficha y en /departamentos', async ({
  page,
}) => {
  await page.goto('/departamentos/departamento-5')
  await expect(page.getByText('Info adicional')).toBeVisible()
  await expect(page.locator('main')).toContainText(
    'El departamento se encuentra en el 4° piso. Se accede con ascensor hasta el 3° piso y luego hay un tramo por escalera.',
  )
  await page.goto('/departamentos')
  await expect(page.locator('#depto-5')).toContainText('Info adicional')
})

test('opiniones: reseñas de Google con fuente y link a la ficha', async ({ page }) => {
  await page.goto('/#opiniones')
  const section = page.locator('#opiniones')
  await expect(section.locator('figcaption', { hasText: 'Google' }).first()).toBeAttached()
  const link = section.locator('a[data-track-cta_id="google_reviews"]')
  await expect(link).toContainText('opiniones en Google')
  await expect(link).toHaveAttribute('href', /google\.com\/maps/)
})
