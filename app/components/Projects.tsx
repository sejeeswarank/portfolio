import Image from 'next/image'
import Link from 'next/link'
import { projects } from '../data'
import Icon from './Icons'
import AnimatedSection from './AnimatedSection'

function ProjectLogo({ logo, name, tagline, size, logoBg }: Readonly<{ logo: string; name: string; tagline: string; size: number; logoBg?: string }>) {
  const alt = `${name} — ${tagline} logo`
  if (logoBg) {
    return (
      <div className="rounded-2xl shrink-0 overflow-hidden flex items-center justify-center" style={{ width: size, height: size, background: logoBg }}>
        <Image src={logo} alt={alt} width={size} height={size} className="object-contain" />
      </div>
    )
  }
  return <Image src={logo} alt={alt} width={size} height={size} className="object-contain rounded-2xl" />
}

export default function Projects() {
  const featured = projects.find(p => p.featured)!
  const rest = projects.filter(p => !p.featured)

  return (
    <section id="projects" className="py-12 md:py-16 px-5 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">

        <AnimatedSection className="mb-10">
          <div className="text-xs font-semibold tracking-widest uppercase text-[#1B4FD8] mb-3">Work</div>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-4">Featured AI, Blockchain &amp; Software Projects</h2>
          <p className="text-base text-[#888] max-w-xl leading-relaxed">Real-world systems built across AI/ML, Blockchain, full-stack engineering, and cloud security.</p>
        </AnimatedSection>

        {/* Featured */}
        <AnimatedSection id={featured.id} delay={100} className="rounded-3xl border border-[#1B4FD8]/15 bg-gradient-to-br from-[#EEF2FF] to-[#F8F9FF] p-6 md:p-12 lg:p-16 grid md:grid-cols-2 gap-8 md:gap-14 items-start mb-10">
          <div className="flex flex-col justify-between h-full">
            <div className="flex items-center gap-3 md:gap-5 mb-4 md:mb-5">
              <ProjectLogo logo={featured.logo} name={featured.name} tagline={featured.tagline} size={48} logoBg={featured.logoBg} />
              <div>
                <h3 className="font-serif text-lg md:text-3xl tracking-tight">
                  {featured.name}
                  <span className="sr-only"> — {featured.tagline}</span>
                </h3>
                <p className="text-xs md:text-sm font-medium text-[#1B4FD8] mt-0.5">{featured.tagline}</p>
                {featured.status === 'ongoing' && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-amber-600 bg-amber-50 border border-amber-200 px-2 md:px-3 py-1 rounded-full mt-1.5 md:mt-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    {' '}In Progress
                  </span>
                )}
              </div>
            </div>
            <p className="text-sm md:text-base text-[#4A4A4A] leading-relaxed mb-5 md:mb-7">{featured.desc}</p>
            <div className="flex flex-wrap gap-2 md:gap-3 mb-6 md:mb-9">
              {featured.tags.map(t => (
                <span key={t} className="bg-[#EEF2FF] text-[#1B4FD8] text-xs md:text-sm font-medium px-3 md:px-4 py-1.5 md:py-2 rounded-full">{t}</span>
              ))}
            </div>
            <div className="flex gap-3 md:gap-4 flex-wrap">
              {featured.liveUrl && (
                <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${featured.name} live demo`} className="bg-[#1B4FD8] text-white text-sm font-semibold px-5 md:px-6 py-2.5 md:py-3 rounded-xl hover:bg-[#1440B8] transition-colors flex items-center gap-2">
                  <Icon name="externalLink" size={14} /> Live Demo
                </a>
              )}
              
              {featured.downloads?.map(d => (
                <a
                  key={d.platform}
                  href={d.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={d.title}
                  aria-label={`${featured.name} ${d.title}`}
                  className="border-2 border-[#E8E4DE] text-[#1A1A1A] text-sm font-semibold px-5 md:px-6 py-2.5 md:py-3 rounded-xl hover:border-[#1A1A1A] transition-colors flex items-center gap-2"
                >
                  <Icon name={d.platform} size={15} /> {d.label}
                </a>
              ))}
              <a href={featured.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${featured.name} GitHub repository`} className="border-2 border-[#E8E4DE] text-[#1A1A1A] text-sm font-semibold px-5 md:px-6 py-2.5 md:py-3 rounded-xl hover:border-[#1A1A1A] transition-colors flex items-center gap-2">
                <Icon name="github" size={15} /> GitHub
              </a>
              {featured.caseStudy && (
                <Link
                  href={`/projects/${featured.caseStudy.slug}`}
                  aria-label={`Read ${featured.name} engineering case study`}
                  className="text-sm font-semibold text-[#1B4FD8] hover:underline px-2 py-2.5 md:py-3 flex items-center gap-1"
                >
                  Case Study &rarr;
                </Link>
              )}
            </div>
          </div>
          {/* Pipeline */}
          <div className="bg-white rounded-2xl border border-[#1B4FD8]/10 p-4 md:p-8 flex flex-col gap-3 md:gap-5">
            <h4 className="text-xs md:text-sm font-bold tracking-widest uppercase text-[#888] mb-1 md:mb-2">How It Works</h4>
            {featured.pipeline?.map((step, i) => (
              <div key={step.label}>
                <div className="flex items-center gap-3 md:gap-4 bg-[#FAF8F5] rounded-xl px-3 md:px-5 py-2.5 md:py-4 border border-[#E8E4DE]">
                  <div className="w-8 h-8 md:w-12 md:h-12 bg-[#EEF2FF] rounded-lg md:rounded-xl flex items-center justify-center text-[#1B4FD8] shrink-0">
                    <Icon name={step.icon} size={15} />
                  </div>
                  <div>
                    <div className="text-xs md:text-base font-semibold text-[#1A1A1A] leading-snug">{step.label}</div>
                    <div className="text-xs md:text-sm text-[#888] mt-0.5 leading-snug">{step.sub}</div>
                  </div>
                </div>
                {i < (featured.pipeline?.length ?? 0) - 1 && (
                  <div className="flex justify-center my-1 md:my-2">
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1B4FD8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p, i) => (
            <AnimatedSection key={p.id} id={p.id} delay={i * 80 + 150} className="project-card group bg-[#FAF8F5] border border-[#E8E4DE] rounded-3xl p-6 md:p-7 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/5 hover:border-transparent transition-all duration-300 relative overflow-hidden flex flex-col">
              <div className="hover-bar absolute top-0 left-0 right-0 h-0.5 bg-[#1B4FD8]" />
              <div className="flex items-start justify-between mb-4">
                <ProjectLogo logo={p.logo} name={p.name} tagline={p.tagline} size={50} logoBg={p.logoBg} />
                <div className="flex gap-2">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" title="Live Demo" aria-label={`${p.name} live demo`} className="w-10 h-10 border border-[#E8E4DE] bg-white rounded-xl flex items-center justify-center text-[#888] hover:border-[#1B4FD8] hover:text-[#1B4FD8] transition-all duration-200">
                      <Icon name="externalLink" size={16} />
                    </a>
                  )}
                  {p.downloads?.map(d => (
                    <a
                      key={d.platform}
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={d.title}
                      aria-label={`${p.name} ${d.title}`}
                      className="h-10 px-2.5 border border-[#E8E4DE] bg-white rounded-xl flex items-center justify-center gap-1.5 text-[#888] hover:border-[#1B4FD8] hover:text-[#1B4FD8] transition-all duration-200"
                    >
                      <Icon name={d.platform} size={15} />
                      <span className="text-[11px] font-semibold tracking-wide">{d.label}</span>
                    </a>
                  ))}
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" title="GitHub Repository" aria-label={`${p.name} GitHub repository`} className="w-10 h-10 border border-[#E8E4DE] bg-white rounded-xl flex items-center justify-center text-[#888] hover:border-[#1B4FD8] hover:text-[#1B4FD8] transition-all duration-200">
                    <Icon name="github" size={17} />
                  </a>
                </div>
              </div>
              <h3 className="font-serif text-xl tracking-tight mb-1">
                {p.name}
                <span className="sr-only"> — {p.tagline}</span>
              </h3>
              <p className="text-xs font-medium text-[#1B4FD8] mb-2.5">{p.tagline}</p>
              <p className="text-[#888] text-sm leading-relaxed mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map(t => (
                  <span key={t} className="bg-[#F0F0F0] text-[#4A4A4A] text-xs font-medium px-3 py-1 rounded-full">{t}</span>
                ))}
              </div>
              {p.caseStudy && (
                <div className="mt-auto pt-4">
                  <div className="pt-3 border-t border-[#E8E4DE]">
                    <Link
                      href={`/projects/${p.caseStudy.slug}`}
                      aria-label={`Read ${p.name} engineering case study`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4FD8] hover:underline"
                    >
                      Read Case Study &rarr;
                    </Link>
                  </div>
                </div>
              )}
            </AnimatedSection>
          ))}
        </div>

      </div>
    </section>
  )
}