import type { Metadata } from 'next'
import { PageTransition } from '@/components/layout/PageTransition'
import { getTranslations } from 'next-intl/server'
import { pageLocale } from '@/i18n/locale'
import { buildMetadata } from '@/lib/seo'
import { businessJsonLd, faqJsonLd, websiteJsonLd } from '@/lib/jsonld'
import { JsonLd } from '@/components/seo/JsonLd'
import { Hero } from '@/components/home/Hero'
import { QuickFacts } from '@/components/home/QuickFacts'
import { HomeApartments } from '@/components/home/HomeApartments'
import { Rates } from '@/components/home/Rates'
import { Guests } from '@/components/home/Guests'
import { Booking } from '@/components/home/Booking'
import { Gallery } from '@/components/home/Gallery'
import { Tours } from '@/components/home/Tours'
import { Location } from '@/components/home/Location'
import { Faq } from '@/components/home/Faq'
import { publishedFaq } from '@/data/faq'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await pageLocale()
  const t = await getTranslations('Meta')
  return buildMetadata({
    locale,
    href: '/',
    title: t('homeTitle'),
    description: t('homeDescription'),
    ogImage: `/og/home-${locale}.jpg`,
    ogAlt: t('ogAlt'),
  })
}

export default async function Home() {
  const locale = await pageLocale()
  return (
    <PageTransition>
      <JsonLd
        data={[
          businessJsonLd(locale),
          websiteJsonLd(locale),
          ...(publishedFaq.length ? [faqJsonLd(locale)] : []),
        ]}
      />
      {/* Orden pedido por el cliente: primero lo que ayuda a elegir y consultar; galería y excursiones al final */}
      <Hero locale={locale} />
      <QuickFacts />
      <HomeApartments locale={locale} />
      <Rates locale={locale} />
      <Location locale={locale} />
      <Guests locale={locale} />
      <Faq locale={locale} />
      <Booking />
      <Gallery locale={locale} />
      <Tours locale={locale} />
    </PageTransition>
  )
}
