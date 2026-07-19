import type { MetadataRoute } from 'next'

const getSiteUrl = (): string => {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()

  return (configuredUrl || 'http://localhost:3000').replace(/\/+$/, '')
}

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl()

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
