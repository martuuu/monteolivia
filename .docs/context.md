# Contexto del proyecto

**Cliente:** Monte Olivia Suites — 5 departamentos boutique en Primer Argentino 108, Ushuaia (Tierra del Fuego). Anfitriones: Matías y Gabriela. En Airbnb desde 2019 (Superhost).

**Objetivo de la iteración 1:** reemplazar el sitio Joomla (2019, `/es/` y `/en/`, sin SEO técnico, Universal Analytics muerto) por un sitio rápido, bilingüe y medible, fiel al diseño aprobado en Claude Design.

**Prioridades del cliente (en orden):**

1. Los departamentos: página propia y excelente UX en mobile.
2. SEO: aparecer en "departamento en Ushuaia" / "alquiler temporario Ushuaia".
3. Público mayor: tipografía grande (base 18 px), contraste, botones grandes.
4. Analytics: clicks, tiempo por sección y origen (web, Instagram, otros).

**Conversión:** no hay motor de reservas. La consulta sale por WhatsApp (principal), email o Airbnb. Por eso los eventos clave son `whatsapp_click` y `booking_submit`.

**Tarifas** (U$S por noche, residentes argentinos pagan en pesos al cambio BNA):

|                              | Baja (abr–jun, oct–nov) | Alta (jul–sep, dic–mar) |
| ---------------------------- | ----------------------- | ----------------------- |
| D1 y D2 (hasta 6)            | 1 a 4 personas 140 · 5 o 6 personas 170 | 1 a 4 personas 150 · 5 o 6 personas 185 |
| D3 (hasta 4)                 | 1 o 2 personas 100 · 3 o 4 personas 125 | 1 o 2 personas 110 · 3 o 4 personas 135 |
| D4 (hasta 4)                 | 135                     | 145                     |
| D5 (2, monoambiente 4° piso) | 69                      | 79                      |

**Fuentes:**

- Diseño aprobado: `design/*.dc.html` (+ `design/extracted/`).
- Sitio anterior (datos, reseñas, excursiones): monteoliviasuites.com.ar/es/ — se reemplaza en el lanzamiento; reseñas archivadas en `src/data/reviews-archive.json`.
- Fotos originales: `images/` (no se versiona; renombradas `apartment-N`, `landscape-N`, `video-N`, mapa en `images/rename-map.csv`).

**Decisiones tomadas (25/10/2026):** idiomas por ruta (ES `/`, EN `/en`); GA4 directo; página de departamentos + 5 fichas; reseñas reales + formulario por email (Resend); copy enriquecido con datos reales; hero con imagen (componente de video listo, inactivo: los videos del cliente son verticales); solo fotos propias; Vercel Hobby.

**Normas de la casa** (publicaciones de Airbnb, 11/2026): check-in 14 a 20 h (fuera de horario, recargo de U$S 20), check-out hasta las 10 h, sin mascotas, no fumar ni vapear, silencio de 23 a 8 h, sin fiestas ni visitas, documento de todos los huéspedes. Airbnb además dice "solo familias, no grupos de jóvenes" (no se publica en el sitio hasta que el cliente lo decida). Cámaras en cochera, ingreso y pasillos.

**Ubicación verificada:** -54.8187886, -68.3337861. Distancias (OSRM): centro 7 min en auto / ~35 min a pie, puerto 7 min en auto / ~40 min a pie, aeropuerto ~10 min en auto, supermercados y taxis a 2 cuadras.

**Iteración 1.2 (05/11/2026):** feedback del cliente. Lenguaje de "consultar" en lugar de "reservar", servicios destacados arriba, diferencias y tarifas claras en las cards, ubicación con distancias y Google Maps, opiniones recientes, preguntas frecuentes y nuevo orden de la home. Detalle en `copy-changes.md`, `design-deviations.md` y `pending.md`.

**Confirmado por Martín (01/12/2026):** los precios publicados son los vigentes, sin fechas especiales; se responde en el idioma de la consulta; sin campañas de publicidad activas. Dominio: titular Gustavo (NIC Argentina, vence 07/07/2027), DNS en servidoraweb (Pymesign), correo `info@` en el mismo hosting que la web vieja.
