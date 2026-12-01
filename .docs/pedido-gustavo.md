# Monte Olivia Suites · cambios de DNS para la web nueva

Hola Gustavo. Soy Martín, el desarrollador de la web nueva de Monte Olivia Suites. Matías y Gabriela me dijeron que vos administrás el dominio `monteoliviasuites.com.ar`. La web nueva se publica en Vercel y reemplaza al Joomla. **El correo `info@` sigue exactamente donde está**: la idea es no tocarlo.

Te pido una de dos cosas: acceso al panel donde se edita la zona DNS (hoy los NS son `dns1/dns2.servidoraweb.net`), o que cargues vos estos cambios en las fechas que acordemos. Te paso los valores exactos.

## Lo que vi hoy en el DNS (01/12/2026)

- `A @` → `167.250.5.20` (hosting actual, donde están la web vieja **y el correo**).
- `MX @` → `0 monteoliviasuites.com.ar.`, o sea, apunta al dominio principal.
- `mail` → CNAME a `monteoliviasuites.com.ar`.
- `www` → CNAME a `monteoliviasuites.com.ar`.

Si se cambiara solo el `A @` a Vercel, el `MX` y `mail` pasarían a apuntar a Vercel y **el correo dejaría de funcionar**. Por eso el cambio va en dos pasos: primero el correo, después la web.

## Paso 1 · Unos días antes

- Bajar el TTL de `@`, `www` y `mail` a 300 s.

## Paso 2 · Correo (24–48 h antes de publicar)

| Registro | Hoy | Nuevo |
| --- | --- | --- |
| `mail` | CNAME `monteoliviasuites.com.ar` | **A `167.250.5.20`** |
| `MX @` | `0 monteoliviasuites.com.ar.` | **`0 mail.monteoliviasuites.com.ar.`** |

Después de este paso, probamos juntos enviar y recibir en `info@`.

## Paso 3 · Día de publicación (lo coordinamos)

| Registro | Hoy | Nuevo |
| --- | --- | --- |
| `A @` | `167.250.5.20` | `76.76.21.21` (te confirmo el valor que indique Vercel ese día) |
| `www` | CNAME `monteoliviasuites.com.ar` | CNAME `cname.vercel-dns.com.` |

**No tocar:** los NS, `webmail`, `cpanel`, el `TXT` de SPF (`v=spf1 ip4:167.250.5.20 +a +mx ~all`), `_dmarc` ni el `google-site-verification`.

**Si algo sale mal:** volver el `A @` a `167.250.5.20` y la web vieja vuelve en minutos.

## Paso 4 · Envío de formularios (cuando esté lista la cuenta)

La web manda las consultas por email con Resend. Hay que cargar **3 registros** en un subdominio `send.` (un DKIM `TXT resend._domainkey`, un `MX send` y un `TXT send`). Te paso los valores exactos cuando cree la cuenta. No afectan el correo actual.

## Preguntas

1. ¿El correo `info@` está en ese mismo hosting (servidoraweb / Pymesign)? El hosting tiene que **seguir activo** mientras el correo esté ahí.
2. ¿Quién verificó Google Search Console en el dominio (hay un `google-site-verification` cargado)? Si fuiste vos, ¿me podés sumar como propietario?
3. La web vieja tiene un Google Tag Manager (`GTM-NQZ5QBX`). ¿Es tuyo o del cliente? Con la web nueva deja de usarse.
4. El dominio vence el **07/07/2027** en NIC Argentina. Te lo dejo anotado para la renovación.

Gracias. Cualquier duda, coordinamos por WhatsApp.
