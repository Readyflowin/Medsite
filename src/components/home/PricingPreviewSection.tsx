import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight, ListChecks } from 'lucide-react'

import { ExpandablePricingPackages } from '../pricing/ExpandablePricingPackages'
import { site } from '../../lib/site'

const costFactors = [
  'Page count',
  'Content depth',
  'Follow-up needs',
  'Automation scope',
  'SEO foundation',
]

function fadeUpProps(reduceMotion = false, delay = 0) {
  return {
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' as const },
  }
}

export function PricingPreviewSection() {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <section className="relative overflow-hidden border-t border-border bg-[#f6f9f2] py-14 sm:py-16 lg:py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-white" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.36] [background-image:radial-gradient(circle_at_14%_18%,rgb(255_255_255_/_0.72),transparent_24%),linear-gradient(120deg,transparent_0%,rgb(6_40_31_/_0.035)_30%,transparent_54%),linear-gradient(72deg,transparent_0%,rgb(255_255_255_/_0.48)_42%,transparent_68%)] [background-size:760px_520px,620px_500px,560px_420px]" />
      <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[30%] bg-[linear-gradient(145deg,rgb(168_231_127_/_12%),transparent_62%)] lg:block" />

      <div className="relative mx-auto w-full max-w-[1536px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.48fr)] lg:items-end">
          <div>
            <motion.p
              {...fadeUpProps(shouldReduceMotion)}
              className="text-sm font-semibold uppercase text-accent"
            >
              Clinic website packages
            </motion.p>
            <motion.h2
              {...fadeUpProps(shouldReduceMotion, 0.08)}
              className="mt-4 max-w-4xl text-[clamp(2rem,9vw,2.45rem)] font-bold leading-[1] text-forest sm:text-[clamp(2.15rem,3.7vw,3.75rem)]"
            >
              Choose a clinic website package built around enquiries,
              follow-ups, and growth.
            </motion.h2>
            <motion.p
              {...fadeUpProps(shouldReduceMotion, 0.16)}
              className="mt-4 max-w-3xl text-base leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8"
            >
              MedSite packages are not just page-count pricing. Each package
              is shaped around what your clinic needs after a patient lands on
              the website: enquiry actions, follow-ups, reviews, and visibility
              foundation.
            </motion.p>
            <motion.p
              {...fadeUpProps(shouldReduceMotion, 0.2)}
              className="mt-4 max-w-2xl text-sm font-semibold leading-6 text-forest sm:text-base sm:leading-7"
            >
              Start simple, add automation when the clinic is ready.
            </motion.p>

            <motion.div
              {...fadeUpProps(shouldReduceMotion, 0.24)}
              className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row"
            >
              <Link
                to={site.planFormPath}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-6 sm:py-3.5"
              >
                Get Package Recommendation
                <ArrowRight className="size-4" strokeWidth={2.5} />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-forest/35 bg-white px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-6 sm:py-3.5"
              >
                View Full Pricing
                <ArrowUpRight className="size-4" strokeWidth={2.5} />
              </Link>
              <Link
                to="/clinic-website-cost-india"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-forest/20 bg-white/70 px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-6 sm:py-3.5"
              >
                Read Cost Guide
                <ArrowUpRight className="size-4" strokeWidth={2.5} />
              </Link>
              <Link
                to="/what-should-a-clinic-website-include"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-forest/20 bg-white/70 px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-6 sm:py-3.5"
              >
                Website Checklist
                <ArrowUpRight className="size-4" strokeWidth={2.5} />
              </Link>
            </motion.div>
          </div>

          <motion.aside
            {...fadeUpProps(shouldReduceMotion, 0.22)}
            className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)]"
          >
            <div className="flex items-start gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
                <ListChecks className="size-5" strokeWidth={2.4} />
              </span>
              <div>
                <h3 className="text-xl font-semibold leading-tight text-forest">
                  What shapes the final quote?
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Scope changes when a clinic needs more pages, follow-ups,
                  integrations, or automation.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {costFactors.map((factor) => (
                <span
                  key={factor}
                  className="rounded-full border border-border bg-[#fbfcf8] px-3 py-2 text-xs font-semibold text-forest"
                >
                  {factor}
                </span>
              ))}
            </div>
          </motion.aside>
        </div>

        <div className="mt-9">
          <ExpandablePricingPackages />
        </div>
      </div>
    </section>
  )
}
