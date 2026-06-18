import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowUpRight,
  Bot,
  Building2,
  FileQuestion,
  FileText,
  Layers3,
  MapPinned,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
} from 'lucide-react'

import { site } from '../../lib/site'
import { tempImages } from '../../lib/tempImages'

const visibilityLayers = [
  {
    icon: FileText,
    title: 'Service pages',
    text: 'Dedicated pages for treatments, symptoms, and patient needs.',
  },
  {
    icon: UserRoundCheck,
    title: 'Doctor and clinic entity',
    text: 'Credentials, location, specialities, and trust signals made clear.',
  },
  {
    icon: FileQuestion,
    title: 'FAQs',
    text: 'Direct answers to common patient questions.',
  },
  {
    icon: MapPinned,
    title: 'Local signals',
    text: 'Google Business, location, contact, and service-area consistency.',
  },
  {
    icon: Layers3,
    title: 'Schema-ready structure',
    text: 'Content arranged so search engines can understand the page.',
  },
]

const audienceCards = [
  {
    icon: ShieldCheck,
    title: 'For patients',
    text: 'They understand services and next steps faster.',
  },
  {
    icon: SearchCheck,
    title: 'For Google',
    text: 'Pages are structured around real clinic services and local intent.',
  },
  {
    icon: Bot,
    title: 'For AI tools',
    text: 'Clear entities and FAQs make the clinic easier to summarize.',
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

function visualMotionProps(reduceMotion = false, delay = 0) {
  return {
    initial: {
      opacity: 0,
      y: reduceMotion ? 0 : 18,
      scale: reduceMotion ? 1 : 0.98,
    },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.6, delay, ease: 'easeOut' as const },
  }
}

export function ClinicSeoVisibilitySection() {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <section className="relative overflow-hidden border-t border-border bg-[#f5f8f1] py-14 sm:py-20 lg:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-white" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.34] [background-image:radial-gradient(circle_at_18%_18%,rgb(168_231_127_/_18%),transparent_24%),radial-gradient(circle_at_82%_64%,rgb(6_40_31_/_8%),transparent_28%),linear-gradient(115deg,transparent_0%,rgb(255_255_255_/_0.46)_28%,transparent_48%)]" />

      <div className="relative mx-auto grid w-full max-w-[1536px] gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(520px,1fr)_minmax(0,0.78fr)] lg:items-center lg:gap-10 lg:px-10 xl:px-12">
        <div className="order-1 lg:order-2">
          <motion.p
            {...fadeUpProps(shouldReduceMotion)}
            className="text-sm font-semibold uppercase text-accent"
          >
            Google visibility foundation
          </motion.p>
          <motion.h2
            {...fadeUpProps(shouldReduceMotion, 0.08)}
            className="mt-4 max-w-4xl text-[clamp(2rem,9vw,2.45rem)] font-bold leading-[1] text-forest sm:text-[clamp(2.15rem,3.8vw,3.75rem)]"
          >
            Your clinic website should be easy for patients and Google to
            understand.
          </motion.h2>
          <motion.p
            {...fadeUpProps(shouldReduceMotion, 0.16)}
            className="mt-4 max-w-2xl text-base leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8"
          >
            MedSite structures clinic websites with clear service pages,
            FAQs, local signals, and schema-ready content so your services are
            easier to understand, compare, and find.
          </motion.p>
          <motion.p
            {...fadeUpProps(shouldReduceMotion, 0.22)}
            className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:mt-4 sm:text-lg sm:leading-8"
          >
            Clear structure also helps AI tools summarize your clinic more
            accurately, but we do not promise rankings or AI recommendations.
          </motion.p>

          <motion.div
            {...fadeUpProps(shouldReduceMotion, 0.3)}
            className="mt-6 flex flex-col items-stretch gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <Link
              to={site.planQuotePath}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-primary px-5 text-sm font-semibold text-forest shadow-[0_14px_34px_rgb(168_231_127_/_26%)] transition-transform hover:-translate-y-0.5"
            >
              Get Clinic Website Plan & Quote
              <ArrowUpRight className="size-4" />
            </Link>
            <p className="max-w-sm text-sm leading-6 text-muted">
              Plan the right website structure before investing in content,
              local SEO, follow-ups, or automation.
            </p>
          </motion.div>
        </div>

        <motion.div
          {...visualMotionProps(shouldReduceMotion, 0.18)}
          className="order-2 rounded-[24px] border border-[#dbe5d4] bg-white p-3 shadow-[0_32px_90px_rgb(6_40_31_/_13%)] sm:rounded-[28px] sm:p-5 lg:order-1"
        >
          <div className="grid gap-4 lg:grid-cols-[0.7fr_1fr]">
            <div className="relative hidden min-h-[260px] overflow-hidden rounded-[22px] border border-border bg-forest-deep shadow-[0_20px_60px_rgb(6_40_31_/_16%)] md:block">
              <img
                src={tempImages.websiteAuditWorkspace.src}
                alt={tempImages.websiteAuditWorkspace.alt}
                loading="lazy"
                decoding="async"
                className="h-full min-h-[260px] w-full object-cover opacity-82"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_31_24_/_18%),rgb(0_31_24_/_72%))]" />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/14 bg-white/92 p-4 text-forest shadow-[0_20px_60px_rgb(0_0_0_/_18%)]">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase text-accent">
                  <Sparkles className="size-4" strokeWidth={2.3} />
                  Visibility map
                </div>
                <p className="mt-2 text-lg font-semibold leading-6">
                  Clear pages help patients and search systems understand the
                  clinic.
                </p>
              </div>
            </div>

            <div className="rounded-[20px] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-4 text-white sm:rounded-[22px]">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase text-primary">
                    Google understanding stack
                  </p>
                  <h3 className="mt-2 text-xl font-semibold leading-tight sm:text-2xl">
                    Clinic visibility foundation
                  </h3>
                </div>
                <span className="grid size-11 place-items-center rounded-full bg-white/10 text-primary">
                  <Building2 className="size-5" strokeWidth={2.3} />
                </span>
              </div>

              <div className="relative mt-5 grid gap-3">
                <div className="absolute bottom-6 left-8 top-6 w-px bg-white/12" />
                {visibilityLayers.map((layer, index) => {
                  const Icon = layer.icon

                  return (
                    <motion.article
                      {...fadeUpProps(shouldReduceMotion, 0.28 + index * 0.045)}
                      key={layer.title}
                      className="relative grid gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-3 sm:grid-cols-[40px_1fr]"
                    >
                      <span className="relative z-10 grid size-10 place-items-center rounded-full bg-primary text-forest">
                        <Icon className="size-5" strokeWidth={2.35} />
                      </span>
                      <div>
                        <h4 className="font-semibold leading-tight text-white">
                          {layer.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-5 text-white/72 sm:leading-6">
                          {layer.text}
                        </p>
                      </div>
                    </motion.article>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {audienceCards.map((card, index) => {
              const Icon = card.icon

              return (
                <motion.article
                  {...fadeUpProps(shouldReduceMotion, 0.38 + index * 0.05)}
                  key={card.title}
                  className="rounded-2xl border border-border bg-[#f7faf3] p-4"
                >
                  <span className="grid size-9 place-items-center rounded-full bg-white text-accent shadow-sm">
                    <Icon className="size-4" strokeWidth={2.35} />
                  </span>
                  <h4 className="mt-3 text-sm font-semibold text-forest">
                    {card.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {card.text}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
