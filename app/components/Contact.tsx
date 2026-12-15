import Link from 'next/link'
import { SITE_CONFIG } from '@/config/site'
import Icon from './Icons'
import AnimatedSection from './AnimatedSection'

export default function Contact() {
  const links = [
    { iconName: 'mail', label: 'EMAIL', value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
    { iconName: 'phone', label: 'PHONE', value: SITE_CONFIG.phone, href: `tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}` },
    { iconName: 'linkedin', label: 'LINKEDIN', value: `in/${SITE_CONFIG.handle}`, href: SITE_CONFIG.linkedinUrl },
    { iconName: 'github', label: 'GITHUB', value: `github.com/${SITE_CONFIG.handle}`, href: SITE_CONFIG.githubUrl },
  ]
  return (
    <section id="contact" className="py-12 md:py-16 px-5 md:px-10 bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto text-center">
        <AnimatedSection>
          <div className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-3">Get In Touch</div>
          <h2 className="font-serif text-3xl md:text-5xl tracking-tight text-white mb-4">Connect for SDE &amp; AI Roles</h2>
          <p className="text-sm md:text-base text-white/50 max-w-lg mx-auto leading-relaxed mb-4">
            I&apos;m a final-year B.E. CSE (Blockchain Technology, Class of {SITE_CONFIG.graduationYear}) student open to {SITE_CONFIG.seoJobTitle} internships and {SITE_CONFIG.graduationYear} full-time roles. Feel free to reach out, I&apos;d love to chat!
          </p>
          <div className="flex items-center justify-center gap-5 text-xs md:text-sm font-medium text-white/70 mb-10 md:mb-12">
            <Link href="/about" className="hover:text-white underline underline-offset-4 transition-colors">
              About Me
            </Link>
            <span aria-hidden="true" className="text-white/30">·</span>
            <Link href="/resume" className="hover:text-white underline underline-offset-4 transition-colors">
              HTML Resume &amp; PDF
            </Link>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={120} className="grid grid-cols-1 sm:grid-cols-2 md:flex md:justify-center gap-4 md:gap-6 flex-wrap mb-10 md:mb-12 stagger-children">
          {links.map(l => (
            <a key={l.label} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
              className="bg-white/5 border border-white/10 rounded-2xl px-5 md:px-7 py-4 md:py-5 flex items-center gap-3 md:gap-4 text-sm md:text-base font-medium hover:bg-white/10 hover:border-white/25 hover:-translate-y-1 transition-all duration-200">
              <div className="w-10 h-10 md:w-11 md:h-11 bg-white/10 rounded-xl flex items-center justify-center text-white/70 shrink-0">
                <Icon name={l.iconName} size={18} />
              </div>
              <div className="text-left">
                <div className="text-xs text-white/40 tracking-widest mb-0.5">{l.label}</div>
                <div className="text-sm md:text-base">{l.value}</div>
              </div>
            </a>
          ))}
        </AnimatedSection>
        <AnimatedSection delay={240}>
          <p className="font-serif text-2xl md:text-4xl italic text-white/50 tracking-tight max-w-3xl mx-auto leading-relaxed">
            &ldquo;I don&apos;t just learn technologies,<br />I build systems with them.&rdquo;
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}