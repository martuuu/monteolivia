import { getTranslations } from 'next-intl/server'
import { pageLocale } from '@/i18n/locale'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { WhatsAppFab } from '@/components/layout/WhatsAppFab'
import { site, waUrl } from '@/data/site'

export default async function SiteLayout({ children }: LayoutProps<'/[locale]'>) {
  const locale = await pageLocale()
  const n = await getTranslations('Nav')
  const c = await getTranslations('Common')
  return (
    <>
      <a
        href="#contenido"
        className="bg-teal sr-only z-100 rounded-full px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {n('skip')}
      </a>
      <SiteHeader
        locale={locale}
        labels={{
          main: n('main'),
          apartments: n('apartments'),
          rates: n('rates'),
          location: n('location'),
          reviews: n('reviews'),
          faq: n('faq'),
          enquiries: n('enquiries'),
          ask: c('ask'),
          viaWhatsapp: c('viaWhatsapp'),
          waCta: n('waCta'),
          menu: n('menu'),
          close: n('close'),
          langLabel: n('langLabel'),
          switchTo: n('switchTo'),
        }}
        phone={site.phoneDisplay}
        phoneHref={waUrl(c('waHello'))}
        waHref={waUrl(c('waHello'))}
        address={`${site.address.street} · ${site.address.city}`}
      />
      <main id="contenido">{children}</main>
      <SiteFooter />
      <WhatsAppFab />
    </>
  )
}
