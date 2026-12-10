import type { Metadata } from 'next'
import { DM_Sans, DM_Serif_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' })
const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://sejeeswarank.me'),
  title: {
    default: 'Sejeeswaran K | AI & Software Development Engineer',
    template: '%s | Sejeeswaran K',
  },
  description:
    'Final-year B.E. CSE (2027) building AI/ML, Blockchain & Cloud Security systems. Open to AI & Software Development Engineer internships and 2027 roles.',
  authors: [{ name: 'Sejeeswaran K', url: 'https://sejeeswarank.me' }],
  creator: 'Sejeeswaran K',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Sejeeswaran K | AI & Software Development Engineer',
    description:
      'Final-year B.E. CSE (Class of 2027) portfolio showcasing 8 systems in AI/ML, Blockchain, and Cloud Security. Open to internships and 2027 full-time roles.',
    url: 'https://sejeeswarank.me',
    siteName: 'Sejeeswaran K Portfolio',
    locale: 'en_US',
    type: 'profile',
    firstName: 'Sejeeswaran',
    lastName: 'K',
    username: 'sejeeswarank',
    images: [
      {
        url: '/og-portfolio.png',
        width: 1200,
        height: 630,
        alt: 'Sejeeswaran K | AI & Software Development Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sejeeswaran K | AI & Software Development Engineer',
    description:
      'Final-year B.E. CSE (2027) building AI/ML, Blockchain & Cloud Security systems. Open to internships and 2027 full-time roles.',
    images: ['/og-portfolio.png'],
  },
  icons: {
    icon: [
      { url: '/logos/kctracker.png', type: 'image/png' },
    ],
    apple: '/logos/kctracker.png',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${dmSans.variable} ${dmSerif.variable} font-sans bg-cream text-ink antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}