import { profileData } from './data'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

const profileJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: profileData.siteUrl,
  mainEntity: {
    '@type': 'Person',
    name: profileData.name,
    alternateName: profileData.handle,
    url: profileData.siteUrl,
    image: `${profileData.siteUrl}/og-portfolio.png`,
    jobTitle: profileData.seoJobTitle,
    description: profileData.summary,
    email: `mailto:${profileData.email}`,
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: profileData.education[0].institution,
    },
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Software Engineering',
      'Blockchain Development',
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
    sameAs: [profileData.githubUrl, profileData.linkedinUrl],
  },
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}