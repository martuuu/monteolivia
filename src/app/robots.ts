import type { MetadataRoute } from 'next'
import { isPreviewDeploy, site } from '@/data/site'

export default function robots(): MetadataRoute.Robots {
  // Preview (develop): nada indexable
  if (isPreviewDeploy) return { rules: [{ userAgent: '*', disallow: '/' }] }
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/mantenimiento', '/en/maintenance', '/ig', '/fb', '/airbnb', '/wa'],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
