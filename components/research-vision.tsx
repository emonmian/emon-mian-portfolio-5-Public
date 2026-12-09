'use client'

import { Zap } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'

export function ResearchVision() {
  return (
    <section id="research-vision" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Research Vision"
          title="Advancing Photonics, Metamaterials & Optical Sensing"
          description="Exploring integrated and fiber photonics, functional metamaterials, label-free optical/THz biosensing, and electromagnetic systems."
        />

        <Reveal>
          <div className="glass gradient-border rounded-2xl p-8 sm:p-10">
            <div className="flex gap-4 sm:gap-6">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-gradient-to-br from-primary/20 to-accent/10 text-primary sm:h-14 sm:w-14">
                <Zap className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading text-lg font-semibold sm:text-xl">
                  My Research Objectives
                </h3>
                <div className="mt-4 space-y-4 text-muted-foreground">
                  <p className="leading-relaxed">
                    My research currently focuses on advancing photonics, functional metamaterials, and optical and terahertz biosensing—ranging from reconfigurable silicon photonic Mach-Zehnder interferometer (MZI) biosensors and zero-static-power Sb2Se3 phase-change photonic circuits to multi-resonant microwave and terahertz metamaterial absorbers.
                  </p>
                  <p className="leading-relaxed">
                    I am particularly interested in label-free biomolecular and multi-stage cancer cell detection, programmable optical computing (SU(4) Clements meshes), optical sensing, and nonlinear/fiber photonics, supported by simulation-driven modeling in Lumerical, CST Studio Suite, and SCAPS-1D alongside explainable machine learning.
                  </p>
                  <p className="leading-relaxed">
                    Building on my background in RF/mmWave antenna arrays, radar sensing, and aerospace structural health monitoring, my long-term goal is to bridge photonic, metamaterial, and electromagnetic engineering for next-generation sensing and optical computing applications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
