import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { services } from '@/data/services'
import { LineIcon } from '@/components/icons'
import { eyebrowLight } from '@/components/ui/styles'
import { noBreak } from '@/components/ui/NoBreak'

/**
 * "Incluido en todos los departamentos" (/departamentos): los servicios que el cliente pidió destacar.
 * Lista simple de una línea por servicio; el mismo texto aparece en las "Comodidades" de cada departamento.
 */
export async function IncludedServices({ locale }: { locale: Locale }) {
  const t = await getTranslations('ApartmentsPage')
  return (
    <section id="servicios" data-section="servicios" aria-labelledby="included-title" className="bg-cream">
      <div className="wrap grid items-start gap-x-[clamp(28px,5vw,72px)] gap-y-6 py-[clamp(36px,5vw,56px)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div>
          <p className={eyebrowLight}>{t('includedEyebrow')}</p>
          <h2
            id="included-title"
            className="font-display text-ink m-0 text-[clamp(1.9rem,3.4vw,2.5rem)] leading-[1.15] font-normal text-balance"
          >
            {t('includedTitle')}
          </h2>
          <p className="text-slate mt-3 mb-0 max-w-[44ch] text-[17.5px] leading-[1.6]">{t('includedLead')}</p>
        </div>
        <ul className="m-0 grid list-none gap-x-8 gap-y-3.5 p-0 sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.id} className="text-ink flex items-start gap-3 text-[17px] leading-[1.45]">
              <LineIcon name={s.icon} size={24} className="text-teal mt-px shrink-0" />
              <span>{noBreak(s.label[locale])}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
