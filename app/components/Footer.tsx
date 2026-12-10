import Link from 'next/link'
import { profileData } from '../data'

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] border-t border-white/8 px-5 md:px-10 py-6 flex flex-col md:grid md:grid-cols-3 items-center gap-3 md:gap-0 text-center md:text-left">
      <span className="font-serif italic text-white/60 text-sm md:text-base">
        &ldquo;Don&apos;t wait for it. Make it wait for us.&rdquo;
      </span>
      <span className="text-white/60 text-xs md:text-sm tracking-widest uppercase md:text-center">
        {profileData.name} · 2027
      </span>
      <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center md:justify-end gap-4 text-xs md:text-sm font-medium">
        <Link href="/about" className="text-white/60 hover:text-white transition-colors">
          About
        </Link>
        <Link href="/resume" className="text-white/60 hover:text-white transition-colors">
          Resume
        </Link>
        <Link href="/#certifications" className="text-white/60 hover:text-white transition-colors">
          Certifications
        </Link>
        <a
          href={profileData.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/60 hover:text-white transition-colors"
        >
          GitHub ↗
        </a>
        <a
          href={profileData.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/60 hover:text-white transition-colors"
        >
          LinkedIn ↗
        </a>
      </nav>
    </footer>
  )
}
