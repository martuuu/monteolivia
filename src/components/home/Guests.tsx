import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { reviewsFor, type Review } from '@/data/reviews'
import { site } from '@/data/site'
import { Marquee } from '@/components/ui/Marquee'
import { container, eyebrowDark, h2 } from '@/components/ui/styles'
import { ReviewModal } from './ReviewModal'

const MAX_CHARS = 340
const SOURCE: Record<Review['source'], string> = { airbnb: 'Airbnb', google: 'Google', web: '' }

function ReviewCard({ r, locale }: { r: Review; locale: Locale }) {
  const date = new Date(r.date + 'T12:00:00Z').toLocaleDateString(locale === 'es' ? 'es-AR' : 'en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
  return (
    <figure className="m-0 mr-4 flex w-[min(380px,80vw)] flex-none flex-col gap-3.5 rounded-[18px] border border-white/12 bg-white/5 p-[26px] transition-colors duration-300 hover:border-white/30 hover:bg-white/9">
      {r.rating ? (
        <span className="text-orange text-[15px] tracking-[3px]" role="img" aria-label={`${r.rating}/5`}>
          {'★'.repeat(r.rating) + '☆'.repeat(5 - r.rating)}
        </span>
      ) : null}
      <blockquote
        lang={r.lang}
        className="font-display m-0 line-clamp-7 text-[21px] leading-[1.5] text-white"
      >
        “{r.text}”
      </blockquote>
      <figcaption className="mt-auto text-[15.5px] text-white/70">
        {r.name}
        {r.city ? ` — ${r.city}` : ''} · {SOURCE[r.source] ? `${SOURCE[r.source]} · ` : ''}
        <time dateTime={r.date}>{date}</time>
      </figcaption>
    </figure>
  )
}

export async function Guests({ locale }: { locale: Locale }) {
  const t = await getTranslations('Guests')
  const f = await getTranslations('ReviewForm')
  const list = reviewsFor(locale).filter((r) => r.text.length <= MAX_CHARS)
  const cards = list.map((r) => <ReviewCard key={r.n} r={r} locale={locale} />)
  const googleRating = site.google.rating.toLocaleString(locale === 'es' ? 'es-AR' : 'en-GB', {
    minimumFractionDigits: 1,
  })
  return (
    <section
      id="opiniones"
      data-section="opiniones"
      aria-labelledby="guests-title"
      className="bg-ink scroll-mt-[84px] overflow-hidden"
    >
      {/* Alias del ancla anterior (#huespedes) para links viejos */}
      <span id="huespedes" aria-hidden="true" className="block scroll-mt-[84px]" />
      <div
        className={`${container} flex flex-wrap items-end justify-between gap-x-8 gap-y-5 pt-[clamp(56px,9vw,104px)]`}
      >
        <div>
          <p className={eyebrowDark}>{t('eyebrow')}</p>
          <h2 id="guests-title" className={`${h2} max-w-[22ch] leading-[1.15] text-white`}>
            {t('title')}
          </h2>
        </div>
        {/* Puntaje de la ficha de Google + link a todas las opiniones */}
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener"
          className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-white/20 bg-white/5 py-2 pr-5 pl-2.5 text-white transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white"
          data-track="cta_click"
          data-track-cta_id="google_reviews"
          data-track-location="reviews"
        >
          <span className="text-ink flex h-9 w-9 items-center justify-center rounded-full bg-white text-[17px] font-bold">
            G
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[16px] font-semibold">
              <span className="text-orange" aria-hidden="true">
                ★
              </span>{' '}
              {googleRating} · {t('googleCount', { n: site.google.count })}
            </span>
            <span className="text-[14px] text-white/70 group-hover:text-white">{t('googleSee')} ↗</span>
          </span>
        </a>
      </div>
      <Marquee
        label={t('eyebrow')}
        controls={{ prev: t('prev'), next: t('next'), tone: 'dark', analytics: 'reviews' }}
        seconds={list.length * 7}
        duplicate={cards}
        className="mt-[clamp(28px,4vw,44px)] items-stretch"
      >
        {cards}
      </Marquee>
      <div
        className={`${container} flex flex-wrap items-center justify-end gap-4 pt-6 pb-[clamp(56px,9vw,104px)]`}
      >
        <ReviewModal
          locale={locale}
          email={site.email}
          labels={{
            open: t('leaveReview'),
            eyebrow: f('eyebrow'),
            title: f('title'),
            name: f('name'),
            namePlaceholder: f('namePlaceholder'),
            rating: f('rating'),
            ratingOption: f.raw('ratingOption'),
            text: f('text'),
            textPlaceholder: f('textPlaceholder'),
            email: f('email'),
            submit: f('submit'),
            sending: f('sending'),
            thanksTitle: f('thanksTitle'),
            thanksText: f('thanksText'),
            fallbackText: f.raw('fallbackText'),
            error: f('error'),
            close: f('close'),
            mailSubject: f('mailSubject'),
          }}
        />
      </div>
    </section>
  )
}
