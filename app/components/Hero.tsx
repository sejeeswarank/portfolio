'use client'
import { useEffect, useRef, useState } from 'react'
import { projects, skillCategories } from '../data'
import Icon from './Icons'

const GITHUB_USERNAME = 'sejeeswarank'
const CACHE_KEY = 'gh_contributions'

const projectCount = String(projects.length)
const uniqueSkillCount = String(
  new Set(skillCategories.flatMap(category => category.skills.map(skill => skill.name))).size
)

const staticStats = [
  { num: projectCount, label: 'Projects Built' },
  { num: uniqueSkillCount, label: 'Technologies' },
  { num: '7.82', label: 'CGPA' },
]

export default function Hero() {
  const statsRef = useRef<HTMLDivElement>(null)
  const [contributions, setContributions] = useState<string | null>(null)

  useEffect(() => {
    // Show cached value instantly — no waiting, no flash
    const cached = localStorage.getItem(CACHE_KEY)
    if (cached) setContributions(cached)

    async function fetchContributions() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}`
        )
        if (!res.ok) throw new Error('failed')
        const data = await res.json()
        // Sum all years for true all-time total
        const total: number = typeof data?.total === 'object'
          ? Object.values(data.total as Record<string, number>).reduce((a, b) => a + b, 0)
          : data?.total ?? 0
        if (total > 0) {
          const val = `${total}`
          setContributions(val)
          localStorage.setItem(CACHE_KEY, val) // persist for next visit
        }
      } catch {
        // API failed — cached value already shown, nothing more to do
      }
    }
    fetchContributions()
  }, [])

  useEffect(() => {
    const el = statsRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.querySelectorAll('.stat-num').forEach((n, i) => {
          ; (n as HTMLElement).style.animationDelay = `${0.8 + i * 0.12}s`
        })
        observer.unobserve(el)
      }
    }, { threshold: 0.3 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [contributions]) // re-run when contributions loads so new stat also animates

  // Build stats array — insert contributions dynamically if loaded
  const allStats = contributions
    ? [
      staticStats[0],
      staticStats[1],
      { num: contributions, label: 'GitHub Contributions' },
      staticStats[2],
    ]
    : staticStats

  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 pb-12 px-5 md:px-10 relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 80% 50%, rgba(27,79,216,0.07) 0%, transparent 70%)' }} />
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(#E8E4DE 1px, transparent 1px), linear-gradient(90deg, #E8E4DE 1px, transparent 1px)', backgroundSize: '72px 72px', maskImage: 'radial-gradient(ellipse 70% 70% at 80% 50%, black 0%, transparent 70%)' }} />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="max-w-4xl">

          <h1 className="fade-up visible font-serif tracking-tight leading-[1.02] mb-4 md:mb-6" style={{ fontSize: 'clamp(2.2rem, 7vw, 6rem)', transitionDelay: '0.2s' }}>
            Sejees<span className="text-[#1B4FD8]">waran</span> K
            <span className="sr-only"> | </span>
            <span className="block font-sans font-normal text-base md:text-lg text-[#4A4A4A] mt-4 md:mt-5 leading-normal tracking-tight">
              AI Software Engineer · Software Development Engineer
            </span>
          </h1>
          <p className="fade-up visible text-sm md:text-base text-[#888] leading-relaxed max-w-2xl mb-8 md:mb-12" style={{ transitionDelay: '0.42s' }}>
            Final-year B.E. CSE (Blockchain Technology) student at Sathyabama Institute of Science and Technology (Class of 2027).
            I build real world systems combining AI/ML, Blockchain, and Cloud Security.
          </p>
          <div className="fade-up visible flex gap-3 md:gap-4 flex-wrap mb-8" style={{ transitionDelay: '0.52s' }}>
            <a href="#projects" aria-label="Explore AI, Blockchain, and Software Engineering projects" className="bg-[#1B4FD8] text-white px-5 md:px-7 py-3 md:py-3.5 rounded-xl font-semibold text-sm md:text-base hover:bg-[#1440B8] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#1B4FD8]/25 flex items-center gap-2">
              Explore Projects <Icon name="arrowUpRight" size={16} />
            </a>
            <a href="mailto:sejeeswaran@gmail.com" aria-label="Email Sejeeswaran K" className="border-2 border-[#E8E4DE] text-[#1A1A1A] px-5 md:px-7 py-3 md:py-3.5 rounded-xl font-semibold text-sm md:text-base hover:border-[#1A1A1A] transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-2">
              <Icon name="mail" size={16} /> Get in Touch
            </a>
            <a href="/Sejeeswarank_Resume.pdf" download aria-label="Download Sejeeswaran K Resume PDF" className="border-2 border-[#E8E4DE] text-[#1A1A1A] px-5 md:px-7 py-3 md:py-3.5 rounded-xl font-semibold text-sm md:text-base hover:border-[#1A1A1A] transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-2">
              <Icon name="download" size={16} /> Resume
            </a>
          </div>

          <div ref={statsRef} className="flex flex-wrap gap-6 md:gap-12 pt-6 md:pt-8 border-t-2 border-[#E8E4DE] fade-up visible" style={{ transitionDelay: '0.62s' }}>
            {allStats.map(s => (
              <div key={s.label} className="flex flex-col items-center text-center">
                <div className="stat-num font-serif text-3xl md:text-4xl tracking-tight text-[#1A1A1A] leading-none mb-1.5">
                  {s.num}
                </div>
                <div className="text-xs md:text-sm text-[#888] tracking-wide">{s.label}</div>
              </div>
            ))}
            {contributions === null && (
              <div className="flex flex-col items-center text-center">
                <div className="font-serif text-3xl md:text-4xl tracking-tight text-[#E8E4DE] leading-none mb-1.5 animate-pulse">—</div>
                <div className="text-xs md:text-sm text-[#E8E4DE] tracking-wide animate-pulse">GitHub Contributions</div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}