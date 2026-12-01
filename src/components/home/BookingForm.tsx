'use client'

import { useState } from 'react'
import {
  addDaysISO,
  buildBookingMessage,
  fitApartment,
  fits,
  isEmail,
  nightsBetween,
  todayISO,
  type BookingStrings,
} from '@/lib/booking'
import { track } from '@/lib/analytics'
import { MailIcon, WhatsAppIcon } from '@/components/icons'
import { cx, input, label } from '@/components/ui/styles'
import { useEnquiry } from '@/components/ui/useEnquiry'

export type BookingLabels = {
  name: string
  namePlaceholder: string
  email: string
  emailPlaceholder: string
  emailHint: string
  emailError: string
  checkIn: string
  checkOut: string
  guests: string
  apartment: string
  any: string
  upTo: string // "(hasta {n})"
  apartmentReset: string // "El Departamento {n} es para hasta {cap} huéspedes: quedó "Cualquiera"."
  message: string
  messagePlaceholder: string
  sendWhatsapp: string
  sendEmail: string
  sending: string
  sentText: string
  fallbackText: string
  mailSubject: string
  dateError: string
  msg: BookingStrings
}

type Props = {
  labels: BookingLabels
  whatsapp: string
  email: string
  /** Capacidad de cada depto: arma la regla huéspedes ↔ departamento */
  apartments: { n: number; pax: number }[]
}

/**
 * Formulario de consulta de la home: arma el mensaje y lo manda por WhatsApp o por email (Resend, con fallback al
 * correo del visitante). Huéspedes y departamento están relacionados: no se puede pedir 6 huéspedes en el D5.
 */
export function BookingForm({ labels: l, whatsapp, email, apartments }: Props) {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)
  const [apartment, setApartment] = useState('')
  const [notice, setNotice] = useState('')
  const [emailError, setEmailError] = useState(false)
  const { state, send: sendEmail } = useEnquiry(email)
  const datesInvalid = !!checkIn && !!checkOut && nightsBetween(checkIn, checkOut) === 0
  const caps = Object.fromEntries(apartments.map((a) => [String(a.n), a.pax]))
  const maxGuests = Math.max(...apartments.map((a) => a.pax))

  const onGuests = (n: number) => {
    setGuests(n)
    const fit = fitApartment(n, apartment, caps)
    if (fit.reset) {
      setNotice(l.apartmentReset.replace('{n}', apartment).replace('{cap}', String(caps[apartment])))
      setApartment(fit.apartment)
    } else setNotice('')
  }

  const send = async (form: HTMLFormElement, channel: 'whatsapp' | 'email') => {
    if (datesInvalid) return
    const d = new FormData(form)
    const visitorEmail = String(d.get('email') ?? '')
    if (channel === 'email' && !isEmail(visitorEmail)) {
      setEmailError(true)
      form.querySelector<HTMLInputElement>('input[name="email"]')?.focus()
      return
    }
    const data = {
      name: String(d.get('name') ?? ''),
      checkIn,
      checkOut,
      guests: String(guests),
      apartment,
      message: String(d.get('message') ?? ''),
    }
    const text = buildBookingMessage(data, l.msg)
    // El email del visitante no se manda a GA (dato personal)
    track('booking_submit', {
      channel,
      source: 'home_form',
      apartment: data.apartment || 'any',
      guests,
      has_dates: !!(checkIn && checkOut),
      nights: nightsBetween(checkIn, checkOut),
    })
    if (channel === 'whatsapp') {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
      return
    }
    const status = await sendEmail({
      name: data.name,
      email: visitorEmail,
      text,
      subject: l.mailSubject,
      website: String(d.get('website') ?? ''),
    })
    track('booking_email', { status, source: 'home_form' })
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
        void send(e.currentTarget, submitter?.value === 'email' ? 'email' : 'whatsapp')
      }}
    >
      {/* honeypot anti-spam (invisible para personas) */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-3.5">
        <label className={label}>
          {l.name}
          <input name="name" autoComplete="name" placeholder={l.namePlaceholder} className={input} />
        </label>
        <label className={label}>
          {l.checkIn}
          <input
            name="checkIn"
            type="date"
            onFocus={(e) => (e.currentTarget.min = todayISO())}
            value={checkIn}
            onChange={(e) => {
              setCheckIn(e.target.value)
              if (checkOut && e.target.value >= checkOut) setCheckOut(addDaysISO(e.target.value, 1))
            }}
            className={input}
          />
        </label>
        <label className={label}>
          {l.checkOut}
          <input
            name="checkOut"
            type="date"
            min={checkIn ? addDaysISO(checkIn, 1) : undefined}
            onFocus={(e) => !checkIn && (e.currentTarget.min = todayISO())}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            aria-invalid={datesInvalid || undefined}
            aria-describedby={datesInvalid ? 'booking-date-error' : undefined}
            className={input}
          />
        </label>
        <label className={label}>
          {l.guests}
          <select
            name="guests"
            value={guests}
            onChange={(e) => onGuests(Number(e.target.value))}
            className={input}
          >
            {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label className={label}>
          {l.apartment}
          <select
            name="apartment"
            value={apartment}
            onChange={(e) => {
              setApartment(e.target.value)
              setNotice('')
            }}
            aria-describedby="booking-fit-notice"
            className={input}
          >
            <option value="">{l.any}</option>
            {apartments.map((a) => {
              const ok = fits(guests, a.pax)
              return (
                <option key={a.n} value={a.n} disabled={!ok}>
                  N° {a.n}
                  {ok ? '' : ` ${l.upTo.replace('{n}', String(a.pax))}`}
                </option>
              )
            })}
          </select>
        </label>
      </div>
      <p
        id="booking-fit-notice"
        aria-live="polite"
        className="text-teal mt-2 mb-0 min-h-0 text-base font-medium empty:hidden"
      >
        {notice}
      </p>
      <label className={cx(label, 'mt-3.5')}>
        {l.message}
        <textarea
          name="message"
          rows={3}
          placeholder={l.messagePlaceholder}
          className={cx(input, 'resize-y')}
        />
      </label>
      <label className={cx(label, 'mt-3.5')}>
        {l.email}
        <input
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={l.emailPlaceholder}
          onChange={() => emailError && setEmailError(false)}
          aria-invalid={emailError || undefined}
          aria-describedby="booking-email-hint"
          className={input}
        />
        <span
          id="booking-email-hint"
          className={cx('text-[15px] font-normal', emailError ? 'font-medium text-[#A3361F]' : 'text-slate')}
        >
          {emailError ? l.emailError : l.emailHint}
        </span>
      </label>
      {datesInvalid && (
        <p id="booking-date-error" role="alert" className="mt-3 mb-0 text-base font-medium text-[#A3361F]">
          {l.dateError}
        </p>
      )}
      <div className="mt-[22px] flex flex-wrap gap-3">
        <button
          type="submit"
          value="whatsapp"
          className="bg-orange text-ink-deep hover:bg-orange-hover inline-flex min-h-[56px] cursor-pointer items-center gap-2.5 rounded-full border-0 px-[30px] py-4 text-[17.5px] font-semibold"
        >
          <WhatsAppIcon />
          {l.sendWhatsapp}
        </button>
        <button
          type="submit"
          value="email"
          disabled={state === 'sending'}
          className="border-ink/22 text-teal hover:border-teal hover:bg-cream inline-flex min-h-[56px] cursor-pointer items-center gap-[9px] rounded-full border bg-transparent px-[30px] py-4 text-[17.5px] font-semibold disabled:opacity-60"
        >
          <MailIcon />
          {state === 'sending' ? l.sending : l.sendEmail}
        </button>
      </div>
      <p role="status" className="text-teal mt-3.5 mb-0 text-base font-medium empty:hidden">
        {state === 'sent' ? l.sentText : state === 'fallback' ? l.fallbackText.replace('{email}', email) : ''}
      </p>
    </form>
  )
}
