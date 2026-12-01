# Desvíos respecto del diseño aprobado

Referencia: `design/*.dc.html` (abrir en el navegador) y `design/extracted/*/template.html`.
Todo lo demás replica el diseño: tokens, tipografías, tamaños, espaciados, radios, SVG animados y timings.

## Accesibilidad (público mayor)

| Elemento                                               | Diseño                               | Implementado                                                                                                     | Por qué                          | Cómo revertir                          |
| ------------------------------------------------------ | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------- | -------------------------------- | -------------------------------------- |
| Eyebrows sobre fondo claro (14 px)                     | `#D97F1E` (2,7:1)                    | `#A85C08` (4,6:1)                                                                                                | WCAG AA para texto chico         | `--color-orange-text` en `globals.css` |
| Labels chicos (12–13 px)                               | `#8FA3AC` (2,4–2,6:1)                | `#587079` (4,8:1)                                                                                                | idem                             | `--color-muted`                        |
| Nota de reseñas sobre navy                             | blanco 35 % (2,8:1)                  | blanco 65 %                                                                                                      | idem                             | `Guests.tsx`                           |
| Copyright footer                                       | blanco 50 %                          | blanco 60 %                                                                                                      | margen sobre 4,5:1               | `SiteFooter.tsx`                       |
| Inputs del widget de departamento                      | 15 px                                | 16 px                                                                                                            | iOS hace zoom en inputs <16 px   | `ApartmentBooking.tsx`                 |
| Áreas táctiles                                         | dots 8 px, redes 42 px, ES/EN ~32 px | dots con 32 px de alto clickeable, redes 44 px, ES/EN 40×44 px                                                   | dedos de personas mayores        | —                                      |
| Dots del carrusel                                      | decorativos                          | botones (se puede elegir foto) + swipe                                                                           | usabilidad mobile                | `ApartmentCarousel.tsx`                |
| Marquees (reseñas y galería)                           | solo pausa con hover                 | + pausa con foco, con toque (mobile) y fuera de pantalla; con "reducir movimiento" quedan quietos y scrolleables | WCAG 2.2.2 y performance         | `Marquee.tsx`                          |
| Header                                                 | blur siempre                         | blur solo en desktop; en mobile crema sólido 97 %                                                                | performance y bugs de Safari iOS | `globals.css` `.mo-nav`                |
| Skip link, focus visible, `<dialog>` con foco atrapado | —                                    | agregados                                                                                                        | teclado / lectores de pantalla   | —                                      |

## UX / contenido

| Elemento                                            | Diseño                                  | Implementado                                                                                            |
| --------------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Fichas individuales `/departamentos/departamento-N` | no existían                             | Mismo bloque del diseño como página completa + breadcrumb + anterior/siguiente + cierre (pedido de SEO) |
| Atajos a cada departamento                          | —                                       | Fila de chips debajo del hero de `/departamentos`                                                       |
| Botón "Ver las N fotos"                             | —                                       | Sobre el mosaico (cada depto tiene 6–8 fotos, el mosaico muestra 5)                                     |
| Bloque "Camas" y "Bueno saber"                      | —                                       | En cada departamento (D5: aviso de escalera)                                                            |
| Reseñas                                             | estrellas + texto corto                 | sin estrellas (no hay puntaje real), nombre · ciudad · fecha, texto recortado a 7 líneas                |
| Excursiones                                         | 4 cards sin flechas                     | 8 cards + flechas en desktop                                                                            |
| Mapa                                                | iframe OSM con pin "referencial" y nota | iframe OSM con pin en Primer Argentino (a confirmar), sin nota                                          |
| Ubicación                                           | 3 bullets                               | 4 bullets con datos reales                                                                              |
| Tarifas                                             | —                                       | Nota al pie de cobro en pesos para residentes                                                           |
| Lightbox en mobile                                  | flechas a los costados                  | flechas abajo (no tapan la foto) + swipe                                                                |
| Facebook en footer                                  | "f" con link vacío                      | ícono con link real                                                                                     |
| Hero                                                | 100vh                                   | 100svh (evita saltos con la barra del navegador mobile)                                                 |
| Logo                                                | PNG del diseño                          | mismo PNG optimizado (no hay SVG)                                                                       |

## Iteración 1.1 (pedidos de Martín, 25/10/2026)

| Elemento                                 | Antes (diseño)                    | Ahora                                                                                                                                                                         |
| ---------------------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eyebrow del hero (home y /departamentos) | texto naranja 15 px sobre la foto | píldora con fondo navy translúcido, ícono de ubicación, 14–17 px                                                                                                              |
| Título del hero                          | aparece todo junto                | "Tu lugar en" se pinta de entrada y se desliza; "el fin del mundo" aparece palabra por palabra con fundido suave (opacidad + desenfoque + leve subida), sin cursor (CSS puro) |
| Indicador de scroll                      | línea vertical                    | botón circular con flecha que flota y un anillo que pulsa; lleva a "Datos rápidos"                                                                                            |
| Datos rápidos                            | 4 + 1 en dos filas                | desktop (≥1024): los 5 en una fila con ícono arriba y separadores; mobile igual que el diseño                                                                                 |
| Ícono "Lockers de ski"                   | locker con esquís dentro          | locker + par de esquís naranjas apoyados que se balancean + copo de nieve                                                                                                     |
| Sección Departamentos (home)             | sin animación                     | título/bajada suben al entrar; foto y texto de cada departamento entran desde su lado                                                                                         |
| Reseñas                                  | sin estrellas (iteración 1)       | ★★★★★ en cada reseña (puntaje asignado, ver pendientes), pausa con hover y flechas anterior/siguiente sobre un degradé en los bordes                                          |
| Galería                                  | paisajes + interiores             | solo paisajes                                                                                                                                                                 |
| Botón de WhatsApp                        | 20 px del borde                   | 24 px (mobile 20 px)                                                                                                                                                          |
| Logo del footer                          | logo sobre recuadro blanco        | logo blanco con sol y "SUITES" en naranja (`npm run brand:logo`)                                                                                                              |
| Hero de /departamentos                   | bahía de Ushuaia                  | foto `apartment-24` (living con balcón)                                                                                                                                       |
| Atajos a departamentos                   | chips con scroll horizontal       | selector de 5 columnas siempre visible, fijo bajo el header, marca el departamento en pantalla                                                                                |
| Ficha individual                         | mismo mosaico que /departamentos  | galería propia: desktop 1 grande + 4 (66 % del alto), mobile carrusel a ancho completo y alto; precios y consulta fijos a la derecha                                          |
| Marquees (reseñas y galería)             | animación CSS                     | motor propio (requestAnimationFrame): flechas y swipe avanzan una tarjeta; las dos filas de la galería son clickeables siempre (antes la copia del loop tenía `inert`)        |
| Navegación entre páginas                 | corte seco                        | fundido sutil con View Transitions (sale 160 ms, entra 380 ms con leve subida); header y WhatsApp quedan fijos                                                                |

## Iteración 1.2 (feedback del cliente, 05/11/2026)

| Elemento | Diseño | Ahora |
| --- | --- | --- |
| Hero de la home | foto fija del Monte Olivia | carrusel de 3 fotos de departamentos (fundido + zoom lento), números 1·2·3 y pausa arriba a la derecha, degradé más fuerte en la zona del texto. Cuando el cliente elija, dejar una sola en `site.heroSlides` |
| Orden de la home | … Tarifas → Huéspedes → Reservas → Galería → Excursiones → Ubicación | Hero → Datos + Servicios → Departamentos → Tarifas → **Ubicación → Opiniones → Preguntas frecuentes → Consultas** → Galería → Excursiones |
| Servicios | — | franja "Incluido en tu estadía" debajo de los 5 datos rápidos |
| Cards de departamentos | número + "huéspedes" + comodidades | "Hasta N huéspedes", distribución con ícono, aviso del D5 (la leyenda de temporadas arriba de la lista se ocultó el 01/12) |
| Ubicación | viñetas + mapa OSM | tabla de distancias con íconos + Google Maps detrás de una fachada propia ("Ver mapa") y link "Abrir en Google Maps" |
| Preguntas frecuentes | — | sección nueva con acordeón |
| Reseñas | ★★★★★ en todas | estrellas solo con puntaje real (Airbnb) y fuente visible |
| Header | CTA "Reservar" a la sección | CTA "Consultanos por WhatsApp" (abre WhatsApp; "WhatsApp" entre 1081 y 1279 px) |
| Hero de /departamentos | `depto-3-portada` | `depto-4-portada` (para no repetir las fotos del hero de la home) |

### Ajustes de Martín (01/12/2026)

| Elemento | Antes (1.2) | Ahora |
| --- | --- | --- |
| Hero de la home | píldora "Ushuaia · Tierra del Fuego" arriba del título | sin píldora (el título va solo) |
| Hero de /departamentos | píldora "Monte Olivia Suites · Ushuaia" arriba del título | sin píldora |
| "Bueno saber" del D5 | recuadro naranja en la ficha + nota en la card de la home | "Info adicional": párrafo como el resto de la descripción, solo el título en color; fuera de la card |
| Opiniones | solo el carrusel | + acceso a la ficha de Google (★ 5,0 · 22 opiniones) a la derecha del título |
| Clave de tarifas (home, arriba de las cards) | caja con la moneda y las temporadas | **oculta** (01/12): Tarifas ya detalla meses y moneda. El componente `SeasonLegend` queda sin uso por si el cliente la pide de vuelta |
| CTA del header | "Consultanos por WhatsApp" | "Consultanos" + ícono (el lector de pantalla oye "Consultanos por WhatsApp") |
| Botón de WhatsApp en cards y Ubicación | texto largo / teléfono | "Consultanos" + ícono verde de WhatsApp. Hero, FAQ y cierre de /departamentos conservan el texto completo |
| Servicios | franja en la home debajo de los 5 datos | sale de la home. Bloque "Incluido en todos los departamentos" en /departamentos (lista de una línea con ícono) + mismo texto en "Comodidades" de cada depto |
| Ubicación | tarjeta sin encabezado, fondo blanco igual que Tarifas, mapa detrás de "Ver mapa" | encabezado propio (eyebrow + título + bajada), fondo crema, mapa de Google cargado de entrada con la ficha del negocio, sin "Abrir en Google Maps" (tarjeta y mapa del mismo alto) |
