# Cambios de copy respecto del diseño aprobado

El copy del diseño se mantuvo. Se agregaron **datos verificados del sitio anterior** (monteoliviasuites.com.ar, Joomla) y se reemplazaron placeholders. Todo está en `messages/*.json` y `src/data/*`; cada fila indica dónde editar.

**Para validar con el cliente.** Marcar ✅ / ✏️ en la última columna.

## Datos agregados

| Dónde                     | Diseño                                                        | Ahora                                                                                                                                                                                                    | Fuente                                                                        | Archivo                                          | OK  |
| ------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------ | --- |
| Comodidades (cada depto)  | Wi-Fi, TV, calefacción, vajilla, ropa blanca, estacionamiento | + Smart TV, lavasecarropas y lavavajillas, cafetera Nespresso con cápsulas, limpieza y cambio de ropa blanca cada 3 días, caja de seguridad y cortinas black-out, locker con llave para esquís y valijas | Fichas de cada depto del sitio anterior                                       | `src/data/apartments.ts` → `commonAmenities`     |     |
| Línea de amenities (home) | "Wi-Fi libre · Cocina equipada · TV · …"                      | + Smart TV y lavasecarropas                                                                                                                                                                              | idem                                                                          | `messages/*.json` → `HomeApartments.amenityLine` |     |
| Camas (nuevo bloque)      | —                                                             | D1/D2: 1 King + 2 de plaza y media + sofá cama · D3: King + sofá cama Queen · D4: King + 2 de plaza y media · D5: King                                                                                   | Fichas del sitio anterior                                                     | `apartments.ts` → `beds`                         |     |
| D1 / D2 párrafo 2         | "cama matrimonial … dos camas individuales"                   | "cama King … dos camas de plaza y media"                                                                                                                                                                 | idem                                                                          | `apartments.ts` → `p2`                           |     |
| D3 y D4                   | sin balcón                                                    | "Gran balcón con vista" (comodidad + ambiente + texto)                                                                                                                                                   | idem                                                                          | `apartments.ts`                                  |     |
| D5 "Bueno saber" (nuevo)  | —                                                             | "Está en el 4° piso: el ascensor llega hasta el 3° y sigue un tramo corto de escalera. Te ayudamos con el equipaje."                                                                                     | Ficha D5 + reseña de huésped                                                  | `apartments.ts` → `notes`                        |     |
| D5 ambientes              | "Ambiente integrado"                                          | "Monoambiente · barra desayunadora · cama King"                                                                                                                                                          | Ficha D5                                                                      | `apartments.ts`                                  |     |
| Ubicación (bullets)       | "A minutos del centro y del puerto"                           | "A 200 m: supermercados, rotiserías y parada de taxis" + "A 20 minutos a pie del centro y del puerto"                                                                                                    | Home del sitio anterior                                                       | `messages/*.json` → `Location.b2`, `b3`          |     |
| Tarifas (nota al pie)     | —                                                             | "Para residentes argentinos, los valores se cobran en pesos según la cotización del día del Banco Nación."                                                                                               | Página Tarifas del sitio anterior                                             | `Rates.residents`                                |     |
| Excursiones               | 4 cards                                                       | 8 cards: + Glaciar Martial, Actividades de invierno, City tour, Lagos Escondido y Fagnano                                                                                                                | Página Excursiones del sitio anterior                                         | `src/data/tours.ts`                              |     |
| Reseñas                   | 12 de muestra, inventadas, con estrellas                      | 21 reales (2019–2023), en su idioma original, sin estrellas (no tenían puntaje)                                                                                                                          | Página Comentarios del sitio anterior (58 en total en `reviews-archive.json`) | `src/data/reviews.ts`                            |     |
| Redes                     | instagram.com / airbnb.com genéricos, Facebook "#"            | @monteoliviasuites, facebook.com/MonteOliviaSuites, perfil de Airbnb del anfitrión                                                                                                                       | Sitio anterior                                                                | `src/data/site.ts`                               |     |
| Botón Airbnb por depto    | Airbnb genérico                                               | Anuncio propio de D1, D4 y D5; D2 y D3 van al perfil (faltan sus links)                                                                                                                                  | Búsqueda en Airbnb                                                            | `apartments.ts` → `airbnbUrl`                    |     |

## Textos de interfaz nuevos (no estaban en el diseño)

| Texto                                                                                    | Dónde                  |
| ---------------------------------------------------------------------------------------- | ---------------------- |
| Se quitó la nota "Reseñas de muestra…" del diseño (sin reemplazo)                        | Huéspedes              |
| Campo "Email (opcional, no se publica)" en el modal de reseña                            | Modal                  |
| Se quitó la nota de la galería ("Los recuadros punteados esperan fotos reales…")         | Galería                |
| "Ir a un departamento" + atajos "Departamento N · Hasta X huéspedes"                     | Departamentos          |
| "Ver las N fotos", "Camas", "Bueno saber", breadcrumb, "Departamento anterior/siguiente" | Departamentos y fichas |
| "La salida tiene que ser posterior a la llegada."                                        | Formularios            |
| Línea "Noches: N" en el mensaje de WhatsApp/email                                        | Mensaje armado         |

## Metadata SEO (títulos y descripciones)

En `messages/*.json` → `Meta`. Orientados a "departamentos en Ushuaia", "alquiler temporario Ushuaia", "apartments in Ushuaia".

## A confirmar con el cliente

- Distancias de excursiones del diseño ("Puerto a 5 min", "Parque Nacional 12 km · 20 min", "Tren 8 km · 15 min", "Laguna Esmeralda 18 km · 25 min").
- Textos nuevos de excursiones (Glaciar Martial, invierno, city tour, lagos).
- Que la limpieza cada 3 días y el resto del equipamiento siguen vigentes.
- Qué reseñas publicar (se eligieron las más cortas y recientes).

## Iteración 1.2 · feedback del cliente (05/11/2026)

| Dónde | Antes | Ahora | Archivo |
| --- | --- | --- | --- |
| Hero y footer | Tu lugar en el fin del mundo | **Tu refugio en el Fin del Mundo** / Your retreat at the End of the World | `Hero.*`, `Footer.tagline` |
| Bajada del hero | … en una zona tranquila de Ushuaia, con las montañas siempre a la vista | … en una zona tranquila de Ushuaia, con supermercados a dos cuadras y el centro a 7 minutos en auto | `Hero.lead` |
| Botones de WhatsApp | Reservar / Reservar por WhatsApp / Consultar por WhatsApp | **Consultanos por WhatsApp** (header, hero, cards, menú, FAQ) | `Common.askWhatsapp`, `Nav.waCta` |
| Sección del formulario | Reservas · Reservá tu estadía | **Consultas · Consultanos por tu estadía** | `Booking.eyebrow/title` |
| Menú | Departamentos · Tarifas · Huéspedes · Reservar | Departamentos · Tarifas · **Ubicación** · **Opiniones** + CTA de WhatsApp | `Nav` |
| Datos rápidos | Wi-Fi · Gratis en todas las unidades / Lockers · Y lavasecarropas para tu equipo | **Wi-Fi gratis** · En todas las unidades / Lockers · Para esquís, botas y valijas | `Facts` |
| Franja nueva | — | "Incluido en tu estadía": Wi-Fi, ropa blanca, limpieza cada 3 días, Nespresso, lavasecarropas, lavavajillas, guardado de equipaje | `src/data/services.ts` |
| Cards de la home | Línea de comodidades igual en las 5 | Distribución propia (dormitorios, camas, sofá cama, balcón, vista) + "Hasta 6 huéspedes" + aviso de escalera del D5 | `apartments.ts` → `layout`, `notes` |
| Tarifas | "4 pax", "5/6 pax", "2 pax" | "1 a 4 personas", "5 o 6 personas", "1 o 2 personas", "Hasta 4 personas", "2 personas" + "Valores por departamento y por noche, en dólares (U$S)" en la bajada de Tarifas (los meses ya estaban en cada tarjeta de temporada) | `tierLabel()`, `Rates.unit` |
| Ubicación | 4 viñetas ("A 20 minutos a pie del centro y del puerto") | Distancias con modo: supermercados 200 m · 3 min a pie; centro 7 min en auto · 35 min a pie; puerto 7 min en auto · 40 min a pie; aeropuerto 10 min en auto | `src/data/location.ts` |
| Excursiones | "Coordinamos excursiones y traslados… armamos tu itinerario"; columna "Contacto" con "reservamos por vos / lo coordinamos" | "Te recibimos con folletería e información turística y te ayudamos a organizar tu estadía…"; columna **"Cómo ir"** sin promesas | `Tours.lead`, `tours.ts` |
| Preguntas frecuentes (nueva) | — | 7 respuestas confirmadas (Airbnb + sitio anterior). Pago, seña, cancelación y estadía mínima quedan ocultas | `src/data/faq.ts` |
| Opiniones | 21 reseñas 2019–2023 con 5★ asignadas | 3 reseñas de Airbnb 2026 primero (5★ reales, con fuente). Las del sitio anterior van sin estrellas. Salen Andrea ("20 min en auto") y Jochen ("15 min a pie") porque contradecían las distancias | `src/data/reviews.ts` |
| Formulario | Huéspedes y depto independientes; email abría el correo | Deptos que no entran quedan deshabilitados "(hasta N)"; campo "Tu email"; envío real (Resend) con fallback; "¿Todavía organizando el viaje?" → WhatsApp | `BookingForm`, `send-enquiry.ts` |

### Ajustes del 01/12/2026

| Dónde | Ahora | Archivo |
| --- | --- | --- |
| Header, cards de la home, Ubicación | "Consultanos" (EN "Message us") + ícono de WhatsApp | `Common.ask`, `Common.viaWhatsapp` |
| Ubicación | Título "Cerca de todo, sin el ruido del centro" (EN "Close to everything, away from the downtown bustle") | `Location.title` |
| /departamentos | "Incluido en todos los departamentos · Todo lo necesario, en cualquiera que elijas · Los cinco tienen los mismos servicios. Lo que cambia es la distribución, las camas y el balcón." | `ApartmentsPage.included*` |
| Comodidades de cada depto | Mismos textos que los servicios (Wi-Fi gratis, ropa blanca, limpieza cada 3 días, Nespresso, lavasecarropas, lavavajillas, locker, guardado de equipaje, estacionamiento) + Smart TV, calefacción, cocina, caja de seguridad | `services.ts` → `commonAmenities` |
| Hero | Se quitó "Ushuaia · Tierra del Fuego" | — |

### Definiciones del 01/12/2026 (segunda tanda)

| Dónde | Ahora | Archivo |
| --- | --- | --- |
| D5, ficha y /departamentos | "Bueno saber" → **"Info adicional"**, con el texto del sitio actual: "El departamento se encuentra en el 4° piso. Se accede con ascensor hasta el 3° piso y luego hay un tramo por escalera." (EN, también del sitio actual: "The apartment is located on the 4th floor. It is accessed by elevator to the 3rd floor and then by stairs.") | `apartments.ts` → `notes`, `Apartment.goodToKnow` |
| Card del D5 (home) | sin la nota de la escalera | — |
| Locker | "con llave **en planta baja**" (dato del sitio actual) | `faq.ts`, `services.ts` |
| Opiniones | 3 reseñas de Google (2025–2026) + "★ 5,0 · 22 opiniones en Google · Ver todas en Google" | `reviews.ts`, `site.google`, `Guests.googleCount/googleSee` |

### Revisión del inglés (01/12/2026)

Se repasaron todos los textos en inglés contra el español y contra el sitio actual en producción.

| Criterio | Antes | Ahora |
| --- | --- | --- |
| Variante | mezcla de británico y americano ("enquiries", "cosy", "travelling", "centres", "take-away") | **inglés americano**, como el sitio actual ("cozy", "elevator", "downtown"): "inquiry", "traveling", "resorts", "takeout" |
| Moneda | "U$S 140" (notación argentina) | "US$140" en inglés; en español sigue "U$S 140" (`money()` en `apartments.ts`) |
| Tramos de tarifa | "1–4 people" | "1–4 guests", como en el resto del sitio |
| Camas | "large single beds" | "twin beds" (así las llama el sitio actual) |
| Calcos del español | "Comfortable and complete", "Served table", "we advise you", "all services included" | "Comfortable and fully equipped", "Table setting", "ask us for advice", "all amenities included" |
| Sección de consultas | "Enquiries" | "Contact" en el menú y el título; "inquiry" en las frases |
| D5 | "It is accessed by elevator to the 3rd floor and then by stairs." (sitio actual) | "The elevator goes up to the 3rd floor, and from there it is one flight of stairs." |
| Accesibilidad | el nav de escritorio se anunciaba "Principal" también en inglés; el cambio a inglés se anunciaba en español con voz inglesa | "Main" en inglés; "View this site in English" |

Un test (`tests/unit/content.test.ts`) verifica que no vuelvan las grafías británicas ni "U$S" a los textos en inglés, y que los dos idiomas tengan las mismas claves.
