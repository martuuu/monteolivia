# Roadmap

## Iteración 1 · hecho

- Home, Departamentos, 5 fichas, 404 y mantenimiento (503) en ES/EN, fieles al diseño.
- SEO técnico: metadata, hreflang, canonical, sitemap, robots, JSON-LD (LodgingBusiness, Accommodation, Breadcrumb), OG por página, 301 desde todas las URLs del Joomla.
- GA4: clicks, tiempo por sección, embudo de consulta, links cortos con UTM para redes.
- Pipeline de imágenes (optimización + manifest + blur), reseñas reales, formulario de reseñas (Resend o mailto).
- Tests unitarios y e2e (rutas, SEO, GA, formularios, a11y con axe, mobile). Lighthouse desktop 98–99 / 100 / 100 / 100.

## Iteración 2 · propuesta

**Contenido**

- Fotos ordenadas por departamento (Martín) → actualizar `images` de cada depto en `src/data/apartments.ts`.
- Video horizontal para el hero desktop (componente listo: `site.heroVideo` + `scripts/encode-hero-video.sh`). Los 11 videos verticales pueden ir como tiles en la galería.
- Fotos propias para Tren del Fin del Mundo, Lagos y Faro (hoy con fotos genéricas del cliente).
- Logo en SVG.

**SEO**

- Páginas de contenido local (ES/EN): "Qué hacer en Ushuaia en invierno", "Cómo llegar desde el aeropuerto", "Ushuaia con chicos", una por excursión. Long tail con intención de viaje.
- FAQ (check-in/out, cancelación, estacionamiento, mascotas, cobro en pesos) — sin schema FAQPage (Google ya no lo muestra), pero suma contenido.
- **Puntaje de Google automático** (hoy manual: `site.google`, tarea de mantenimiento del runbook §8). Con la **Places API (New)** de Google: `Place Details` pidiendo solo `rating` y `userRatingCount`, desde el servidor, cacheado 24 h (`'use cache'` + `cacheLife('days')`, la página sigue estática) y con el valor de `site.google` como respaldo si la API falla. Hace falta: proyecto de Google Cloud **con cuenta de facturación** (tarjeta; a nombre del cliente), API key restringida a Places API en una variable de entorno de Vercel (`GOOGLE_PLACES_API_KEY`) y el Place ID de la ficha. Con ~30 consultas por mes el uso entra en la franja gratuita (verificar los precios vigentes al implementarlo). Trabajo estimado: 1–2 h. La misma llamada puede traer las 5 reseñas más relevantes (otro SKU) y habilitar `aggregateRating` en el JSON-LD.
- Reseñas de Google en el sitio: hoy 3 cargadas a mano (`reviews.ts`). Automatizarlas junto con el punto anterior.
- Portugués (`/pt`): 4 de las reseñas son de Brasil.

**Conversión**

- Calendario de disponibilidad (sincronizar iCal de Airbnb/Booking) para mostrar fechas libres en cada ficha.
- Motor de reservas o link directo a Booking/Airbnb por departamento.
- Botón "Agregar al calendario" / recordatorio de consulta.

**Medición**

- Consent Mode v2 si se quiere cumplir con visitantes UE/UK.
- Vercel Speed Insights para Core Web Vitals reales (gratis en Hobby con límite).
- Panel de Looker Studio con secciones, embudo y fuentes.

**Técnico**

- Vercel Global Config para el modo mantenimiento sin redeploy.
- Pasar a Vercel Pro cuando haya uso comercial (términos de Hobby).
- TypeScript 7 cuando typescript-eslint lo soporte.
- ESLint 10 cuando los plugins de `eslint-config-next` (`import`, `jsx-a11y`, `react`) lo declaren compatible (hoy piden ESLint ≤9 y npm tira conflictos de peer dependencies). El aviso "eslint@9 deprecated" del build es solo informativo.
- `allowScripts` en `package.json`: los scripts de instalación de `@parcel/watcher`, `@swc/core`, `unrs-resolver` y `fsevents` están denegados a propósito (no los necesita ni el build ni los tests). Si un paquete nuevo pide scripts: `npm install-scripts ls` y aprobar/denegar.
