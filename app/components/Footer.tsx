import Link from 'next/link'
import { SITE_CONFIG } from '@/config/site'

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] border-t border-white/8 px-5 md:px-10 py-6 flex flex-col md:grid md:grid-cols-3 items-center gap-3 md:gap-0 text-center md:text-left">
      <span className="font-serif italic text-white/60 text-sm md:text-base">
        &ldquo;{SITE_CONFIG.footerQuote}&rdquo;
      </span>
      <span className="text-white/60 text-xs md:text-sm tracking-widest uppercase md:text-center">
        {SITE_CONFIG.name} · {SITE_CONFIG.graduationYear}
      </span>
      <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center md:justify-end gap-4 text-xs md:text-sm font-medium">
        {SITE_CONFIG.footerLinks.map(link =>
          link.external ? (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ) : (
            <Link key={link.label} href={link.href} className="text-white/60 hover:text-white transition-colors">
              {link.label}
            </Link>
          )
        )}
      </nav>
    </footer>
  )
}
