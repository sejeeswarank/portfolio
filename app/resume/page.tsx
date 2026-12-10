import type { Metadata } from 'next'
import Link from 'next/link'
import {
  certifications,
  getCaseStudyProjects,
  profileData,
  projects,
  skillCategories,
} from '../data'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Icon from '../components/Icons'

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'HTML resume and PDF download for Sejeeswaran K — Final-year B.E. CSE (Blockchain Technology, Class of 2027, CGPA 7.82) building AI/ML, Blockchain, and Full-Stack systems.',
  alternates: {
    canonical: '/resume',
  },
  openGraph: {
    title: 'Resume — Sejeeswaran K | AI & Software Development Engineer',
    description:
      'Education, DSA (120+ LeetCode problems), full-stack/AI/blockchain skills, shipped projects, and certifications with PDF download.',
    url: 'https://sejeeswarank.me/resume',
    siteName: 'Sejeeswaran K Portfolio',
    type: 'profile',
    firstName: 'Sejeeswaran',
    lastName: 'K',
    username: 'sejeeswarank',
    images: [
      {
        url: '/og-portfolio.png',
        width: 1200,
        height: 630,
        alt: 'Sejeeswaran K Resume — AI & Software Development Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resume — Sejeeswaran K | AI & Software Development Engineer',
    description:
      'Education, skills, projects, and certifications for Sejeeswaran K (B.E. CSE Class of 2027).',
    images: ['/og-portfolio.png'],
  },
}

const resumeJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Portfolio',
        item: profileData.siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Resume',
        item: `${profileData.siteUrl}/resume`,
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${profileData.siteUrl}/resume`,
    mainEntity: {
      '@type': 'Person',
      name: profileData.name,
      alternateName: profileData.handle,
      url: profileData.siteUrl,
      jobTitle: profileData.seoJobTitle,
      email: `mailto:${profileData.email}`,
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: profileData.education[0].institution,
      },
      sameAs: [profileData.githubUrl, profileData.linkedinUrl],
    },
  },
]

export default function ResumePage() {
  const flagshipProjects = getCaseStudyProjects()
  const additionalProjects = projects.filter(project => !project.caseStudy)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(resumeJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Navbar />
      <main className="pt-24 pb-16 px-5 md:px-10 bg-[#FAF8F5] min-h-screen">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb & Top Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs md:text-sm text-[#888]">
              <Link href="/" className="hover:text-[#1B4FD8] transition-colors">
                Portfolio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#1A1A1A] font-medium">Resume</span>
            </nav>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="text-sm font-medium text-[#4A4A4A] hover:text-[#1B4FD8] transition-colors"
              >
                About Me
              </Link>
              <a
                href={profileData.resumePdfUrl}
                download
                className="bg-[#1B4FD8] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#1440B8] transition-colors inline-flex items-center gap-2"
              >
                <Icon name="download" size={15} /> Download PDF
              </a>
            </div>
          </div>

          {/* Printable Resume Sheet */}
          <article className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-12 space-y-8">
            {/* Header */}
            <header className="border-b border-[#E8E4DE] pb-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h1 className="font-serif text-3xl md:text-5xl tracking-tight text-[#1A1A1A]">
                  {profileData.name}
                </h1>
                <span className="text-xs font-semibold tracking-widest uppercase text-[#1B4FD8]">
                  Class of 2027 · {profileData.location}
                </span>
              </div>
              <p className="text-sm md:text-base font-medium text-[#4A4A4A] mb-4">
                {profileData.roleLine}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs md:text-sm text-[#4A4A4A]">
                <a href={`mailto:${profileData.email}`} className="hover:text-[#1B4FD8] transition-colors">
                  {profileData.email}
                </a>
                <a href={`tel:${profileData.phone.replace(/\s+/g, '')}`} className="hover:text-[#1B4FD8] transition-colors">
                  {profileData.phone}
                </a>
                <Link href="/" className="hover:text-[#1B4FD8] transition-colors">
                  sejeeswarank.me
                </Link>
                <a href={profileData.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#1B4FD8] transition-colors">
                  github.com/sejeeswarank
                </a>
                <a href={profileData.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#1B4FD8] transition-colors">
                  linkedin.com/in/sejeeswarank
                </a>
              </div>
            </header>

            {/* Summary */}
            <section>
              <h2 className="text-xs font-bold tracking-widest uppercase text-[#1B4FD8] mb-2">
                Summary &amp; Availability
              </h2>
              <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed mb-2">
                {profileData.summary}
              </p>
              <p className="text-sm text-[#1A1A1A] font-medium">
                {profileData.availability}
              </p>
            </section>

            {/* Education */}
            <section>
              <h2 className="text-xs font-bold tracking-widest uppercase text-[#1B4FD8] mb-3">
                Education
              </h2>
              <div className="space-y-4">
                {profileData.education.map(edu => (
                  <div key={edu.institution} className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-[#1A1A1A]">{edu.institution}</h3>
                      <p className="text-sm text-[#4A4A4A]">
                        {edu.degree} — <span className="font-medium text-[#1A1A1A]">{edu.grade}</span>
                      </p>
                    </div>
                    <div className="text-xs md:text-sm text-[#888] md:text-right">
                      <div>{edu.period}</div>
                      <div>{edu.location}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Technical Skills */}
            <section>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h2 className="text-xs font-bold tracking-widest uppercase text-[#1B4FD8]">
                  Technical Skills
                </h2>
                <Link href="/#skills" className="text-xs font-semibold text-[#1B4FD8] hover:underline">
                  Interactive Stack →
                </Link>
              </div>
              <div className="space-y-2.5 text-sm text-[#4A4A4A]">
                {skillCategories.map(cat => (
                  <div key={cat.id}>
                    <span className="font-semibold text-[#1A1A1A]">{cat.heading}: </span>
                    <span>{cat.skills.map(skill => skill.name).join(', ')}</span>
                  </div>
                ))}
                <div>
                  <span className="font-semibold text-[#1A1A1A]">Data Structures &amp; Algorithms: </span>
                  <span>{profileData.dsaSummary}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#1A1A1A]">Engineering Practices: </span>
                  <span>{profileData.engineeringPractices.join(', ')}</span>
                </div>
              </div>
            </section>

            {/* Flagship Projects */}
            <section>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h2 className="text-xs font-bold tracking-widest uppercase text-[#1B4FD8]">
                  Flagship Engineering Projects
                </h2>
                <Link href="/#projects" className="text-xs font-semibold text-[#1B4FD8] hover:underline">
                  All Projects →
                </Link>
              </div>
              <div className="space-y-5">
                {flagshipProjects.map(project => (
                  <div key={project.id} className="border-l-2 border-[#E8E4DE] pl-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#1A1A1A]">
                        <Link
                          href={`/projects/${project.caseStudy.slug}`}
                          className="hover:text-[#1B4FD8] transition-colors"
                        >
                          {project.name} — {project.tagline}
                        </Link>
                      </h3>
                      <div className="flex items-center gap-3 text-xs font-semibold">
                        <Link href={`/projects/${project.caseStudy.slug}`} className="text-[#1B4FD8] hover:underline">
                          Case Study
                        </Link>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-[#4A4A4A] hover:text-[#1A1A1A]">
                          GitHub ↗
                        </a>
                      </div>
                    </div>
                    <p className="text-sm text-[#4A4A4A] leading-relaxed mt-1">
                      {project.caseStudy.overview}
                    </p>
                    <p className="text-xs text-[#888] mt-1.5">
                      <strong className="text-[#4A4A4A]">Stack:</strong> {project.tags.join(', ')}
                      {project.metrics && project.metrics.length > 0 ? ` · Verified: ${project.metrics.join(' · ')}` : ''}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-[#F0EDE8]">
                <h3 className="text-sm font-semibold text-[#1A1A1A] mb-2">Additional Shipped Systems</h3>
                <ul className="space-y-1.5 text-sm text-[#4A4A4A]">
                  {additionalProjects.map(project => (
                    <li key={project.id}>
                      <Link href={`/#${project.id}`} className="font-medium text-[#1A1A1A] hover:text-[#1B4FD8]">
                        {project.name}
                      </Link>{' '}
                      ({project.tagline}): {project.tags.join(', ')}.
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Certifications */}
            <section>
              <h2 className="text-xs font-bold tracking-widest uppercase text-[#1B4FD8] mb-3">
                Certifications
              </h2>
              <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#4A4A4A]">
                {certifications.map(cert => (
                  <li key={cert.name} className="bg-[#FAF8F5] border border-[#E8E4DE] rounded-xl px-4 py-3 flex items-start justify-between gap-2">
                    <div>
                      <div className="font-medium text-[#1A1A1A]">{cert.name}</div>
                      <div className="text-xs text-[#888]">{cert.issuer}</div>
                    </div>
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.name}`}
                      className="text-xs font-semibold text-[#1B4FD8] hover:underline shrink-0"
                    >
                      ↗
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}
