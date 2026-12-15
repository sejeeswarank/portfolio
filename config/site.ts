export type NavLinkItem = {
  label: string
  href: string
  sectionId?: string
}

export type FooterLinkItem = {
  label: string
  href: string
  external: boolean
}

const HANDLE = 'sejeeswarank'
const SITE_URL = 'https://sejeeswarank.me'
const GITHUB_URL = `https://github.com/${HANDLE}`
const LINKEDIN_URL = `https://www.linkedin.com/in/${HANDLE}`

export const SITE_CONFIG = {
  name: 'Sejeeswaran K',
  firstName: 'Sejeeswaran',
  lastName: 'K',
  handle: HANDLE,
  siteName: 'Sejeeswaran K Portfolio',
  domain: 'sejeeswarank.me',
  url: SITE_URL,
  email: 'sejeeswaran@gmail.com',
  phone: '+91 8111010133',
  location: 'Tamil Nadu, India',
  roleLine: 'AI & Software Development Engineer',
  seoJobTitle: 'AI & Software Development Engineer',
  institution: 'Sathyabama Institute of Science and Technology',
  graduationYear: '2027',
  cgpa: '7.82',
  projectCountDisplay: '10+',
  githubUsername: HANDLE,
  githubUrl: GITHUB_URL,
  linkedinUrl: LINKEDIN_URL,
  resumePdfUrl: '/Sejeeswarank_Resume.pdf',
  logoUrl: '/logos/kctracker.png',
  logoAlt: 'Sejeeswaran K logo',
  footerQuote: "Don't wait for it. Make it wait for us.",
  navLinks: [
    { label: 'Projects', href: '/#projects', sectionId: 'projects' },
    { label: 'Skills', href: '/#skills', sectionId: 'skills' },
    { label: 'About', href: '/about' },
    { label: 'Resume', href: '/resume' },
  ] satisfies NavLinkItem[],
  ctaLink: {
    label: 'Contact',
    href: '/#contact',
    sectionId: 'contact',
  } satisfies NavLinkItem,
  footerLinks: [
    { label: 'About', href: '/about', external: false },
    { label: 'Resume', href: '/resume', external: false },
    { label: 'Certifications', href: '/#certifications', external: false },
    { label: 'GitHub ↗', href: GITHUB_URL, external: true },
    { label: 'LinkedIn ↗', href: LINKEDIN_URL, external: true },
  ] satisfies FooterLinkItem[],
  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'Software Engineering',
    'Blockchain Technology',
    'Cloud Security',
    'Python',
    'TypeScript',
    'Solidity',
    'Next.js',
    'React',
    'Flask',
    'FastAPI',
    'PyTorch',
    'AWS',
  ],
} as const
