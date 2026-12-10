import { cms } from '@/lib/cms'
import type { Project } from '@/components/projects'
import { ParticleBackground } from '@/components/particle-background'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { ResearchVision } from '@/components/research-vision'
import { ResearchSummary } from '@/components/research-summary'
import { Experience } from '@/components/experience'
import { Publications } from '@/components/publications'
import { Research } from '@/components/research'
import { Projects } from '@/components/projects'
import { Skills } from '@/components/skills'
import { Awards } from '@/components/awards'
import { Certifications } from '@/components/certifications'
import { AllCertificates } from '@/components/all-certificates'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default async function Page() {
  const entry = await cms.getEntry(
    'projects',
    'zero-static-power-silicon-photonic-mzi-biosensor',
  )
  const featuredProject: Project | undefined =
    entry?.data.status === 'published'
      ? {
          image: entry.data.image,
          title: entry.data.title,
          desc: entry.data.description,
          metrics: entry.data.metrics,
          tags: entry.data.tags,
        }
      : undefined

  return (
    <>
      <ParticleBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <ResearchVision />
        <ResearchSummary />
        <Experience />
        <Publications />
        <Research />
        <Projects featuredProject={featuredProject} />
        <Skills />
        <Awards />
        <Certifications />
        <AllCertificates />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
