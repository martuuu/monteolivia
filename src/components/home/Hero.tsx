import type { CSSProperties } from 'react'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { site, waUrl } from '@/data/site'
import { WhatsAppIcon } from '@/components/icons'
import { Photo, imageSrc } from '@/components/ui/Photo'
import type { Locale } from '@/i18n/routing'
import { btnGhostDark, btnOrange } from '@/components/ui/styles'
import { HeroVideo } from './HeroVideo'
import { HeroTitle } from './HeroTitle'
import { HeroSlideshow } from './HeroSlideshow'

export async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations('Hero')
  const [first, ...rest] = site.heroSlides
  const c = await getTranslations('Common')
  const shadow = '[text-shadow:0_1px_14px_rgba(7,27,38,.7),0_1px_2px_rgba(7,27,38,.5)]'
  return (
    <section
      id="inicio"
      data-section="hero"
      className="bg-ink relative flex min-h-svh items-end overflow-hidden"
    >
      <div className="absolute inset-0">
        <HeroSlideshow
          first={
            <Photo
              id={first.id}
              alt={first.alt[locale]}
              fill
              fetchPriority="high"
              loading="eager"
              sizes="100vw"
              className="object-cover object-center"
            />
          }
          rest={rest.map((s) => (
            <Photo
              key={s.id}
              id={s.id}
              alt={s.alt[locale]}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          ))}
          labels={{
            group: t('slidesLabel'),
            slide: t.raw('slideLabel'),
            pause: t('pause'),
            play: t('play'),
          }}
        />
        {site.heroVideo && (
          <HeroVideo mp4={site.heroVideo.mp4} webm={site.heroVideo.webm} poster={imageSrc(first.id).src} />
        )}
      </div>
      {/* Las fotos interiores son mucho más claras que la de la montaña: se oscurece arriba (nav) y, sobre todo,
          la zona del texto (abajo a la izquierda), dejando el resto de la foto luminoso. */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,40,54,.42)_0%,rgba(11,40,54,.06)_30%,rgba(7,27,38,.2)_52%,rgba(7,27,38,.78)_80%,rgba(7,27,38,.95)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_80%_at_16%_88%,rgba(7,27,38,.86)_0%,rgba(7,27,38,.55)_45%,rgba(7,27,38,0)_100%)]" />
      <div className="relative z-2 max-w-[880px] px-[clamp(18px,5vw,64px)] pt-32 pb-[clamp(80px,11vh,112px)]">
        <HeroTitle
          lead={t('titleLead')}
          soft={t('titleSoft')}
          className="font-display m-0 text-[clamp(3rem,8vw,5.8rem)] leading-[1.04] font-normal text-balance text-white [text-shadow:0_2px_24px_rgba(7,27,38,.6),0_1px_2px_rgba(7,27,38,.5)]"
        />
        <p
          style={{ '--d': '.35s' } as CSSProperties}
          className={`mo-rise mt-5 mb-0 max-w-[54ch] text-[clamp(18px,2.4vw,21px)] leading-[1.6] text-white/92 ${shadow}`}
        >
          {t('lead')}
        </p>
        <div className="mo-rise mt-[30px] flex flex-wrap gap-3" style={{ '--d': '.5s' } as CSSProperties}>
          <a
            href={waUrl(c('waHello'))}
            target="_blank"
            rel="noopener"
            className={btnOrange}
            data-track="whatsapp_click"
            data-track-location="hero"
          >
            <WhatsAppIcon size={19} />
            {c('askWhatsapp')}
          </a>
          <Link
            href="/departamentos"
            className={btnGhostDark}
            data-track="cta_click"
            data-track-cta_id="ver_departamentos"
            data-track-location="hero"
          >
            {c('seeApartments')} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <a
        href="#esencial"
        aria-label={t('scrollCue')}
        className="group absolute bottom-[14px] left-1/2 z-2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-white/20 hover:text-white sm:bottom-6 sm:h-[54px] sm:w-[54px]"
        data-track="cta_click"
        data-track-cta_id="scroll_cue"
        data-track-location="hero"
      >
        <span
          aria-hidden="true"
          className="mo-cue-ring absolute inset-0 rounded-full border border-white/50"
        />
        <svg
          className="mo-cue-icon"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 5v13M6 12l6 6 6-6" />
        </svg>
      </a>
    </section>
  )
}
