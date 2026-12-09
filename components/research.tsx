import {
  Microscope,
  Radar,
  Layers,
  Antenna,
  Plane,
  Radio,
  BrainCircuit,
  FlaskConical,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

const topics = [
  { icon: Microscope, title: 'THz & Photonic Biosensors', desc: 'Terahertz metamaterial and silicon photonic MZI biosensing for label-free and cancer cell detection' },
  { icon: FlaskConical, title: 'Programmable Photonic Circuits', desc: 'Zero-static-power Sb2Se3 phase-change photonics and SU(4) Clements mesh MAC engines' },
  { icon: Layers, title: 'Optical & Fiber Sensing', desc: 'Optical sensing, fibre lasers, and nonlinear optics for high-sensitivity wave and environmental monitoring' },
  { icon: Radar, title: 'Metamaterial & Metasurface Absorbers', desc: 'Multi-resonant microwave and terahertz metamaterial absorbers and functional metasurfaces' },
  { icon: Antenna, title: 'Explainable ML & Optoelectronics', desc: 'Explainable AI/ML for sensing and perovskite/optoelectronic device optimization' },
  { icon: Plane, title: 'mmWave & Antenna Arrays', desc: 'CMA-driven 77 GHz mmWave arrays and high-gain antennas for radar and aerospace sensing' },
  { icon: Radio, title: 'Structural Health & RF Systems', desc: 'Aerospace structural health monitoring, RF/microwave systems, and embedded hardware' },
  { icon: BrainCircuit, title: 'Photonic & EM Simulation', desc: 'Modeling and design with Lumerical, CST Studio Suite, SCAPS-1D, and MATLAB' },
]

export function Research() {
  return (
    <section id="research" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Research Interests"
          title="Areas of focus"
          description="Research interests spanning integrated & fiber photonics, MZI & THz biosensing, metamaterials, nonlinear optics, and electromagnetic systems."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic, i) => (
            <Reveal key={topic.title} delay={(i % 4) * 0.08}>
              <div className="glass group relative h-full overflow-hidden rounded-2xl p-6 transition-transform hover:-translate-y-1">
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/10 blur-2xl transition-colors group-hover:bg-primary/20" />
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <topic.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-base font-semibold">
                  {topic.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {topic.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
