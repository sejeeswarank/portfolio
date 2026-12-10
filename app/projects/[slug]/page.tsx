import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCaseStudyProjects, getProjectByCaseStudySlug } from '../../data'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Icon from '../../components/Icons'

type Props = Readonly<{
  params: { slug: string }
}>

export function generateStaticParams() {
  return getCaseStudyProjects().map(project => ({
    slug: project.caseStudy.slug,
  }))
}

export function generateMetadata({ params }: Props): Metadata {
  const project = getProjectByCaseStudySlug(params.slug)
  if (!project) return {}

  const title = `${project.name} — ${project.tagline}`
  const description = project.caseStudy.overview

  return {
    title,
    description,
    alternates: {
      canonical: `/projects/${project.caseStudy.slug}`,
    },
    openGraph: {
      title: `${title} | Sejeeswaran K`,
      description,
      url: `https://sejeeswarank.me/projects/${project.caseStudy.slug}`,
      siteName: 'Sejeeswaran K Portfolio',
      type: 'article',
      images: [
        {
          url: '/og-portfolio.png',
          width: 1200,
          height: 630,
          alt: `${project.name} case study — Sejeeswaran K`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Sejeeswaran K`,
      description,
      images: ['/og-portfolio.png'],
    },
  }
}

export default function ProjectCaseStudyPage({ params }: Props) {
  const project = getProjectByCaseStudySlug(params.slug)
  if (!project) notFound()

  const { caseStudy } = project
  const related = caseStudy.relatedSlugs
    .map(slug => getProjectByCaseStudySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  const canonicalUrl = `https://sejeeswarank.me/projects/${caseStudy.slug}`

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Portfolio',
          item: 'https://sejeeswarank.me',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Projects',
          item: 'https://sejeeswarank.me/#projects',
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
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'Windows 10/11, Android',
          softwareVersion: '2.0.0',
          description: caseStudy.overview,
          url: canonicalUrl,
          downloadUrl: project.downloads[0]?.url,
          author: {
            '@type': 'Person',
            name: 'Sejeeswaran K',
            url: 'https://sejeeswarank.me',
          },
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'SoftwareSourceCode',
          name: project.name,
          description: caseStudy.overview,
          url: canonicalUrl,
          codeRepository: project.githubUrl,
          programmingLanguage: project.tags,
          author: {
            '@type': 'Person',
            name: 'Sejeeswaran K',
            url: 'https://sejeeswarank.me',
          },
        },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <Navbar />
      <main className="pt-24 pb-16 px-5 md:px-10 bg-[#FAF8F5] min-h-screen">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs md:text-sm text-[#888] mb-6">
            <Link href="/" className="hover:text-[#1B4FD8] transition-colors">
              Portfolio
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={`/#${project.id}`} className="hover:text-[#1B4FD8] transition-colors">
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#1A1A1A] font-medium">{project.name}</span>
          </nav>

          {/* Hero Card */}
          <header className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-10 mb-8">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                {project.logoBg ? (
                  <div
                    className="rounded-2xl shrink-0 overflow-hidden flex items-center justify-center"
                    style={{ width: 64, height: 64, background: project.logoBg }}
                  >
                    <Image
                      src={project.logo}
                      alt={`${project.name} — ${project.tagline} logo`}
                      width={64}
                      height={64}
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <Image
                    src={project.logo}
                    alt={`${project.name} — ${project.tagline} logo`}
                    width={64}
                    height={64}
                    className="object-contain rounded-2xl shrink-0"
                  />
                )}
                <div>
                  <div className="text-xs font-semibold tracking-widest uppercase text-[#1B4FD8] mb-1">
                    Engineering Case Study · {caseStudy.role}
                  </div>
                  <h1 className="font-serif text-3xl md:text-5xl tracking-tight text-[#1A1A1A]">
                    {project.name}
                    <span className="sr-only"> — {project.tagline}</span>
                  </h1>
                  <p className="text-sm md:text-base font-medium text-[#4A4A4A] mt-1">
                    {project.tagline}
                  </p>
                </div>
              </div>
              {project.status === 'ongoing' && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  In Progress
                </span>
              )}
            </div>

            <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed mb-6">
              {caseStudy.overview}
            </p>

            {project.metrics && project.metrics.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-5">
                {project.metrics.map(metric => (
                  <span
                    key={metric}
                    className="bg-[#EEF2FF] border border-[#1B4FD8]/15 text-[#1B4FD8] text-xs md:text-sm font-semibold px-3.5 py-1.5 rounded-full"
                  >
                    {metric}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-2 mb-7">
              {project.tags.map(tag => (
                <span
                  key={tag}
                  className="bg-[#FAF8F5] border border-[#E8E4DE] text-[#4A4A4A] text-xs md:text-sm font-medium px-3.5 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#1B4FD8] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#1440B8] transition-colors flex items-center gap-2"
                >
                  <Icon name="externalLink" size={14} /> Live Demo
                </a>
              )}
              {project.downloads?.map(d => (
                <a
                  key={d.platform}
                  href={d.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={d.title}
                  className="border-2 border-[#E8E4DE] text-[#1A1A1A] text-sm font-semibold px-5 py-2.5 rounded-xl hover:border-[#1A1A1A] transition-colors flex items-center gap-2"
                >
                  <Icon name={d.platform} size={15} /> {d.title}
                </a>
              ))}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-[#E8E4DE] text-[#1A1A1A] text-sm font-semibold px-5 py-2.5 rounded-xl hover:border-[#1A1A1A] transition-colors flex items-center gap-2"
              >
                <Icon name="github" size={15} /> Source ({caseStudy.repoName})
              </a>
            </div>
          </header>

          {caseStudy.disclaimer && (
            <aside
              role="note"
              className="bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl p-5 mb-8 text-sm leading-relaxed"
            >
              <strong className="font-semibold">Scope Notice:</strong> {caseStudy.disclaimer}
            </aside>
          )}

          {/* Problem & Overview */}
          <section className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-8">
              <h2 className="font-serif text-2xl tracking-tight mb-3 text-[#1A1A1A]">
                Problem Statement
              </h2>
              <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed">
                {caseStudy.problem}
              </p>
            </div>
            <div className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-8">
              <h2 className="font-serif text-2xl tracking-tight mb-3 text-[#1A1A1A]">
                System Design Summary
              </h2>
              <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed">
                {caseStudy.architectureSummary}
              </p>
            </div>
          </section>

          {/* Architecture Pipeline */}
          <section className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-10 mb-8">
            <h2 className="font-serif text-2xl md:text-3xl tracking-tight mb-6 text-[#1A1A1A]">
              {caseStudy.architectureTitle}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {caseStudy.architectureSteps.map(item => (
                <div
                  key={item.step}
                  className="bg-[#FAF8F5] border border-[#E8E4DE] rounded-2xl p-5"
                >
                  <h3 className="text-base font-semibold text-[#1B4FD8] mb-2">{item.step}</h3>
                  <p className="text-sm text-[#4A4A4A] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Highlights */}
          <section className="mb-8">
            <h2 className="font-serif text-2xl md:text-3xl tracking-tight mb-4 text-[#1A1A1A]">
              Key Engineering Highlights
            </h2>
            <div className="grid md:grid-cols-3 gap-5">
              {caseStudy.technicalHighlights.map(item => (
                <div
                  key={item.title}
                  className="bg-white border border-[#E8E4DE] rounded-3xl p-6"
                >
                  <h3 className="text-base font-semibold text-[#1A1A1A] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#4A4A4A] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Security & Verification */}
          <section className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-8">
              <h2 className="font-serif text-2xl tracking-tight mb-4 text-[#1A1A1A]">
                Security &amp; Reliability Controls
              </h2>
              <ul className="space-y-3 text-sm text-[#4A4A4A] leading-relaxed list-disc pl-5">
                {caseStudy.securityOrReliability.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-8">
              <h2 className="font-serif text-2xl tracking-tight mb-4 text-[#1A1A1A]">
                Verification &amp; Testing Evidence
              </h2>
              <ul className="space-y-3 text-sm text-[#4A4A4A] leading-relaxed list-disc pl-5">
                {caseStudy.verification.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Scope & Limitations */}
          <section className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-8 mb-10">
            <h2 className="font-serif text-2xl tracking-tight mb-4 text-[#1A1A1A]">
              Known Scope &amp; Limitations
            </h2>
            <ul className="space-y-2.5 text-sm text-[#4A4A4A] leading-relaxed list-disc pl-5">
              {caseStudy.limitations.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Related Case Studies & Back CTA */}
          <section className="border-t border-[#E8E4DE] pt-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <h2 className="font-serif text-2xl tracking-tight text-[#1A1A1A]">
                More Flagship Case Studies
              </h2>
              <Link
                href={`/#${project.id}`}
                className="text-sm font-semibold text-[#1B4FD8] hover:underline"
              >
                ← Back to All Projects
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              {related.map(item => (
                <Link
                  key={item.id}
                  href={`/projects/${item.caseStudy.slug}`}
                  className="bg-white border border-[#E8E4DE] rounded-2xl p-5 hover:border-[#1B4FD8] transition-colors block"
                >
                  <div className="font-serif text-lg text-[#1A1A1A] mb-1">{item.name}</div>
                  <div className="text-xs font-medium text-[#1B4FD8] mb-2">{item.tagline}</div>
                  <div className="text-xs text-[#888] line-clamp-2">{item.desc}</div>
                </Link>
              ))}
            </div>
            <div className="bg-[#1A1A1A] text-white rounded-3xl p-6 md:p-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl mb-1">Interested in the engineering behind {project.name}?</h3>
                <p className="text-sm text-white/60">
                  Final-year B.E. CSE (Class of 2027) open to internships and 2027 SDE / AI roles.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="border border-white/25 text-white text-sm font-semibold px-4 py-3 rounded-xl hover:bg-white/10 transition-colors"
                >
                  About Me
                </Link>
                <Link
                  href="/resume"
                  className="border border-white/25 text-white text-sm font-semibold px-4 py-3 rounded-xl hover:bg-white/10 transition-colors"
                >
                  HTML Resume
                </Link>
                <Link
                  href="/#contact"
                  className="bg-[#1B4FD8] text-white text-sm font-semibold px-5 py-3 rounded-xl hover:bg-[#1440B8] transition-colors"
                >
                  Get in Touch →
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
