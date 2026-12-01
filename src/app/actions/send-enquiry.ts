'use server'

import { Resend } from 'resend'
import { z } from 'zod'

const schema = z.object({
  name: z.string().trim().max(80).optional(),
  email: z.email().max(120),
  /** Mensaje ya armado en el cliente con buildBookingMessage (el mismo texto que va por WhatsApp) */
  text: z.string().trim().min(10).max(3000),
  // una sola línea: sin CR/LF (no se pueden inyectar encabezados)
  subject: z
    .string()
    .trim()
    .min(3)
    .max(140)
    .regex(/^[^\r\n]*$/),
  locale: z.enum(['es', 'en']),
  // anti-spam: honeypot vacío + ms que pasaron desde que se cargó el formulario (medidos en el navegador:
  // así no depende de que el reloj del visitante coincida con el del servidor)
  website: z.string().max(0).optional(),
  elapsed: z.coerce.number(),
})

/** Límite simple por instancia: 20 envíos por 10 minutos (frena un script que inunde la casilla o la cuota de Resend). */
const WINDOW_MS = 10 * 60_000
const MAX_PER_WINDOW = 20
const sentAt: number[] = []
function limited() {
  const now = Date.now()
  while (sentAt.length && now - sentAt[0] > WINDOW_MS) sentAt.shift()
  if (sentAt.length >= MAX_PER_WINDOW) return true
  sentAt.push(now)
  return false
}

export type EnquiryResult = { status: 'sent' | 'fallback' | 'invalid' | 'error' }

/**
 * Consulta por email desde el formulario de la home y el widget de las fichas (Resend).
 * Sin RESEND_API_KEY devuelve 'fallback' y el cliente abre el correo del visitante (mailto:) con el mensaje listo.
 * El email del visitante va como reply-to: se responde directo desde la casilla del dueño.
 */
export async function sendEnquiry(formData: FormData): Promise<EnquiryResult> {
  const parsed = schema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) {
    if (formData.get('website')) return { status: 'sent' }
    return { status: 'invalid' }
  }
  const r = parsed.data
  // demasiado rápido para una persona: no se descarta en silencio, el visitante usa su correo
  if (r.elapsed < 3000) return { status: 'fallback' }
  if (limited()) return { status: 'fallback' }

  const key = process.env.RESEND_API_KEY
  if (!key) return { status: 'fallback' }

  const esc = (s: string) =>
    s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]!)
  try {
    const resend = new Resend(key)
    const { error } = await resend.emails.send({
      from: process.env.REVIEW_FROM_EMAIL || 'Monte Olivia Suites <onboarding@resend.dev>',
      to: process.env.ENQUIRY_TO_EMAIL || process.env.REVIEW_TO_EMAIL || 'info@monteoliviasuites.com.ar',
      replyTo: r.email,
      subject: r.subject,
      text: `${r.text}\n\nEmail: ${r.email}\nIdioma del sitio: ${r.locale}`,
      html: `<p style="white-space:pre-line">${esc(r.text)}</p><p><small>Email: ${esc(r.email)} · Idioma del sitio: ${
        r.locale
      }<br>Respondé este correo para contestarle directamente.</small></p>`,
    })
    return { status: error ? 'error' : 'sent' }
  } catch {
    return { status: 'error' }
  }
}
