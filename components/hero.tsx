'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Eye, Mail, ArrowRight } from 'lucide-react'
import { LinkedInIcon, ScholarIcon } from '@/components/brand-icons'

const roles = [
  'Photonic & Metamaterial Enthusiast',
  'MZI Optical Sensing & Nonlinear Photonics',
  'THz & EM Engineering',
  'RF and Microwave Enthusiast',
]

const stats = [
  { value: '4+', label: 'Conference Publications' },
  { value: '1+', label: 'Journal Manuscripts' },
  { value: '7+', label: 'Engineering Projects' },
  { value: '2+', label: 'Years Research & Engineering Experience' },
]

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % roles.length)
    }, 3000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-4 pb-16 pt-28 sm:px-6"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6 text-center lg:flex-row lg:items-center lg:gap-10 lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group relative shrink-0"
          >
            <span className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-primary to-accent opacity-30 blur-lg transition-opacity duration-500 group-hover:opacity-50" />
            <img
              src="/profile-photo.jpg"
              alt="Md. Emon Mian, RF and Microwave Engineer"
              className="relative h-24 w-24 rounded-full border border-primary/25 object-cover object-top shadow-md shadow-primary/15 backdrop-blur transition-transform duration-500 group-hover:scale-105 sm:h-28 sm:w-28"
            />
          </motion.div>

          <div className="flex flex-col items-center lg:items-start">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Open to Research Opportunities
            </span>

            <h1 className="font-heading text-4xl font-bold tracking-tight text-balance sm:text-6xl md:text-7xl">
              Md. Emon Mian
            </h1>

            <div className="mt-4 grid font-heading text-xl font-semibold sm:text-2xl md:text-3xl">
              <span className="sr-only">{roles.join('. ')}</span>
              <span aria-hidden="true" className="invisible col-start-1 row-start-1">
                MZI Optical Sensing &amp; Nonlinear Photonics|
              </span>
              <div aria-hidden="true" className="col-start-1 row-start-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={roleIndex}
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
                    className="gradient-text"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
                <span className="ml-1 text-primary motion-safe:animate-pulse">|</span>
              </div>
            </div>

            <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground sm:text-lg">
              Passionate about exploring metamaterials, photonics, and optical &amp; terahertz
              sensing systems. I enjoy working with electromagnetic and photonic simulations
              using CST Studio Suite and Lumerical, designing MZI-based photonic circuits,
              and integrating embedded hardware for sensing and aerospace applications.
              Currently focused on metamaterials, optical &amp; MZI sensing, nonlinear photonics,
              and electromagnetic research, alongside RF, mmWave, and antenna design.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href="/cv-md-emon-mian.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-primary to-accent px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5"
            >
              <Eye className="h-4 w-4" />
              View CV
            </a>
            <a
              href="https://www.linkedin.com/in/emonmian/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/50 px-5 py-3 text-sm font-semibold backdrop-blur transition-colors hover:bg-secondary"
            >
              <LinkedInIcon className="h-4 w-4 text-primary" />
              LinkedIn
            </a>
            <a
              href="https://scholar.google.com/citations?view_op=list_works&hl=en&hl=en&user=kYZIt9YAAAAJ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/50 px-5 py-3 text-sm font-semibold backdrop-blur transition-colors hover:bg-secondary"
            >
              <ScholarIcon className="h-4 w-4 text-primary" />
              Google Scholar
            </a>
            <a
              href="mailto:emon.mian100@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/50 px-5 py-3 text-sm font-semibold backdrop-blur transition-colors hover:bg-secondary"
            >
              <Mail className="h-4 w-4 text-primary" />
              Email Me
            </a>
            </div>
          </div>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:mt-20 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="glass gradient-border relative rounded-2xl p-5 text-center"
            >
              <div className="gradient-text font-heading text-3xl font-bold sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href="#about"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Explore my work
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
