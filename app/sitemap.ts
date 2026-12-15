import type { MetadataRoute } from 'next'
import { SEO_DEFAULTS } from '@/config/seo'
import { SITE_CONFIG } from '@/config/site'
import { getCaseStudyProjects } from './data'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SEO_DEFAULTS.sitemapLastModified)

  const caseStudyEntries: MetadataRoute.Sitemap = getCaseStudyProjects().map(project => ({
    url: `${SITE_CONFIG.url}/projects/${project.caseStudy.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [
    {
      url: SITE_CONFIG.url,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.url}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/resume`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...caseStudyEntries,
  ]
}
