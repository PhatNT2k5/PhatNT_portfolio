import type { MetadataRoute } from 'next'

const getSiteUrl = (): string => {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()

  return (configuredUrl || 'http://localhost:3000').replace(/\/+$/, '')
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()
  const lastModified = new Date()

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteUrl}/credentials`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]
}
