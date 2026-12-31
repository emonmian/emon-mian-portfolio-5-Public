import { BookOpen, ExternalLink, FileText } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { Button } from '@/components/ui/button'

const journals = [
  {
    title: 'Explainable Machine Learning Assisted Terahertz Metamaterial Absorber for Multi-Cancer Cell Bio-sensing',
    researchArea: 'THz Biosensing • Metamaterials • Electromagnetic Sensing',
    published: true,
    journal: 'Next Chemical Engineering (Elsevier)',
    details: 'Volume 3, Article 100124 (December 2026)',
    doi: '10.1016/j.nxcen.2026.100124',
    publicationUrl: 'https://www.sciencedirect.com/science/article/pii/S3050724326001051?via%3Dihub',
  },
  {
    title: 'Numerical Investigation of Optoelectronic Performance Limits in Lead-Free (FA)₀.₅(MA)₀.₅SnI₃ Perovskite Solar Cells Using SCAPS-1D',
    researchArea: 'Perovskite Solar Cells • SCAPS-1D • Photovoltaics',
    published: true,
    journal: 'Optical and Quantum Electronics (Springer Nature)',
    details: 'Volume 58, Article 516 (2026)',
    doi: '10.1007/s11082-026-09102-w',
    publicationUrl: 'https://link.springer.com/article/10.1007/s11082-026-09102-w',
  },
]

const manuscripts = [
  {
    title: 'Zero-Static-Power, Reconfigurable Silicon Photonic MZI Biosensor with 4-Bit Sb2Se3 Phase-Change Biasing for Multi-Stage Cancer Cell Detection',
    researchArea: 'Silicon Photonics • MZI Biosensors • Phase-Change Materials',
    manuscriptUrl: '/manuscripts/Zero_Static_Power_4Bit_Sb2Se3_MZI_Biosensor_Manuscript_Q1.pdf',
  },
  {
    title: 'Zero-Static-Power 4-Bit Programmable Photonic MAC Engine Based on Ultra-Low-Loss Sb2Se3 Phase-Change Mach-Zehnder Interferometers in an SU(4) Clements Mesh',
    researchArea: 'Photonic Computing • MZI Meshes • Phase-Change Materials',
    manuscriptUrl: '/manuscripts/sb2se3-photonic-mac.pdf',
  },
  {
    title: 'Characteristic Mode Analysis-Driven 77 GHz Millimeter-Wave Microstrip Patch Antenna Array for Non-Contact Aircraft Surface Crack Detection',
    researchArea: 'Working Manuscript (2026) • Single-Author Research (Full-Wave 3D EM, CMA & Coupled Thermo-Mechanical FEA)',
    manuscriptUrl: '/manuscripts/CMA_77GHz_mmWave_Patch_Array_Aerospace_SHM_Manuscript_Final_v2.pdf',
    note: 'Still working on this manuscript/study now.',
  },
]

const conferences = [
  {
    title: 'Multi-Resonant Metamaterial Absorber for C & X Bands',
    venue: '2025 International Conference on Electrical, Computer and Communication Engineering (ECCE 2025)',
    location: 'Chittagong, Bangladesh',
    year: '2025',
  },
  {
    title: 'Bacteriophage Virus Shape Tuneable Microwave Metamaterial Absorber for S & C Band Applications',
    venue: '27th International Conference on Computer and Information Technology (ICCIT 2025)',
    location: 'Bangladesh',
    year: '2025',
  },
  {
    title: 'A Machine Learning Approach for Accurate RMSD Estimation',
    venue: '2nd International Conference on Next-Generation Computing, IoT and Machine Learning (NGCIML 2025)',
    location: 'Bangladesh',
    year: '2025',
  },
  {
    title: 'Lead-Free Bilayer Perovskite Solar Cell Optimization',
    venue: 'Conference Publication',
    location: 'Dhaka, Bangladesh',
    year: '2025',
  },
]

export function Publications() {
  return (
    <section id="publications" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Publications"
          title="Research contributions"
          description="Peer-reviewed publications across metamaterials, biosensing, and photovoltaics."
        />

        <div className="space-y-12">
          {/* Journal Articles Section */}
          <div>
            <Reveal className="mb-4 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <h3 className="font-heading text-lg font-semibold">
                Journal Articles
              </h3>
            </Reveal>
            <p className="mb-4 text-sm text-muted-foreground">
              Journal articles in terahertz metamaterials, biosensing, and photovoltaic devices.
            </p>
            <div className="space-y-3">
              {journals.map((pub, i) => (
                <Reveal key={pub.title} delay={i * 0.08}>
                  <article className="glass gradient-border group rounded-2xl p-5 transition-all hover:shadow-lg">
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <h4 className="flex-1 font-heading text-base font-semibold leading-snug text-foreground">
                        {pub.title}
                      </h4>
                      <span
                        className={`mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs ${
                          pub.published
                            ? 'bg-chart-4/15 text-chart-4'
                            : 'bg-accent/15 text-accent-foreground'
                        }`}
                      >
                        {pub.published ? 'Published' : 'Submitted'}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground/75">
                      {pub.researchArea}
                    </p>
                    {pub.journal && (
                      <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
                        <p>
                          {pub.journal}
                          <span className="px-1.5 text-muted-foreground/60">•</span>
                          {pub.details}
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                          <p className="font-mono text-xs text-muted-foreground/75">
                            DOI: {pub.doi}
                          </p>
                          {pub.publicationUrl && (
                            <Button
                              size="sm"
                              variant="outline"
                              nativeButton={false}
                              render={<a href={pub.publicationUrl} target="_blank" rel="noopener noreferrer" />}
                            >
                              <ExternalLink data-icon="inline-start" />
                              View Publication
                            </Button>
                          )}
                        </div>
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
              {manuscripts.map((pub, i) => (
                <Reveal key={pub.title} delay={(journals.length + i) * 0.08}>
                  <article className="glass gradient-border group rounded-2xl p-5 transition-all hover:shadow-lg">
                    <div className="mb-2 flex flex-wrap items-start justify-between gap-3">
                      <h4 className="flex-1 font-heading text-base font-semibold leading-snug text-foreground">
                        {pub.title}
                      </h4>
                      <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-1 font-mono text-xs text-primary">
                        Manuscript Ready
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground/75">{pub.researchArea}</p>
                    <div className="mt-3 flex flex-col items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                      <p>Manuscript Ready for Submission, 2026</p>
                      {pub.note && <p>{pub.note}</p>}
                      <Button
                        size="sm"
                        variant="outline"
                        nativeButton={false}
                        render={<a href={pub.manuscriptUrl} target="_blank" rel="noopener noreferrer" />}
                      >
                        <ExternalLink data-icon="inline-start" />
                        View Manuscript
                      </Button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Conference Papers Section */}
          <div>
            <Reveal className="mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <h3 className="font-heading text-lg font-semibold">
                Conference Papers
              </h3>
            </Reveal>
            <p className="mb-4 text-sm text-muted-foreground">
              Peer-reviewed conference publications across metamaterials, machine learning, and photovoltaics.
            </p>
            <div className="space-y-3">
              {conferences.map((pub, i) => (
                <Reveal key={pub.title} delay={i * 0.08}>
                  <article className="glass gradient-border group rounded-2xl p-5 transition-all hover:shadow-lg">
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <h3 className="flex-1 font-heading text-base font-semibold leading-snug text-foreground">
                        {pub.title}
                      </h3>
                      <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-1 font-mono text-xs text-primary">
                        Published
                      </span>
                    </div>
                    <p className="mb-1 text-sm text-muted-foreground">
                      {pub.venue}
                    </p>
                    <p className="text-xs text-muted-foreground/75">
                      {pub.location} • {pub.year}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
