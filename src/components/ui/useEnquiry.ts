'use client'

import { useEffect, useRef, useState } from 'react'
import { sendEnquiry } from '@/app/actions/send-enquiry'

export type EnquiryState = 'idle' | 'sending' | 'sent' | 'fallback' | 'invalid'

/**
 * Envío de una consulta por email (formulario de la home y widget de las fichas).
 * 1) Server Action con Resend → 'sent'.
 * 2) Sin Resend configurado, error o acción inexistente (deploy nuevo) → abre el correo del visitante con el
 *    mensaje listo (mailto:) → 'fallback'.
 */
export function useEnquiry(ownerEmail: string) {
  const [state, setState] = useState<EnquiryState>('idle')
  // momento en que se montó el formulario (anti-bots: los envíos en <3 s se descartan en el servidor)
  const startedAt = useRef(0)
  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  const send = async (d: {
    name?: string
    email: string
    text: string
    subject: string
    website?: string
  }) => {
    setState('sending')
    const fd = new FormData()
    fd.set('name', d.name ?? '')
    fd.set('email', d.email.trim())
    fd.set('text', d.text)
    fd.set('subject', d.subject)
    fd.set('locale', document.documentElement.lang === 'en' ? 'en' : 'es')
    fd.set('website', d.website ?? '')
    fd.set('elapsed', String(Date.now() - startedAt.current))
    let status: EnquiryState
    try {
      status = (await sendEnquiry(fd)).status === 'sent' ? 'sent' : 'fallback'
    } catch {
      status = 'fallback'
    }
    if (status === 'fallback')
      window.location.href = `mailto:${ownerEmail}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.text)}`
    setState(status)
    return status
  }
  return { state, setState, send }
}
