import type { Metadata } from 'next'
import Link from 'next/link'
import {
  certifications,
  getCaseStudyProjects,
  profileData,
  skillCategories,
} from '../data'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Icon from '../components/Icons'

const uniqueSkillCount = new Set(
  skillCategories.flatMap(category => category.skills.map(skill => skill.name))
).size

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Sejeeswaran K — Final-year B.E. CSE (Blockchain Technology, Class of 2027) undergraduate at Sathyabama Institute of Science and Technology building AI/ML, Blockchain, and Cloud Security systems.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Sejeeswaran K | AI & Software Development Engineer',
    description:
      'Education, technical focus across AI/ML, Blockchain, and Cloud Security, engineering approach, and 2027 internship/full-time career direction.',
    url: 'https://sejeeswarank.me/about',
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
        alt: 'About Sejeeswaran K — AI & Software Development Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Sejeeswaran K | AI & Software Development Engineer',
    description:
      'Final-year B.E. CSE (Class of 2027) building end-to-end systems in AI/ML, Blockchain, and Cloud Security.',
    images: ['/og-portfolio.png'],
  },
}

const aboutJsonLd = [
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
        name: 'About',
        item: `${profileData.siteUrl}/about`,
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${profileData.siteUrl}/about`,
    mainEntity: {
      '@type': 'Person',
      name: profileData.name,
      alternateName: profileData.handle,
      url: profileData.siteUrl,
      image: `${profileData.siteUrl}/og-portfolio.png`,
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

export default function AboutPage() {
  const flagshipProjects = getCaseStudyProjects()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutJsonLd).replace(/</g, '\\u003c'),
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
            <span className="text-[#1A1A1A] font-medium">About</span>
          </nav>

          {/* Profile Hero Card */}
          <header className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-10 mb-8">
            <div className="text-xs font-semibold tracking-widest uppercase text-[#1B4FD8] mb-2">
              Professional Profile · {profileData.location}
            </div>
            <h1 className="font-serif text-3xl md:text-5xl tracking-tight text-[#1A1A1A] mb-3">
              About {profileData.name}
            </h1>
            <p className="text-base md:text-lg font-medium text-[#4A4A4A] mb-5">
              {profileData.roleLine} · Final-Year B.E. CSE (Class of 2027)
            </p>
            <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed mb-6">
              {profileData.summary} Across {uniqueSkillCount} technologies spanning Python, TypeScript, Next.js,
              FastAPI, PyTorch, Solidity, and AWS, my focus is turning complex technical requirements into working,
              well-tested software.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/resume"
                className="bg-[#1B4FD8] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#1440B8] transition-colors inline-flex items-center gap-2"
              >
                View HTML Resume <Icon name="arrowUpRight" size={14} />
              </Link>
              <Link
                href="/#projects"
                className="border-2 border-[#E8E4DE] text-[#1A1A1A] text-sm font-semibold px-5 py-2.5 rounded-xl hover:border-[#1A1A1A] transition-colors"
              >
                Browse All 8 Projects
              </Link>
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-[#E8E4DE] text-[#1A1A1A] text-sm font-semibold px-5 py-2.5 rounded-xl hover:border-[#1A1A1A] transition-colors inline-flex items-center gap-2"
              >
                <Icon name="github" size={15} /> GitHub
              </a>
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-[#E8E4DE] text-[#1A1A1A] text-sm font-semibold px-5 py-2.5 rounded-xl hover:border-[#1A1A1A] transition-colors inline-flex items-center gap-2"
              >
                <Icon name="linkedin" size={15} /> LinkedIn
              </a>
            </div>
          </header>

          {/* Education & Problem Solving */}
          <section className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-8">
              <h2 className="font-serif text-2xl tracking-tight text-[#1A1A1A] mb-5">
                Education
              </h2>
              <div className="space-y-5">
                {profileData.education.map(edu => (
                  <div key={edu.institution} className="border-l-2 border-[#1B4FD8] pl-4">
                    <div className="text-xs font-semibold tracking-wider uppercase text-[#1B4FD8] mb-1">
                      {edu.period} · {edu.grade}
                    </div>
                    <h3 className="text-base font-semibold text-[#1A1A1A]">{edu.institution}</h3>
                    <p className="text-sm text-[#4A4A4A] mt-0.5">{edu.degree}</p>
                    <p className="text-xs text-[#888] mt-1">{edu.location}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-8 flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-2xl tracking-tight text-[#1A1A1A] mb-4">
                  Career Direction &amp; Foundations
                </h2>
                <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed mb-4">
                  {profileData.availability}
                </p>
                <p className="text-sm text-[#4A4A4A] leading-relaxed mb-5">
                  <strong className="font-semibold text-[#1A1A1A]">Data Structures &amp; Algorithms:</strong>{' '}
                  {profileData.dsaSummary}.
                </p>
              </div>
              <div>
                <div className="text-xs font-semibold tracking-widest uppercase text-[#888] mb-2.5">
                  Core Engineering Practices
                </div>
                <div className="flex flex-wrap gap-2">
                  {profileData.engineeringPractices.map(item => (
                    <span
                      key={item}
                      className="bg-[#FAF8F5] border border-[#E8E4DE] text-[#4A4A4A] text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Technical Interests */}
          <section className="mb-8">
            <h2 className="font-serif text-2xl md:text-3xl tracking-tight text-[#1A1A1A] mb-4">
              Technical Interests &amp; Focus Areas
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              {profileData.technicalInterests.map(item => (
                <div key={item.title} className="bg-white border border-[#E8E4DE] rounded-3xl p-6">
                  <h3 className="text-base font-semibold text-[#1A1A1A] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#4A4A4A] leading-relaxed mb-4">{item.desc}</p>
                  <Link
                    href={item.linkHref}
                    className="text-sm font-semibold text-[#1B4FD8] hover:underline"
                  >
                    {item.linkLabel}
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Engineering Approach */}
          <section className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-10 mb-8">
            <h2 className="font-serif text-2xl md:text-3xl tracking-tight text-[#1A1A1A] mb-6">
              How I Build Software
            </h2>
            <div className="grid md:grid-cols-3 gap-5">
              {profileData.engineeringPrinciples.map(item => (
                <div key={item.title} className="bg-[#FAF8F5] border border-[#E8E4DE] rounded-2xl p-5">
                  <h3 className="text-base font-semibold text-[#1B4FD8] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#4A4A4A] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Flagship Case Studies & Credentials */}
          <section className="grid md:grid-cols-2 gap-6 mb-10">
            <div className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-8">
              <h2 className="font-serif text-2xl tracking-tight text-[#1A1A1A] mb-4">
                Flagship Engineering Case Studies
              </h2>
              <ul className="space-y-3">
                {flagshipProjects.map(project => (
                  <li key={project.id}>
                    <Link
                      href={`/projects/${project.caseStudy.slug}`}
                      className="block bg-[#FAF8F5] border border-[#E8E4DE] rounded-2xl p-4 hover:border-[#1B4FD8] transition-colors"
                    >
                      <div className="font-semibold text-sm text-[#1A1A1A]">{project.name}</div>
                      <div className="text-xs text-[#1B4FD8] mt-0.5">{project.tagline}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#E8E4DE] rounded-3xl p-6 md:p-8">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="font-serif text-2xl tracking-tight text-[#1A1A1A]">
                  Verified Credentials ({certifications.length})
                </h2>
                <Link href="/#certifications" className="text-xs font-semibold text-[#1B4FD8] hover:underline">
                  View on Home →
                </Link>
              </div>
              <ul className="space-y-2.5 text-sm text-[#4A4A4A]">
                {certifications.map(cert => (
                  <li key={cert.name} className="flex items-start justify-between gap-3 border-b border-[#F0EDE8] pb-2.5 last:border-b-0 last:pb-0">
                    <div>
                      <span className="font-medium text-[#1A1A1A]">{cert.name}</span>
                      <span className="block text-xs text-[#888]">{cert.issuer}</span>
                    </div>
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#1B4FD8] hover:underline shrink-0"
                    >
                      Verify ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Contact Banner */}
          <section className="bg-[#1A1A1A] text-white rounded-3xl p-6 md:p-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl mb-1">Looking for an SDE or AI Engineering Intern / 2027 Grad?</h2>
              <p className="text-sm text-white/60">
                Reach out directly at {profileData.email} or inspect the full HTML resume.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/resume"
                className="border border-white/25 text-white text-sm font-semibold px-5 py-3 rounded-xl hover:bg-white/10 transition-colors"
              >
                Open Resume
              </Link>
              <Link
                href="/#contact"
                className="bg-[#1B4FD8] text-white text-sm font-semibold px-5 py-3 rounded-xl hover:bg-[#1440B8] transition-colors"
              >
                Contact Me →
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
