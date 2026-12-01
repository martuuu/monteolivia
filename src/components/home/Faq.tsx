import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { publishedFaq } from '@/data/faq'
import { waUrl } from '@/data/site'
import { WhatsAppIcon } from '@/components/icons'
import { btnOutline, eyebrowLight, h2, sectionY } from '@/components/ui/styles'
import { noBreak } from '@/components/ui/NoBreak'

/**
 * Preguntas frecuentes: acordeón nativo (<details>), sin JS. Solo se muestran las respuestas confirmadas (data/faq.ts).
 * GA: `faq_open` lo manda Analytics al abrir (evento `toggle`), con el id de la pregunta.
 */
export async function Faq({ locale }: { locale: Locale }) {
  const t = await getTranslations('Faq')
  const c = await getTranslations('Common')
  if (!publishedFaq.length) return null
  return (
    <section
      id="preguntas"
      data-section="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-[84px] bg-white"
    >
      <div className={`wrap-narrow ${sectionY}`}>
        <p className={eyebrowLight}>{t('eyebrow')}</p>
        <h2 id="faq-title" className={h2}>
          {t('title')}
        </h2>
        <div className="border-ink/12 mt-[clamp(24px,4vw,36px)] border-t">
          {publishedFaq.map((f) => (
            <details key={f.id} data-faq={f.id} className="group border-ink/12 border-b">
              <summary className="text-ink hover:text-teal flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[19px] leading-[1.4] font-semibold [&::-webkit-details-marker]:hidden">
                {f.question[locale]}
                <span
                  aria-hidden="true"
                  className="border-ink/16 text-teal flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-[22px] leading-none transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="text-slate m-0 max-w-[68ch] pb-5 text-[17.5px] leading-[1.65]">
                {noBreak(f.answer[locale])}
              </p>
            </details>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <p className="text-slate m-0 text-[17px]">{t('more')}</p>
          <a
            href={waUrl(c('waHello'))}
            target="_blank"
            rel="noopener"
            className={btnOutline}
            data-track="whatsapp_click"
            data-track-location="faq"
          >
            <WhatsAppIcon size={17} />
            {c('askWhatsapp')}
          </a>
        </div>
      </div>
    </section>
  )
}
