import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Layers3,
  SearchCheck,
  UserRoundCheck,
} from 'lucide-react'

import { site } from '../../lib/site'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

const founderProfile = {
  name: `${site.founderName}, founder of ${site.siteName}`,
  role: 'Founder-led web design studio',
  image: '/aditya.jpeg',
}

const focusChips = [
  'Clinic websites',
  'Appointment flow',
  'Local SEO structure',
  'Mobile-first UX',
]

const trustPoints = [
  {
    icon: WhatsAppIcon,
    title: 'Direct communication',
    text: 'You speak with the person planning and building the website, not a chain of middle layers.',
  },
  {
    icon: SearchCheck,
    title: 'Practical first step',
    text: 'The first step is understanding the clinic requirement before recommending what to build.',
  },
  {
    icon: BadgeCheck,
    title: 'Built for enquiry flow',
    text: 'The website is planned around services, trust, mobile browsing, and appointment actions.',
  },
  {
    icon: Layers3,
    title: 'No template dumping',
    text: "Layouts are structured around your clinic's offer and patients, not copied blindly.",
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

export function FounderTrustSection() {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <section className="relative overflow-hidden border-t border-border bg-background py-14 sm:py-16 lg:py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-white" />
      <div className="pointer-events-none absolute left-0 top-0 hidden h-full w-[30%] bg-[linear-gradient(145deg,rgb(6_40_31_/_8%),transparent_64%)] lg:block" />
      <div className="pointer-events-none absolute right-8 top-10 hidden h-72 w-72 rounded-full bg-[#e5f5da]/60 blur-3xl lg:block" />

      <div className="relative mx-auto grid w-full max-w-[1536px] gap-7 px-5 sm:px-8 lg:grid-cols-[minmax(380px,0.52fr)_minmax(0,0.88fr)] lg:items-center lg:gap-12 lg:px-10 xl:px-12">
        <motion.aside
          {...fadeUpProps(shouldReduceMotion)}
          className="order-2 rounded-[26px] border border-[#dbe5d4] bg-white p-3 shadow-[0_28px_90px_rgb(6_40_31_/_10%)] sm:rounded-[32px] sm:p-4 lg:order-1"
        >
          <div className="rounded-[22px] border border-border bg-[#f7faf3] p-4 sm:rounded-[26px] sm:p-6">
            <div className="flex items-center gap-4">
              {founderProfile.image ? (
                <img
                  src={founderProfile.image}
                  alt={founderProfile.name}
                  className="size-20 rounded-3xl object-cover"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="grid size-16 place-items-center rounded-2xl border border-[#d8e8ce] bg-white shadow-sm sm:size-20 sm:rounded-3xl">
                  <img
                    src="/favicon.png"
                    alt="MedSite logo"
                    className="size-11 object-contain sm:size-14"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}

              <div>
                <p className="text-lg font-semibold leading-tight text-forest">
                  {founderProfile.name}
                </p>
                <p className="mt-1 text-sm font-medium text-muted">
                  {founderProfile.role}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-[20px] border border-[#dbe5d4] bg-white p-4 sm:mt-6 sm:rounded-[22px] sm:p-5">
              <span className="grid size-10 place-items-center rounded-full bg-[#e5f5da] text-forest">
                <UserRoundCheck className="size-5" strokeWidth={2.4} />
              </span>
              <h3 className="mt-4 text-xl font-semibold leading-tight text-forest sm:text-2xl">
                {founderProfile.name}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted sm:text-base sm:leading-7">
                I plan and build websites around clarity, trust, mobile
                experience, and enquiry flow. The goal is a practical site
                structure, not a generic template.
              </p>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase text-accent">
                Currently focused on
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {focusChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#dce8d4] bg-white px-3 py-1.5 text-xs font-semibold text-forest"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.aside>

        <div className="order-1 lg:order-2">
          <motion.p
            {...fadeUpProps(shouldReduceMotion, 0.04)}
            className="text-sm font-semibold uppercase text-accent"
          >
            Founder-led studio
          </motion.p>
          <motion.h2
            {...fadeUpProps(shouldReduceMotion, 0.1)}
            className="mt-4 max-w-4xl text-[clamp(2rem,9vw,2.45rem)] font-bold leading-[1] text-forest sm:text-[clamp(2.15rem,3.65vw,3.75rem)]"
          >
            You work directly with the person planning your clinic website.
          </motion.h2>
          <motion.p
            {...fadeUpProps(shouldReduceMotion, 0.16)}
            className="mt-4 max-w-3xl text-base leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8"
          >
            MedSite keeps the process direct and practical: understand the
            clinic, plan the pages, and build a website that is easier for
            patients to use.
          </motion.p>

          <div className="mt-7 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
            {trustPoints.map((point, index) => {
              const Icon = point.icon

              return (
                <motion.article
                  {...fadeUpProps(shouldReduceMotion, 0.22 + index * 0.06)}
                  key={point.title}
                  className="rounded-[20px] border border-[#dbe5d4] bg-white p-4 shadow-[0_18px_58px_rgb(6_40_31_/_7%)] sm:rounded-[24px] sm:p-5"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-[#e9f7df] text-forest">
                    <Icon className="size-5" strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold leading-tight text-forest">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {point.text}
                  </p>
                </motion.article>
              )
            })}
          </div>

          <motion.div
            {...fadeUpProps(shouldReduceMotion, 0.42)}
            className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row"
          >
            <Link
              to={site.planQuotePath}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-6 sm:py-3.5"
            >
              Get Clinic Website Plan & Quote
              <ArrowUpRight className="size-4" strokeWidth={2.5} />
            </Link>
            <Link
              to="/founder"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-forest/35 bg-white px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-6 sm:py-3.5"
            >
              Read About MedSite
              <ArrowRight className="size-4" strokeWidth={2.5} />
            </Link>
          </motion.div>

          <motion.p
            {...fadeUpProps(shouldReduceMotion, 0.48)}
            className="mt-4 text-sm font-medium text-muted"
          >
            Direct communication · Honest scope · Practical website structure
          </motion.p>
        </div>
      </div>
    </section>
  )
}
