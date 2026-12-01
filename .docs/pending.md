# Pendientes y decisiones abiertas

Para trabajar con Martín al cerrar la iteración 1. Cada ítem dice qué hace falta y dónde se cambia.

## Bloquea el lanzamiento

| #   | Qué                                                                                                                                                                                    | Quién   | Dónde                                                 |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ----------------------------------------------------- |
| 1   | **Measurement ID de GA4** (`G-…`) y crear dimensiones/eventos clave antes de publicar                                                                                                  | Martín  | Vercel env `NEXT_PUBLIC_GA_ID` · `.docs/analytics.md` |
| 2   | ~~Coordenadas y ficha de Google Maps~~ **resuelto 01/12**: la búsqueda por nombre resuelve la ficha "Monte Olivia Suites" (5,0 ★, 22 reseñas) en el mismo punto que `site.geo`. El mapa embebido y "Cómo llegar" la usan | — | `src/data/site.ts` |
| 3   | **Validar copy enriquecido** (tabla en `.docs/copy-changes.md`): comodidades, camas, balcones, aviso de escalera del D5, distancias de excursiones, textos de las 4 excursiones nuevas | Cliente | `src/data/*`, `messages/*`                            |
| 4   | **Validar desvíos de diseño** por accesibilidad (colores de eyebrows/labels, etc.)                                                                                                     | Cliente | `.docs/design-deviations.md`                          |
| 5   | **Teléfono**: el sitio usa +54 9 291 642 1561 (el del sitio actual); directorios turísticos muestran +54 9 291 575 9920. Confirmar                                                     | Cliente | `src/data/site.ts`                                    |
| 6   | **DNS y correo**: el dominio y la zona DNS los administra **Gustavo** (titular en NIC Argentina, vence 07/07/2027; DNS en servidoraweb/Pymesign). ⚠️ El correo `info@` está en el mismo hosting y el `MX` apunta al dominio principal: antes de mover el sitio hay que pasar `mail` a `A 167.250.5.20` y el `MX` a `mail.`. Pedido con los valores exactos: `.docs/pedido-gustavo.md`. El hosting viejo no se da de baja | Gustavo (Martín le pasa los valores) | `.docs/runbook.md` §0 y §4 |
| 6b  | **Plan de Vercel**: Hobby es solo para uso no comercial. Decidir Pro (USD 20/mes) y a nombre de quién quedan Vercel, Resend y GA4 | Martín + cliente | `.docs/runbook.md` §2 |

## Importante (no bloquea)

| #   | Qué                                                                                                                                                                                                                                                                                                                                                                                                                                             | Dónde                         |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| 7   | **Fotos por departamento: resuelto (26/10/2026, corregido 05/11 con el cliente: el comedor de sillas blancas `depto-1-10` volvió a D4 como `depto-4-12`; el balcón `depto-4-03` pasó a D3 como `depto-3-12`).** Carpetas `images/apartments/depto-N` con portada. Verificado contra el sitio oficial: D2 y D4 comparten 4 fotos (dormitorio King, twin, baño y lavadero) porque son unidades gemelas, igual que en el sitio oficial. A D4 le falta una foto propia de cocina horizontal. Mapa de nombres: `images/photo-map.csv` | `src/data/apartments.ts`      |
| 8   | ~~Links de Airbnb de D2 y D3~~ **resuelto 05/11** (40942339 y 41084545) + perfil nuevo del anfitrión en `site.social.airbnb` | `apartments.ts` → `airbnbUrl` |
| 9   | **Resend**: crear cuenta, verificar dominio y API key. Sin esto, "Dejar comentario" abre el mail del usuario (funciona, pero es menos cómodo)                                                                                                                                                                                                                                                                                                   | `.docs/runbook.md` §3         |
| 10  | Reseñas a publicar: elegí 21 de 58 (las más cortas). Revisar si el cliente quiere otras o quitar alguna. **Las estrellas (5★) son asignadas**: las reseñas del sitio anterior no tenían puntaje; validar con el cliente o reemplazar por reseñas de Google/Airbnb con su puntaje real                                                                                                                                                           | `src/data/reviews.ts`         |
| 11  | **Fotos sin derechos confirmados**: se excluyeron 19 landscapes (`landscape-7, 12, 13, 18, 22…36`: faro, tren, cartel, lobos marinos, otoño). Si son del cliente, sacarlas de `EXCLUDED_LANDSCAPES` y correr `npm run images:prepare && npm run images:manifest`                                                                                                                                                                                | `scripts/prepare-images.mjs`  |
| 12  | Fotos para **Tren del Fin del Mundo** y **Lagos** (hoy: río del parque y lago con tronco, genéricas)                                                                                                                                                                                                                                                                                                                                            | `src/data/tours.ts`           |
| 13  | **Video horizontal** para el hero (los 11 recibidos son verticales 720×1280)                                                                                                                                                                                                                                                                                                                                                                    | `site.heroVideo`              |
| 14  | **Cookies/consentimiento** para visitantes de UE/UK (hay huéspedes de Alemania, Suiza, UK). Opciones: nada (hoy), banner simple, o Consent Mode v2                                                                                                                                                                                                                                                                                              | `.docs/roadmap.md`            |
| 15  | ~~Políticas~~ **sección Preguntas frecuentes (05/11)**: publicadas las confirmadas; pago, seña, cancelación y estadía mínima siguen ocultas (ver preguntas abajo) | `src/data/faq.ts` |
| 16  | ~~GTM viejo y Google Ads~~ **resuelto 01/12**: el cliente no tiene campañas activas, no hay nada que migrar. El GTM (`GTM-NQZ5QBX`) queda con la web vieja; se le preguntó a Gustavo de quién es | — |

## Decisiones técnicas a revisar

| Tema                                       | Estado                                                                                                 | Opción                                                                                      |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| Plan Vercel                                | Hobby (pedido)                                                                                         | Pro si hay uso comercial o se pasa la cuota de imágenes                                     |
| Lighthouse mobile (laboratorio, localhost) | Perf 88–93, A11y/BP/SEO 100. LCP observado 130 ms; el simulado (3–4 s) lo penaliza el JS de React/Next | Medir en producción con PageSpeed Insights; si hace falta, `display: optional` en Marcellus |
| Títulos SEO                                | 65–78 caracteres (Google corta ~60 en mobile). Se priorizó incluir marca + keyword                     | Acortar si Search Console muestra baja CTR                                                  |
| Mosaico de departamentos en mobile         | Se respetó el diseño + botón "Ver las N fotos"                                                         | Alternativa: foto principal + tira deslizable                                               |
| Marquee de reseñas                         | 7 s por reseña, texto recortado a 7 líneas                                                             | Ajustar velocidad o largo con el cliente                                                    |

## Hallazgos menores de la revisión de código (25/10/2026)

| Tema                                                                                                                            | Impacto                                               | Opción                                                       |
| ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------ |
| El header `x-mo-internal: 1` saltea el modo mantenimiento (lo usa el proxy para pedir la página de mantenimiento)               | Bajo: solo permite ver el sitio durante mantenimiento | Firmar el header con un secreto de env                       |
| El HTML del 404 dentro de un idioma llega como shell y el contenido/título aparecen con JS (status 404 y noindex son correctos) | Bajo: no se indexa                                    | Revisar en una versión futura de Next/next-intl              |
| No hay `error.tsx` con el diseño del sitio (errores inesperados muestran la pantalla genérica de Next)                          | Bajo                                                  | Agregar `src/app/[locale]/error.tsx` con la plantilla de 404 |

## Fotos de áreas comunes en las galerías (actualizado 05/11/2026)

Todas las galerías terminan igual (`buildingPhotos` en `src/data/apartments.ts`): mesa servida (`desayuno-3`, la del D2), picada con vino **recortada** sin el ambiente (`mesa-vino`, sale de `desayuno-1`), lockers 1 y 2, **cochera** (`cochera`, foto DSC04204 del sitio actual) y la fachada. Las de desayuno del D1 (`desayuno-1`, `-6`, `-7`) eran de otro depto y salieron. `desayuno-2` y `-4` ya no tienen original en `images/building` (el pipeline las borró de `public/`; copia en el scratchpad de la sesión del 05/11). Fotos del D1 aclaradas en el pipeline (`ADJUST` en `scripts/prepare-images.mjs`).

## Respuestas de Martín (01/12/2026)

- **Precios:** los de la web son los vigentes. **Sin fechas especiales** por ahora.
- **Idioma:** se responde en el idioma de la consulta. No se publica: el sitio actual no lo menciona (la pregunta frecuente que se había sumado se quitó el mismo día).
- **Publicidad:** sin campañas activas (cierra #16).
- **Dominio y DNS:** los tiene Gustavo → `.docs/pedido-gustavo.md`.
- **D5:** la nota de la escalera sale de la card de la home. En la ficha va como "Info adicional", con el texto del sitio actual ("El departamento se encuentra en el 4° piso. Se accede con ascensor hasta el 3° piso y luego hay un tramo por escalera."). "Te ayudamos con el equipaje" no figura en el sitio actual y no se publicó.
- **Reseñas de Google:** se muestran. El sitio actual no las mostraba (solo su libro de comentarios). Entraron 3 recientes (Patricio M., Cecilia B., Isabel H.) y un acceso "5,0 · 22 opiniones en Google" con link a la ficha (`site.google` es manual: quedó como tarea de mantenimiento en el runbook §8 y la automatización en `roadmap.md`). Se dejó afuera una de 2023 que dice "caminando son 15 minutos" al centro.
- **findelmundo.tur.ar:** muestra `info@monteoliviasuites.com`, un dominio que no está registrado. Lo tiene que pedir el cliente, como titular del alojamiento (`cliente.md`, punto 22).

## Preguntas y pedidos para el cliente

Lista para enviar: **`.docs/cliente.md`** (23 puntos; la sección 1 es lo primordial de esta semana). Para Gustavo (dominio, DNS y correo): **`.docs/pedido-gustavo.md`**. Al recibir respuestas:

| Respuesta | Dónde se cambia |
| --- | --- |
| Teléfono / WhatsApp | `src/data/site.ts` → `whatsapp`, `phoneDisplay` (los tests lo leen de ahí) |
| Precios, temporadas, tramos de personas | `src/data/apartments.ts` → `prices`; `src/data/site.ts` → `seasons` |
| Cotización BNA | `messages/*.json` → `Rates.residents` y `src/data/faq.ts` → `pesos` |
| Pago, seña, cancelación, estadía mínima | `src/data/faq.ts`: completar `answer` (hoy `null` = oculto) |
| Equipaje antes del check-in | `src/data/services.ts` → `luggage` y `src/data/faq.ts` → `luggage` |
| Check-in fuera de horario, estacionamiento, normas | `src/data/faq.ts` |
| Vistas D1/D5, diferencia D1–D2 | `src/data/apartments.ts` → `layout` |
| Excursiones (si reservan o coordinan) | `messages/*.json` → `Tours.lead` y `src/data/tours.ts` |
| Reseñas de Google | `src/data/reviews.ts` (`source: 'google'`, con fecha y puntaje) |
| Foto del hero elegida | `src/data/site.ts` → `heroSlides` (dejar una; con una sola no hay controles) |
| Fotos nuevas | `images/…` → `npm run images:prepare && npm run images:manifest` |

**Para aprobar (no son preguntas):** foto final del hero, fotos del D1 aclaradas, recorte de la picada y cochera, textos nuevos (`copy-changes.md`).
