'use client'

import { motion } from 'framer-motion'
import {
  Microscope,
  BrainCircuit,
  Radar,
  Antenna,
  Layers,
  Plane,
  HeartPulse,
  SlidersHorizontal,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const focusAreas = [
  {
    icon: Microscope,
    title: 'THz Metamaterial Biosensors',
    desc: 'Terahertz metamaterial absorbers and biosensors for multi-cancer cell and bio-sensing.',
  },
  {
    icon: HeartPulse,
    title: 'Photonic MZI Biosensors',
    desc: 'Reconfigurable silicon photonic Mach-Zehnder interferometer biosensors with Sb2Se3 biasing.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Programmable Photonic Circuits',
    desc: 'Zero-static-power Sb2Se3 phase-change photonic circuits and SU(4) Clements mesh MAC engines.',
  },
  {
    icon: Layers,
    title: 'Metamaterial & Metasurface Absorbers',
    desc: 'Multi-resonant microwave and terahertz metamaterial absorbers and functional metasurfaces.',
  },
  {
    icon: BrainCircuit,
    title: 'Explainable ML for EM & Sensing',
    desc: 'Machine learning and explainable AI (SHAP) for terahertz sensing and EM/structural analysis.',
  },
  {
    icon: Plane,
    title: 'Perovskite & Optoelectronics',
    desc: 'Optoelectronic and bandgap/interface optimization of lead-free and bilayer perovskite solar cells.',
  },
  {
    icon: Antenna,
    title: 'mmWave & Antenna Arrays',
    desc: 'CMA-driven 77 GHz mmWave patch arrays, dual-band antennas, and aerospace structural health monitoring.',
  },
  {
    icon: Radar,
    title: 'RF & Embedded EM Systems',
    desc: 'CST Studio Suite, Lumerical, and SCAPS-1D modeling alongside RF and embedded hardware integration.',
  },
]

export function ResearchSummary() {
  return (
    <section id="research-summary" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Research Summary"
          title="What I'm researching"
          description="My research focuses on metamaterials, photonic & MZI sensing, programmable optical circuits, and electromagnetic systems, enhanced antenna gain ,cma analysis antenna."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass gradient-border group relative h-full overflow-hidden rounded-2xl p-6"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-colors group-hover:bg-primary/25" />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                <area.icon className="h-6 w-6" />
              </span>
              <h3 className="relative mt-4 font-heading text-base font-semibold leading-snug">
                {area.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                {area.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
