'use client'

import {
  Radio,
  Antenna,
  Waves,
  Radar,
  Layers,
  Microscope,
  Activity,
  ScanLine,
  Sigma,
  LineChart,
  BookMarked,
  Library,
  Table2,
  BarChart3,
  Signal,
  Wifi,
  Plane,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

type Expertise = {
  icon: LucideIcon
  title: string
  description: string
}

const coreExpertise: Expertise[] = [
  {
    icon: Radio,
    title: 'RF & Microwave Engineering',
    description: 'High-frequency circuit and system design across RF and microwave bands.',
  },
  {
    icon: Antenna,
    title: 'Antenna Design & Array Antennas',
    description: 'Single-element and phased array antennas for high-gain applications.',
  },
  {
    icon: Waves,
    title: 'Electromagnetic Simulation',
    description: 'Full-wave EM modeling, parametric studies, and optimization.',
  },
  {
    icon: Radar,
    title: 'Radar & Sensing Systems',
    description: 'Radar front-ends and sensing architectures for detection systems.',
  },
  {
    icon: Layers,
    title: 'Metamaterials & EM Absorbers',
    description: 'Engineered surfaces for near-unity electromagnetic absorption.',
  },
  {
    icon: Microscope,
    title: 'THz Biosensing',
    description: 'Terahertz metamaterial sensors for label-free biological detection.',
  },
  {
    icon: Activity,
    title: 'Structural Health Monitoring',
    description: 'Non-destructive evaluation of structural integrity over time.',
  },
  {
    icon: ScanLine,
    title: 'Aircraft Crack Detection',
    description: 'Electromagnetic techniques for detecting fatigue cracks in aircraft.',
  },
]

type Tool = {
  icon: LucideIcon
  name: string
  note: string
}

const featuredTools = [
  {
    icon: Waves,
    name: 'CST Studio Suite',
    label: 'Primary Platform',
    note: 'Primary EM & Metamaterial Suite',
    description:
      'Full-wave electromagnetic simulation for antennas, metamaterial & THz absorbers, parametric sweeps, and field analysis.',
  },
  {
    icon: Antenna,
    name: 'Ansys HFSS',
    label: 'Core Simulation',
    note: '3D EM & Wave Solver',
    description:
      'High-frequency 3D electromagnetic simulation and wave/scattering analysis for antennas, RF/mmWave, and metamaterials.',
  },
  {
    icon: Zap,
    name: 'Lumerical',
    label: 'Core Simulation',
    note: 'Photonic & Optical Simulation',
    description:
      'Photonic device, waveguide/MZI, and optical/terahertz simulation and mode/circuit modeling.',
  },
]

const tools: Tool[] = [
  { icon: Signal, name: 'ADS', note: 'RF/microwave circuits' },
  { icon: Sigma, name: 'MATLAB', note: 'Analysis & scripting' },
  { icon: LineChart, name: 'OriginPro', note: 'Scientific plotting' },
  { icon: BookMarked, name: 'EndNote', note: 'Reference management' },
  { icon: Library, name: 'Mendeley', note: 'Reference management' },
  { icon: Table2, name: 'Microsoft Excel', note: 'Data handling' },
  { icon: BarChart3, name: 'Power BI', note: 'Data visualization' },
]

const researchInterests: Expertise[] = [
  {
    icon: Antenna,
    title: 'Integrated Photonics & Optical Computing',
    description: 'Programmable photonic circuits, MZI meshes, and optical signal processing',
  },
  {
    icon: Radar,
    title: 'Photonic MZI Biosensors',
    description: 'High-sensitivity, label-free silicon photonic MZI biosensing platforms',
  },
  {
    icon: Signal,
    title: 'Metamaterials & Metasurfaces',
    description: 'Functional metasurfaces and multi-resonant absorbers across microwave and THz bands',
  },
  {
    icon: Layers,
    title: 'THz Sensors & Biosensing',
    description: 'Terahertz metamaterial biosensors for biomolecular and cancer cell detection',
  },
  {
    icon: Microscope,
    title: 'Optical & Fiber Sensing',
    description: 'Fibre lasers, optical sensing, and nonlinear optics for precision monitoring',
  },
  {
    icon: Wifi,
    title: 'Phase-Change Photonics',
    description: 'Zero-static-power reconfigurable Sb2Se3 phase-change photonic devices',
  },
  {
    icon: Plane,
    title: 'High-Gain Antenna Arrays',
    description: 'CMA-driven, beamforming, and gain-enhanced microstrip patch arrays',
  },
  {
    icon: Waves,
    title: 'mmWave & RF Systems',
    description: '77 GHz mmWave, dual-band, and directional antennas for 5G/6G and telemetry',
  },
  {
    icon: Activity,
    title: 'Radar & Electromagnetic Sensing',
    description: 'Radar sensing, RCS reduction, and EM-based material and environment detection',
  },
  {
    icon: ScanLine,
    title: 'Structural Health Monitoring',
    description: 'Aerospace structural health monitoring and non-destructive crack detection',
  },
]

function ExpertiseCard({ item, delay }: { item: Expertise; delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="glass gradient-border group h-full rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
        <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground transition-transform duration-300 group-hover:scale-110">
          <item.icon className="h-5 w-5" />
        </span>
        <h4 className="font-heading text-base font-semibold leading-snug text-balance">
          {item.title}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
          {item.description}
        </p>
      </div>
    </Reveal>
  )
}

export function Skills() {
  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Expertise"
          title="Technical & research profile"
          description="A research-focused overview of core competencies, simulation tools, and active areas of interest in RF, electromagnetics, and sensing."
        />

        {/* 1. Core Expertise */}
        <div className="mb-20">
          <Reveal>
            <h3 className="mb-6 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
              Core Expertise
            </h3>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coreExpertise.map((item, i) => (
              <ExpertiseCard key={item.title} item={item} delay={(i % 4) * 0.08} />
            ))}
          </div>
        </div>

        {/* 2. Research Tools & Software */}
        <div className="mb-20">
          <Reveal>
            <h3 className="mb-6 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
              Research Tools &amp; Software
            </h3>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {featuredTools.map((tool, i) => (
              <Reveal key={tool.name} delay={i * 0.08}>
                <div className="glass gradient-border group relative h-full overflow-hidden rounded-2xl p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
                  />
                  <div className="relative">
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground">
                        <tool.icon className="h-6 w-6" />
                      </span>
                      <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary">
                        {tool.label}
                      </span>
                    </div>
                    <h4 className="font-heading text-2xl font-bold">{tool.name}</h4>
                    <p className="mt-2 text-sm font-medium text-primary">{tool.note}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                      {tool.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Other tools grid */}
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((tool, i) => (
              <Reveal key={tool.name} delay={(i % 2) * 0.08}>
                <div className="glass group flex h-full items-center gap-3 rounded-xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <tool.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-medium leading-tight">
                      {tool.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {tool.note}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 3. Research Interests */}
        <div>
          <Reveal>
            <h3 className="mb-6 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
              Research Interests
            </h3>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {researchInterests.map((item, i) => (
              <ExpertiseCard key={item.title} item={item} delay={(i % 4) * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
