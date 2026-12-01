import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/i18n/routing'
import { seasons } from '@/data/site'
import { cx } from './styles'

/**
 * SIN USO desde el 01/12/2026: Martín la ocultó de la home porque la sección Tarifas ya detalla meses y moneda.
 * Para volver a mostrarla: <SeasonLegend locale={locale} /> debajo de la bajada en HomeApartments.
 *
 * Clave de las tarifas para la primera vez que aparecen precios (home). Pedido del cliente: meses de cada
 * temporada + "por departamento y por noche, en dólares".
 * - Los dos recuadros usan el mismo estilo que los de precio de cada card (blanco = baja, azul = alta):
 *   se leen como la referencia de lo que viene abajo.
 * - La unidad de la tarifa es otra información: va aparte, como nota debajo.
 */
export async function SeasonLegend({ locale, className }: { locale: Locale; className?: string }) {
  const t = await getTranslations('Rates')
  return (
    <div className={cx('max-w-[720px]', className)}>
      <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-2.5">
        {(['low', 'high'] as const).map((k) => {
          const dark = k === 'high'
          return (
            <div
              key={k}
              className={cx(
                'rounded-xl px-4 py-3.5',
                dark ? 'bg-teal-dark' : 'border-ink/10 border bg-white',
              )}
            >
              <dt
                className={cx(
                  'm-0 text-[12.5px] font-semibold tracking-[1.5px] uppercase',
                  dark ? 'text-white/70' : 'text-muted',
                )}
              >
                {seasons[k].label[locale]}
              </dt>
              <dd
                className={cx(
                  'm-0 mt-1 text-[16.5px] leading-[1.4] font-semibold',
                  dark ? 'text-white' : 'text-ink',
                )}
              >
                {seasons[k].months[locale]}
              </dd>
            </div>
          )
        })}
      </dl>
      <p className="text-slate mt-3 mb-0 text-[15.5px] leading-[1.5]">{t('unit')}</p>
    </div>
  )
}
