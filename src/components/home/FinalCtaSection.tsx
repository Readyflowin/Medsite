import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardCheck,
  FileSearch,
  Route,
} from 'lucide-react'

import { site } from '../../lib/site'

const supportPoints = [
  {
    icon: FileSearch,
    title: 'Know what to fix first',
    text: 'Understand the biggest clarity, trust, mobile, and CTA gaps.',
  },
  {
    icon: ClipboardCheck,
    title: 'Avoid unnecessary redesign',
    text: 'See what actually needs improvement before rebuilding everything.',
  },
  {
    icon: Route,
    title: 'Plan for enquiries',
    text: 'Get direction around service pages, trust signals, and appointment actions.',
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

export function FinalCtaSection() {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <section className="relative overflow-hidden border-t border-[#173f33] bg-[#f6f9f2] px-5 py-6 sm:px-8 sm:py-10 lg:px-10 xl:px-12">
      <motion.div
        {...fadeUpProps(shouldReduceMotion)}
        className="relative mx-auto w-full max-w-[1536px] overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#06281f_0%,#073329_52%,#031b16_100%)] px-5 py-6 text-white shadow-[0_22px_70px_rgb(6_40_31_/_16%)] sm:rounded-[28px] sm:px-6 sm:py-8 lg:px-8 lg:py-9"
      >
        <div className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:linear-gradient(115deg,transparent_0%,rgb(255_255_255_/_0.34)_28%,transparent_48%),repeating-linear-gradient(94deg,rgb(255_255_255_/_0.16)_0px,rgb(255_255_255_/_0.16)_1px,transparent_1px,transparent_34px)]" />

        <div className="relative grid gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(340px,0.5fr)] lg:items-center lg:gap-7">
          <div>
            <motion.p
              {...fadeUpProps(shouldReduceMotion, 0.04)}
              className="text-sm font-semibold uppercase text-primary"
            >
              Ready to plan your clinic website?
            </motion.p>
            <motion.h2
              {...fadeUpProps(shouldReduceMotion, 0.1)}
              className="mt-3 max-w-4xl text-[clamp(2rem,8vw,2.5rem)] font-bold leading-tight text-white sm:text-[clamp(2.2rem,4vw,3.5rem)]"
            >
              Get the right clinic website plan before you start building.
            </motion.h2>
            <motion.p
              {...fadeUpProps(shouldReduceMotion, 0.16)}
              className="mt-3 max-w-3xl text-sm leading-6 text-white/76 sm:text-base sm:leading-7"
            >
              Share your clinic requirement and get a clear direction before
              spending on design, follow-ups, automation, or SEO.
            </motion.p>

            <motion.div
              {...fadeUpProps(shouldReduceMotion, 0.22)}
              className="mt-5 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                to={site.planQuotePath}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6 sm:py-3.5"
              >
                Get Clinic Website Plan & Quote
                <ArrowUpRight className="size-4" strokeWidth={2.5} />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/28 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03] hover:bg-white/12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6 sm:py-3.5"
              >
                View Pricing
                <ArrowRight className="size-4" strokeWidth={2.5} />
              </Link>
            </motion.div>

            <motion.p
              {...fadeUpProps(shouldReduceMotion, 0.28)}
              className="mt-4 text-sm font-medium text-white/68"
            >
              30-minute call · Clear next steps · No pressure
            </motion.p>
          </div>

          <div className="grid gap-3">
            {supportPoints.map((point, index) => {
              const Icon = point.icon

              return (
                <motion.article
                  {...fadeUpProps(shouldReduceMotion, 0.2 + index * 0.07)}
                  key={point.title}
                  className="rounded-[20px] border border-white/14 bg-white/[0.07] p-4 shadow-[0_18px_60px_rgb(0_0_0_/_12%)] backdrop-blur sm:rounded-[24px] sm:p-5"
                >
                  <div className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-forest sm:size-11">
                      <Icon className="size-5" strokeWidth={2.4} />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold leading-tight text-white">
                        {point.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-white/68">
                        {point.text}
                      </p>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
