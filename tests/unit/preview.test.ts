import { afterEach, describe, expect, it, vi } from 'vitest'

// isPreviewDeploy se evalúa al importar: se reimporta el módulo con VERCEL_ENV distinto
afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

describe('previews de Vercel no se indexan', () => {
  it('preview: robots Disallow / y metadata noindex', async () => {
    vi.stubEnv('VERCEL_ENV', 'preview')
    const robots = (await import('@/app/robots')).default()
    expect(robots.rules).toEqual([{ userAgent: '*', disallow: '/' }])
    const { isPreviewDeploy } = await import('@/data/site')
    expect(isPreviewDeploy).toBe(true)
  })
  it('producción: robots normal con sitemap', async () => {
    vi.stubEnv('VERCEL_ENV', 'production')
    const robots = (await import('@/app/robots')).default()
    expect(robots.sitemap).toMatch(/sitemap\.xml$/)
    const { isPreviewDeploy } = await import('@/data/site')
    expect(isPreviewDeploy).toBe(false)
  })
})
