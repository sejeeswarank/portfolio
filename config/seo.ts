import type { Metadata } from 'next'
import { RELEASES } from './releases'
import { SITE_CONFIG } from './site'

export const OG_IMAGE = {
  url: '/og-portfolio.png',
  width: 1200,
  height: 630,
} as const

export const SEO_DEFAULTS = {
  titleTemplate: `%s | ${SITE_CONFIG.name}`,
  sitemapLastModified: '2026-12-10',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  } satisfies NonNullable<Metadata['robots']>,
  icons: {
    icon: [{ url: SITE_CONFIG.logoUrl, type: 'image/png' }],
    apple: SITE_CONFIG.logoUrl,
  } satisfies NonNullable<Metadata['icons']>,
}

type RouteSeoEntry = {
  path: string
  title: string
  description: string
}

export const SEO_ROUTES = {
  home: {
    path: '/',
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.seoJobTitle}`,
    description:
      'Final year B.E. CSE (Blockchain Technology, 2027) student and AI & Software Development Engineer building AI/ML, Blockchain, and Cloud Security systems.',
  } satisfies RouteSeoEntry,
  about: {
    path: '/about',
    title: `About ${SITE_CONFIG.name} | ${SITE_CONFIG.seoJobTitle}`,
    description:
      'About Sejeeswaran K, final year B.E. CSE (Blockchain Technology, 2027) student and AI & Software Development Engineer building AI and cloud systems.',
  } satisfies RouteSeoEntry,
  resume: {
    path: '/resume',
    title: `${SITE_CONFIG.name} Resume | ${SITE_CONFIG.seoJobTitle}`,
    description:
      'View the HTML resume and PDF for Sejeeswaran K, AI & Software Development Engineer and final-year B.E. CSE (Blockchain Technology, 2027) student.',
  } satisfies RouteSeoEntry,
  projects: {
    agrichain: {
      title: 'AgriChain | Blockchain Crop Insurance',
      description:
        'Explore AgriChain, a decentralized parametric crop insurance dApp pairing Ethereum Solidity smart contracts with a signed Open-Meteo weather oracle.',
    },
    kctracker: {
      title: 'KCTracker | Bank Statement & Ledger Management',
      description:
        'Explore KCTracker, an offline-first application for bank statement parsing, transaction management and personal financial ledger tracking.',
    },
    'chronocare-ai': {
      title: 'ChronoCare AI | Healthcare Project',
      description:
        'Explore ChronoCare AI, a hybrid ML and rule-engine healthcare prototype spanning four chronic disease models, Flask APIs, React, and PDF reports.',
    },
    'geofence-vision': {
      title: 'GeoFence Vision | AI & Geospatial Project',
      description:
        'Explore GeoFence Vision, a real-time FastAPI, OpenCV, and YOLOv8 surveillance workspace with centroid tracking and Shapely polygon geo-fencing.',
    },
  } as Record<string, { title: string; description: string }>,
}

export function buildRootMetadata(): Metadata {
  const { title, description, path } = SEO_ROUTES.home

  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title: {
      default: title,
      template: SEO_DEFAULTS.titleTemplate,
    },
    description,
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
    creator: SITE_CONFIG.name,
    alternates: {
      canonical: path,
    },
    robots: SEO_DEFAULTS.robots,
    openGraph: {
      title,
      description,
      url: SITE_CONFIG.url,
      siteName: SITE_CONFIG.siteName,
      locale: 'en_US',
      type: 'profile',
      firstName: SITE_CONFIG.firstName,
      lastName: SITE_CONFIG.lastName,
      username: SITE_CONFIG.handle,
      images: [
        {
          url: OG_IMAGE.url,
          width: OG_IMAGE.width,
          height: OG_IMAGE.height,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
    icons: SEO_DEFAULTS.icons,
  }
}

export function buildPageMetadata(routeKey: 'about' | 'resume'): Metadata {
  const { title, description, path } = SEO_ROUTES[routeKey]

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_CONFIG.url}${path}`,
      siteName: SITE_CONFIG.siteName,
      type: 'profile',
      firstName: SITE_CONFIG.firstName,
      lastName: SITE_CONFIG.lastName,
      username: SITE_CONFIG.handle,
      images: [
        {
          url: OG_IMAGE.url,
          width: OG_IMAGE.width,
          height: OG_IMAGE.height,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  }
}

export function buildProjectMetadata(slug: string): Metadata {
  const projectSeo = SEO_ROUTES.projects[slug]
  if (!projectSeo) return {}

  const { title, description } = projectSeo
  const canonicalPath = `/projects/${slug}`
  const canonicalUrl = `${SITE_CONFIG.url}${canonicalPath}`

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.siteName,
      type: 'article',
      images: [
        {
          url: OG_IMAGE.url,
          width: OG_IMAGE.width,
          height: OG_IMAGE.height,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  }
}

export function buildProfileJsonLd(summary: string, institution: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: SITE_CONFIG.url,
    mainEntity: {
      '@type': 'Person',
      name: SITE_CONFIG.name,
      alternateName: SITE_CONFIG.handle,
      url: SITE_CONFIG.url,
      image: `${SITE_CONFIG.url}${OG_IMAGE.url}`,
      jobTitle: SITE_CONFIG.seoJobTitle,
      description: summary,
      email: SITE_CONFIG.email,
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: institution,
      },
      knowsAbout: [...SITE_CONFIG.knowsAbout],
      sameAs: [SITE_CONFIG.githubUrl, SITE_CONFIG.linkedinUrl],
    },
  }
}

export function buildAboutJsonLd(institution: string) {
  const aboutUrl = `${SITE_CONFIG.url}${SEO_ROUTES.about.path}`

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Portfolio',
          item: SITE_CONFIG.url,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'About',
          item: aboutUrl,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      url: aboutUrl,
      mainEntity: {
        '@type': 'Person',
        name: SITE_CONFIG.name,
        alternateName: SITE_CONFIG.handle,
        url: SITE_CONFIG.url,
        image: `${SITE_CONFIG.url}${OG_IMAGE.url}`,
        jobTitle: SITE_CONFIG.seoJobTitle,
        email: SITE_CONFIG.email,
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: institution,
        },
        sameAs: [SITE_CONFIG.githubUrl, SITE_CONFIG.linkedinUrl],
      },
    },
  ]
}

export function buildResumeJsonLd(institution: string) {
  const resumeUrl = `${SITE_CONFIG.url}${SEO_ROUTES.resume.path}`

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Portfolio',
          item: SITE_CONFIG.url,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Resume',
          item: resumeUrl,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: resumeUrl,
      mainEntity: {
        '@type': 'Person',
        name: SITE_CONFIG.name,
        alternateName: SITE_CONFIG.handle,
        url: SITE_CONFIG.url,
        jobTitle: SITE_CONFIG.seoJobTitle,
        email: SITE_CONFIG.email,
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: institution,
        },
        sameAs: [SITE_CONFIG.githubUrl, SITE_CONFIG.linkedinUrl],
      },
    },
  ]
}

export type ProjectJsonLdInput = {
  id: string
  name: string
  slug: string
  overview: string
  githubUrl: string
  tags: string[]
  downloads?: { url: string }[]
}

export function buildProjectJsonLd(project: ProjectJsonLdInput) {
  const canonicalUrl = `${SITE_CONFIG.url}/projects/${project.slug}`
  const releaseMeta = project.id === 'kctracker' ? RELEASES.kctracker : undefined

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Portfolio',
          item: SITE_CONFIG.url,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Projects',
          item: `${SITE_CONFIG.url}/#projects`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: project.name,
          item: canonicalUrl,
        },
      ],
    },
    project.downloads?.length
      ? {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: project.name,
          applicationCategory: releaseMeta?.applicationCategory ?? 'SoftwareApplication',
          operatingSystem: releaseMeta?.operatingSystem ?? 'Cross-platform',
          softwareVersion: releaseMeta?.softwareVersion ?? '1.0.0',
          description: project.overview,
          url: canonicalUrl,
          downloadUrl: project.downloads[0]?.url,
          author: {
            '@type': 'Person',
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.url,
          },
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'SoftwareSourceCode',
          name: project.name,
          description: project.overview,
          url: canonicalUrl,
          codeRepository: project.githubUrl,
          programmingLanguage: project.tags,
          author: {
            '@type': 'Person',
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.url,
          },
        },
  ]
}
