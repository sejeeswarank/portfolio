import type { MetadataRoute } from 'next'
import { getCaseStudyProjects } from './data'

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudyEntries: MetadataRoute.Sitemap = getCaseStudyProjects().map(project => ({
    url: `https://sejeeswarank.me/projects/${project.caseStudy.slug}`,
    lastModified: new Date('2026-12-10'),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [
    {
      url: 'https://sejeeswarank.me',
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://sejeeswarank.me/about',
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://sejeeswarank.me/resume',
      lastModified: new Date('2026-12-10'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...caseStudyEntries,
  ]
}
