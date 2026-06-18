import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  Building2,
  Check,
} from 'lucide-react'

import { site } from '../../lib/site'

const demoTransformations = [
  {
    id: 'eye-care',
    label: 'Eye care',
    title: 'Eye care clinic',
    before: {
      src: '/before 2.png',
      alt: 'Before demo website for Drishti Eye Care',
    },
    after: {
      src: '/after 2.png',
      alt: 'After demo website redesign for Drishti Eye Care',
    },
  },
  {
    id: 'dental',
    label: 'Dental',
    title: 'Dental clinic',
    before: {
      src: '/Before 1.png',
      alt: 'Before demo website for Aarogya Dental Care',
    },
    after: {
      src: '/After 1.png',
      alt: 'After demo website redesign for Aarogya Dental Care',
    },
  },
]

function fadeUpProps(reduceMotion = false, delay = 0) {
  return {
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' as const },
  }
}

export function WhatReadyflowBuilds() {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const [activeDemoId, setActiveDemoId] = useState(demoTransformations[0].id)
  const activeDemo =
    demoTransformations.find((demo) => demo.id === activeDemoId) ??
    demoTransformations[0]

  return (
    <section className="relative overflow-hidden border-t border-border bg-background py-14 sm:py-16 lg:py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-white" />
      <div className="absolute right-0 top-0 hidden h-full w-[31%] bg-[linear-gradient(145deg,rgb(6_40_31_/_8%),transparent_64%)] lg:block" />

      <div className="relative mx-auto grid w-full max-w-[1536px] gap-7 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(500px,1fr)] lg:items-center lg:gap-12 lg:px-10 xl:px-12">
        <div>
          <motion.p
            {...fadeUpProps(shouldReduceMotion)}
            className="text-sm font-semibold uppercase text-accent"
          >
            MedSite's build approach
          </motion.p>
          <motion.h2
            {...fadeUpProps(shouldReduceMotion, 0.08)}
            className="mt-4 max-w-2xl text-[clamp(2rem,9vw,2.45rem)] font-bold leading-[1] text-forest sm:text-[clamp(2.15rem,3.6vw,3.65rem)]"
          >
            What MedSite builds for clinics
          </motion.h2>
          <motion.p
            {...fadeUpProps(shouldReduceMotion, 0.16)}
            className="mt-4 max-w-xl text-base leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8"
          >
            MedSite structures clinic websites around service clarity, trust,
            mobile experience, and clear appointment actions.
          </motion.p>

          <motion.div
            {...fadeUpProps(shouldReduceMotion, 0.24)}
            className="mt-6 rounded-2xl border border-border bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:mt-7 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
                <Building2 className="size-5" strokeWidth={2.2} />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-forest sm:text-xl">
                  Founder-led, not template-dumped
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted sm:text-base sm:leading-7">
                  You work directly with the person planning and building the
                  site. The goal is clarity, trust, and appointment enquiries -
                  not just a prettier homepage.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                to={site.planQuotePath}
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-primary px-5 text-sm font-semibold text-forest shadow-[0_14px_34px_rgb(168_231_127_/_24%)] transition-transform hover:-translate-y-0.5"
              >
                Get Clinic Website Plan & Quote
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/clinic-website-design"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[#cbd9c2] bg-white px-5 text-sm font-semibold text-[#06281f] transition-transform hover:-translate-y-0.5 hover:bg-[#f4faf0]"
              >
                Explore clinic website design
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/what-should-a-clinic-website-include"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[#cbd9c2] bg-white px-5 text-sm font-semibold text-[#06281f] transition-transform hover:-translate-y-0.5 hover:bg-[#f4faf0]"
              >
                Use clinic website checklist
                <ArrowRight className="size-4" />
              </Link>
              <p className="max-w-sm text-sm leading-6 text-muted">
                Get a clear package direction before spending on design,
                redesign, ads, or SEO.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          {...fadeUpProps(shouldReduceMotion, 0.18)}
          className="rounded-[24px] border border-[#dbe5d4] bg-white p-2.5 shadow-[0_32px_90px_rgb(6_40_31_/_12%)] sm:rounded-[28px] sm:p-4"
        >
          <div className="rounded-[20px] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-3 text-white sm:rounded-[24px] sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase text-primary">
                  Demo transformation
                </p>
                <h3 className="mt-2 text-xl font-semibold leading-tight sm:text-3xl">
                  Website transformations
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
                  See how the same clinic offer can feel clearer, more
                  trustworthy, and easier to act on after restructuring the
                  page.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-3 py-2 text-xs font-semibold text-white/82">
                <Check className="size-4 text-primary" strokeWidth={2.6} />
                Before/after concept
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 rounded-full border border-white/12 bg-white/[0.07] p-1">
              {demoTransformations.map((demo) => {
                const isActive = demo.id === activeDemo.id

                return (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => setActiveDemoId(demo.id)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-primary text-forest shadow-sm'
                        : 'text-white/72 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {demo.label}
                  </button>
                )
              })}
            </div>

            <motion.div
              key={activeDemo.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="mt-4 rounded-[18px] border border-white/12 bg-white p-2.5 text-forest shadow-[0_22px_58px_rgb(0_0_0_/_18%)] sm:rounded-[22px] sm:p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                <div>
                  <p className="text-xs font-semibold uppercase text-accent">
                    Our Redesigns
                  </p>
                  <h4 className="mt-1 text-xl font-semibold text-forest">
                    {activeDemo.title}
                  </h4>
                </div>
                <span className="rounded-full bg-[#f2f8ee] px-3 py-1.5 text-xs font-semibold text-muted">
                  Redesign direction
                </span>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-[16px] border border-[#e4ded7] bg-[#fbf7f3] p-2 sm:rounded-[20px] sm:p-2.5">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
                    <span className="rounded-full bg-[#f1e7de] px-3 py-1 text-xs font-semibold text-[#8a5a42]">
                      Before
                    </span>
                    <span className="text-xs font-medium text-muted">
                      Outdated layout · weak CTA · unclear trust
                    </span>
                  </div>
                  <div className="max-h-[240px] overflow-hidden border border-[#e8ded3] bg-white sm:max-h-[300px] md:max-h-none">
                    <img
                      src={activeDemo.before.src}
                      alt={activeDemo.before.alt}
                      className="aspect-[1.03/1] max-h-[240px] w-full object-contain sm:max-h-[300px] md:max-h-none"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>

                <div className="rounded-[16px] border border-[#d8e8ce] bg-[#f4faf0] p-2 sm:rounded-[20px] sm:p-2.5">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
                    <span className="rounded-full bg-[#e1f4d4] px-3 py-1 text-xs font-semibold text-forest">
                      After
                    </span>
                    <span className="text-xs font-medium text-muted">
                      Clear structure · trust blocks · appointment actions
                    </span>
                  </div>
                  <div className="max-h-[240px] overflow-hidden border border-[#d8e8ce] bg-white sm:max-h-[300px] md:max-h-none">
                    <img
                      src={activeDemo.after.src}
                      alt={activeDemo.after.alt}
                      className="aspect-[1.03/1] max-h-[240px] w-full object-contain sm:max-h-[300px] md:max-h-none"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>

              <p className="mt-3 rounded-2xl border border-[#dbe5d4] bg-[#f7faf3] px-4 py-3 text-xs leading-5 text-muted">
                We help redesign your existing site structure and content to better highlight your work and authority.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
