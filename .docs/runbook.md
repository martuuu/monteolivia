# Runbook · puesta en producción

Pasos para publicar monteoliviasuites.com.ar en Vercel y reemplazar el sitio Joomla. Pensado para hacerlo una vez, en orden. Tiempo estimado: 2–3 h + propagación de DNS.

## 0. Antes de empezar

- [ ] Rama `develop` al día y build local verde:
  ```bash
  nvm use && npm ci && npm run lint && npm run typecheck && npm test && npm run test:e2e
  ```
- [ ] Datos del cliente confirmados (ver `.docs/pending.md`, sección "Bloquea el lanzamiento").
- [ ] Acceso al panel DNS del dominio, o que lo cambie Gustavo (ver "Quién cambia el DNS").
- [ ] Cuenta de Google con acceso a GA4 y Search Console (idealmente la del cliente).
- [ ] Decidir el plan de Vercel (ver nota del paso 2) y quién es dueño de cada cuenta (Vercel, Resend, GA4).

### Quién cambia el DNS y dónde

| Qué | Dónde | Quién |
| --- | --- | --- |
| Titular del dominio `monteoliviasuites.com.ar` | NIC Argentina (vence **07/07/2027**) | **Gustavo** (Nastasi), no el cliente |
| Zona DNS (registros `A`, `MX`, `CNAME`, `TXT`) | Panel de **servidoraweb** (hosting de Pymesign, contacto técnico del SOA `info@pymesign.com`). Los NS no se mueven | **Gustavo** carga los cambios, o le da acceso a Martín. Martín le pasa los valores: **`.docs/pedido-gustavo.md`** |
| Correo `info@` | Mismo hosting que el Joomla (`167.250.5.20`) | Nadie lo toca. El hosting **sigue activo** |
| Dominio en Vercel, SSL, redirect `www` | Vercel → Settings → Domains | Martín |
| Registros de Resend (`send.`) y Search Console (`TXT`) | Panel de servidoraweb | Gustavo, con los valores que le pase Martín |

### Estado del DNS (relevado el 01/12/2026)

| Registro | Valor actual | Qué pasa al publicar |
| --- | --- | --- |
| `NS` | `dns1/dns2.servidoraweb.net` | No se toca (los registros se editan en el panel de servidoraweb) |
| `A @` | `167.250.5.20` (hosting Joomla + **correo**) | Pasa a Vercel |
| `www` | CNAME → `monteoliviasuites.com.ar` | Pasa a `cname.vercel-dns.com` |
| `MX` | `0 monteoliviasuites.com.ar` | ⚠️ **Hoy apunta al dominio principal**: si se cambia el `A @` sin tocar esto, el correo `info@` deja de funcionar |
| `mail` | CNAME → `monteoliviasuites.com.ar` | ⚠️ mismo problema: pasarlo a `A 167.250.5.20` |
| `webmail`, `cpanel` | `A 167.250.5.20` | No se tocan |
| `TXT` SPF | `v=spf1 ip4:167.250.5.20 +a +mx ~all` | Se mantiene (el `ip4` cubre el servidor de correo) |
| `TXT` google-site-verification | ya existe | **Alguien ya verificó Search Console**: averiguar quién (cliente, Gustavo o agencia anterior) antes de crear otra propiedad |
| `_dmarc` | `v=DMARC1; p=none;` | Se mantiene |

El correo del cliente vive en el mismo hosting que el sitio viejo: **el hosting no se puede dar de baja** mientras el correo siga ahí (o hasta migrarlo a Google Workspace, Zoho, etc.).

## 1. GitHub

```bash
git checkout main && git merge --ff-only develop   # o PR develop → main
git push origin main develop
```

Vercel publica producción desde `main`; `develop` genera previews.

## 1b. Link de desarrollo para el cliente (preview de `develop`)

- Cada push a `develop` genera una preview. Las previews **no se indexan**: con `VERCEL_ENV=preview`, `robots.txt` devuelve `Disallow: /` y cada página lleva `noindex` (`isPreviewDeploy` en `src/data/site.ts`).
- Si la preview está protegida (Settings → Deployment Protection → Vercel Authentication), el cliente ve un login de Vercel. Para compartirla: en el deployment, **Share** → copiar el link (incluye el acceso). La otra opción es desactivar la protección solo para previews.
- Probar el link en una ventana privada antes de mandarlo.

## 2. Vercel (plan Hobby)

1. **Add New → Project → Import** `martuuu/monteolivia`. Framework: Next.js (autodetectado). Root: `/`.
2. **Settings → General → Node.js Version: 24.x** (coincide con `engines` y `.nvmrc`).
3. **Settings → Environment Variables** (Production y Preview):

   | Variable               | Production                                           | Preview                    | Notas                                         |
   | ---------------------- | ---------------------------------------------------- | -------------------------- | --------------------------------------------- |
   | `NEXT_PUBLIC_SITE_URL` | `https://monteoliviasuites.com.ar`                   | URL del preview o la misma | Canonical, sitemap, OG                        |
   | `NEXT_PUBLIC_GA_ID`    | `G-XXXXXXXXXX`                                       | vacío (no ensuciar datos)  | Se lee en build                               |
   | `NEXT_PUBLIC_GA_DEBUG` | `0`                                                  | `1` si querés DebugView    |                                               |
   | `RESEND_API_KEY`       | `re_...`                                             | opcional                   | Sin key → el formulario de reseñas usa mailto |
   | `REVIEW_FROM_EMAIL`    | `Monte Olivia Suites <web@monteoliviasuites.com.ar>` | idem                       | Dominio verificado en Resend                  |
   | `REVIEW_TO_EMAIL`      | `info@monteoliviasuites.com.ar`                      | tu email para pruebas      |                                               |
   | `ENQUIRY_TO_EMAIL`     | vacío (= `REVIEW_TO_EMAIL`)                          | tu email para pruebas      | Destino de las consultas por email            |
   | `MAINTENANCE_MODE`     | `0`                                                  | `0`                        | `1` = sitio en mantenimiento (503)            |

4. **Deploy**. Verificar en la URL `*.vercel.app` (checklist del paso 6).
5. **Settings → Deployment Protection**: dejar previews protegidos (evita indexación de previews).

> ⚠️ **Plan:** los términos de Vercel limitan Hobby a uso personal **no comercial**, y el sitio de un negocio de alquiler es comercial. Para producción conviene **Pro** (USD 20/mes por miembro) en un equipo a nombre del cliente o de Martín con la factura trasladada. Si se queda en Hobby es un riesgo aceptado (Vercel puede pausar el proyecto). Cuota de imágenes de Hobby: 5.000 transformaciones/mes (hoy <1.000).

## 3. Resend (reseñas y consultas por email) · opcional

1. Crear cuenta en resend.com (plan gratis: 3.000 mails/mes, 100/día; sobra) → **Domains → Add** `monteoliviasuites.com.ar`.
2. Pasarle a Gustavo los registros que indica para cargarlos en servidoraweb: `TXT resend._domainkey` (DKIM), `MX send` y `TXT send` (SPF del subdominio). No tocan el `MX` ni el SPF del correo `info@`.
3. Crear API key (permiso "Sending access") → `RESEND_API_KEY` en Vercel → redeploy.
4. Probar "Dejar comentario" en producción → debe llegar a `REVIEW_TO_EMAIL`.
5. Probar "Enviar por email" en Consultas (home) y en una ficha → llega a `ENQUIRY_TO_EMAIL` (o `REVIEW_TO_EMAIL`) con el email del visitante como *Responder a*. Sin key, el sitio abre el correo del visitante con la consulta lista.

## 4. Dominio y DNS

1. **48 h antes**: bajar el TTL de los registros `@` y `www` a 300 s en servidoraweb.
2. Vercel → **Settings → Domains → Add** `monteoliviasuites.com.ar` y `www.monteoliviasuites.com.ar` (redirect 308 de `www` → apex).
> Los pasos 1, 3, 4 y 6 de esta sección los hace **Gustavo** en el panel de servidoraweb (o Martín con su acceso). El mensaje con los valores exactos está en `.docs/pedido-gustavo.md`.

3. **Primero el correo (24–48 h antes del cambio, con TTL bajo):**
   - `mail` → cambiar el CNAME por `A 167.250.5.20`.
   - `MX @` → `0 mail.monteoliviasuites.com.ar.` (en lugar del dominio principal).
   - Probar enviar y recibir en `info@` (y que el cliente siga entrando a su webmail y a su programa de correo).
4. **Después el sitio** (sin mover los NS):
   - `A @ 76.76.21.21` (o el valor que muestre Vercel)
   - `CNAME www cname.vercel-dns.com.`
   - **No tocar** `webmail`, `cpanel`, `TXT` de SPF/DMARC ni el `google-site-verification`.
5. Esperar el certificado SSL (Vercel lo emite solo) y verificar `https://monteoliviasuites.com.ar` y `https://www.…` (redirige).
6. Volver a probar el correo `info@` (enviar y recibir) **el mismo día**.
7. Rollback = volver el `A @` a `167.250.5.20`. El hosting viejo **sigue activo** por el correo (ver "Estado del DNS").

> Puertos: no hay servidor propio. Vercel atiende 443 (HTTPS) y redirige 80 → 443; el SSL se renueva solo. Local: `npm run dev` en el 3000; los e2e levantan su propio puerto.

## 5. Google

**GA4** (detalle en `.docs/analytics.md`):

- [ ] Propiedad GA4 + flujo web → `NEXT_PUBLIC_GA_ID`.
- [ ] Dimensiones y métricas personalizadas creadas **antes** del lanzamiento.
- [ ] Eventos clave: `whatsapp_click`, `booking_submit`, `email_click`, `airbnb_click`.
- [ ] Medición mejorada: desactivar "Clics salientes" e "Interacciones con formularios".
- [ ] Quitar del contenedor GTM viejo (`GTM-NQZ5QBX`) la etiqueta UA si se sigue usando en otro lado.

**Search Console**:

- [ ] Propiedad de dominio `monteoliviasuites.com.ar` (verificación por TXT en DNS).
- [ ] Enviar `https://monteoliviasuites.com.ar/sitemap.xml`.
- [ ] Inspeccionar `/`, `/departamentos`, `/en` y pedir indexación.
- [ ] A los 7 días: revisar "Páginas" (las URLs `/es/...` viejas deben figurar como "Página con redirección").
- [ ] Vincular con GA4.

**Perfil de Empresa de Google** (lo hace el cliente, impacta mucho en "departamentos en Ushuaia"):

- [ ] Sitio web → `https://monteoliviasuites.com.ar`. Nombre, dirección y teléfono idénticos al sitio.
- [ ] Categoría "Apartamento de alquiler vacacional" / "Complejo de apartamentos". Fotos nuevas.
- [ ] Pedir reseñas en Google a huéspedes recientes.

**Bing Webmaster Tools**: importar desde Search Console.

**Mapa:** el embebido de Google Maps (`site.mapsEmbedUrl`) no usa API key ni cuenta de Google Cloud. No hay nada que configurar.

## 6. Checklist post-deploy (producción)

```bash
BASE=https://monteoliviasuites.com.ar
for u in / /en /departamentos /en/apartments /departamentos/departamento-1 /sitemap.xml /robots.txt; do curl -s -o /dev/null -w "%{http_code} $u\n" $BASE$u; done   # todo 200
for u in /es/ /es/departamentos/departamento-2 /es/tarifas /en/rates /index.php; do curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" $BASE$u; done  # 301/308
curl -s -o /dev/null -w "%{http_code}\n" $BASE/no-existe   # 404
curl -sI http://www.monteoliviasuites.com.ar | head -3       # redirige a https apex
```

- [ ] PageSpeed Insights (mobile) en `/` y `/departamentos`: Performance ≥90, resto 100.
- [ ] Compartir el link en WhatsApp → se ve la imagen OG.
- [ ] Rich Results Test en `/` → LodgingBusiness sin errores.
- [ ] GA4 Tiempo real: entrar desde el celular y ver page_view + section_view.
- [ ] Probar `/ig` desde la app de Instagram (bio) → GA4 Tiempo real muestra fuente `instagram`.
- [ ] `.docs/QA.md` completo en iPhone y Android.
- [ ] Correo `info@`: enviar y recibir un mail de prueba (el cambio de DNS no lo tiene que afectar).
- [ ] "Enviar por email" en Consultas llega a la casilla (con Resend) o abre el correo (sin Resend).

## 7. Instagram y redes

- Bio de Instagram: `monteoliviasuites.com.ar/ig`
- Historias / reels: `monteoliviasuites.com.ar/ig?c=<nombre-campaña>`
- Facebook: `monteoliviasuites.com.ar/fb` · Airbnb (perfil): `monteoliviasuites.com.ar/airbnb` · WhatsApp estados: `/wa`

## 8. Operación

| Tarea                                 | Cómo                                                                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Cambiar precios, textos o comodidades | `src/data/apartments.ts` / `messages/*.json` → commit → push a `main`                                                                 |
| Agregar una reseña recibida           | `src/data/reviews.ts` (copiar formato)                                                                                                |
| Fotos nuevas                          | Copiar a `images/apartments` o `images/landscapes` → `npm run images:prepare && npm run images:manifest` → usar el id en `src/data/*` |
| Modo mantenimiento                    | Vercel → env `MAINTENANCE_MODE=1` → Redeploy (sin cache). Volver a `0` + redeploy. Devuelve 503 + Retry-After (Google no desindexa)   |
| Activar video en el hero              | Clip horizontal → `scripts/encode-hero-video.sh in.mov` → `site.heroVideo` en `src/data/site.ts`                                      |
| Rollback                              | Vercel → Deployments → deploy anterior → "Promote to Production"                                                                      |
| Ver errores                           | Vercel → Logs (filtrar por 5xx)                                                                                                       |

### Mantenimiento periódico (cada 2–3 meses, o al tocar el sitio)

| Tarea | Cómo |
| --- | --- |
| **Puntaje y cantidad de opiniones de Google** (el "★ 5,0 · 22 opiniones en Google" de la sección Opiniones está escrito a mano) | Abrir la ficha "Monte Olivia Suites" en Google Maps → copiar puntaje y cantidad a `src/data/site.ts` → `google: { rating, count, checkedAt }` (poner la fecha del día) → commit → push. Si el puntaje baja de 4,5, revisar con el cliente si se sigue mostrando |
| Reseñas nuevas de Google y Airbnb | Sumar las recientes a `src/data/reviews.ts` (`source`, fecha y puntaje real) |
| Precios y temporadas | Confirmar con el cliente antes de cada temporada → `src/data/apartments.ts` y `seasons` en `site.ts` |
| Vencimiento del dominio | **07/07/2027** en NIC Argentina (titular: Gustavo). Avisar un mes antes |
| Dependencias | `npm outdated` → actualizar Next y next-intl de a una versión menor → `npm run test:e2e` |

Para que el dato de Google se actualice solo, ver `.docs/roadmap.md` → "Puntaje de Google automático".

## 9. Rollback total (volver al Joomla)

DNS: `A @` → `167.250.5.20`, `www` → valor anterior. Con TTL 300 s vuelve en minutos.
