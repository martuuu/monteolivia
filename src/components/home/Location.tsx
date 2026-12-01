import type { CSSProperties } from 'react'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { site, waUrl } from '@/data/site'
import { distances } from '@/data/location'
import { LineIcon, WhatsAppIcon } from '@/components/icons'
import {
  btnOrangeMd,
  btnOutlineDark,
  container,
  eyebrowLight,
  h2,
  lead,
  sectionY,
} from '@/components/ui/styles'

/**
 * Ubicación: encabezado propio (fondo crema para separarla de Tarifas), tarjeta con dirección y distancias
 * (siempre "a pie / en auto") y el mapa de Google cargado de entrada con la ficha del negocio (pin exacto).
 */
export async function Location({ locale }: { locale: Locale }) {
  const t = await getTranslations('Location')
  const c = await getTranslations('Common')
  const mapSrc = site.mapsEmbedUrl.replace('hl=es', `hl=${locale}`)
  return (
    <section
      id="ubicacion"
      data-section="ubicacion"
      aria-labelledby="location-title"
      className="bg-cream border-ink/7 scroll-mt-[84px] border-t"
    >
      <div className={`${container} ${sectionY}`}>
        <p className={eyebrowLight} data-reveal="up">
          {t('eyebrow')}
        </p>
        <h2
          id="location-title"
          className={`${h2} max-w-[22ch]`}
          data-reveal="up"
          style={{ '--reveal-delay': '.08s' } as CSSProperties}
        >
          {t('title')}
        </h2>
        <p className={lead} data-reveal="up" style={{ '--reveal-delay': '.16s' } as CSSProperties}>
          {t('intro')}
        </p>

        <div className="mt-[clamp(28px,4vw,44px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] items-stretch gap-[clamp(16px,3vw,28px)]">
          <div className="bg-teal-dark flex flex-col gap-4 rounded-[18px] p-[clamp(24px,4vw,40px)]">
            <h3 className="font-display m-0 text-[clamp(1.8rem,3vw,2.4rem)] leading-[1.15] font-normal text-white">
              {site.address.street}
            </h3>
            <p className="m-0 text-[17.5px] leading-[1.6] text-white/80">
              ({site.address.postalCode}) {t('region')}
            </p>
            {/* Distancias con el modo explícito (a pie / en auto), pedido del cliente */}
            <dl className="m-0 flex flex-col p-0">
              {[
                ...distances.map((d) => ({
                  id: d.id,
                  icon: d.icon,
                  place: d.place[locale],
                  value: d.value[locale],
                })),
                { id: 'parking', icon: 'car' as const, place: t('parking'), value: t('parkingValue') },
              ].map((d) => (
                // En mobile, si no entra en un renglón, el valor baja y queda alineado a la derecha
                <div
                  key={d.id}
                  className="flex flex-wrap items-center gap-x-3 gap-y-0.5 border-t border-white/12 py-2.5"
                >
                  <dt className="flex min-w-[min(100%,190px)] flex-1 items-center gap-3 text-[16.5px] leading-[1.4] text-white/88">
                    <LineIcon name={d.icon} size={22} className="text-orange shrink-0" />
                    {d.place}
                  </dt>
                  <dd className="m-0 ml-auto text-right text-[16px] leading-[1.4] font-semibold whitespace-nowrap text-white">
                    {d.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
              <a
                href={site.directionsUrl}
                target="_blank"
                rel="noopener"
                className={btnOrangeMd}
                data-track="map_click"
                data-track-location="location"
              >
                {t('directions')}
              </a>
              <a
                href={waUrl(c('waHello'))}
                target="_blank"
                rel="noopener"
                className={`${btnOutlineDark} px-[22px] py-[13px] text-base`}
                data-track="whatsapp_click"
                data-track-location="location"
              >
                <WhatsAppIcon size={18} className="text-wa" />
                {c('ask')}
                <span className="sr-only">{c('viaWhatsapp')}</span>
              </a>
            </div>
          </div>
          {/* Mapa de Google con la ficha del negocio: se ve de entrada (carga diferida del navegador al acercarse) */}
          <iframe
            src={mapSrc}
            title={t('mapTitle')}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="border-ink/10 bg-sand h-full min-h-[380px] w-full rounded-[18px] border"
          />
        </div>
      </div>
    </section>
  )
}
