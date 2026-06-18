import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  BadgeCheck,
  ClipboardList,
  MapPinned,
  SearchCheck,
  Smartphone,
} from 'lucide-react'

import { tempImages } from '../../lib/tempImages'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

const problems = [
  {
    icon: ClipboardList,
    heading: 'Services are unclear',
    description:
      'Patients leave when treatments, benefits, expectations, and next steps are hard to understand.',
  },
  {
    icon: BadgeCheck,
    heading: 'Trust appears too late',
    description:
      'Doctor experience, reviews, clinic credibility, and reassurance should appear before the booking decision.',
  },
  {
    icon: WhatsAppIcon,
    heading: 'Appointment actions are hidden',
    description:
      'WhatsApp, call, and booking actions need to appear where patients are ready to act.',
  },
  {
    icon: Smartphone,
    heading: 'Mobile flow feels difficult',
    description:
      'Most patients browse from phones, so crowded layouts and unclear buttons reduce enquiries.',
  },
  {
    icon: SearchCheck,
    heading: 'Search visibility is weak',
    description:
      'Without service pages, FAQs, and local SEO structure, clinics become harder to discover and compare.',
  },
]

const enquiryFlow = [
  'Search',
  'Service clarity',
  'Trust',
  'WhatsApp/Call',
  'Appointment',
]

function fadeUpProps(reduceMotion = false, delay = 0) {
  return {
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' as const },
  }
}

function imageMotionProps(reduceMotion = false, delay = 0) {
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

export function ClinicWebsiteProblems() {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <section className="relative overflow-hidden border-t border-border bg-[#f5f8f1] py-14 sm:py-20 lg:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-white" />
      <div className="mx-auto grid w-full max-w-[1536px] gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(420px,0.9fr)_minmax(0,0.95fr)] lg:items-center lg:gap-14 lg:px-10 xl:px-12">
        <div className="order-1 lg:order-2">
          <motion.p
            {...fadeUpProps(shouldReduceMotion)}
            className="text-sm font-semibold uppercase text-accent"
          >
            Website diagnosis
          </motion.p>
          <motion.h2
            {...fadeUpProps(shouldReduceMotion, 0.08)}
            className="mt-4 max-w-4xl text-[clamp(2rem,9vw,2.45rem)] font-bold leading-[1] text-forest sm:text-[clamp(2.15rem,3.9vw,3.8rem)]"
          >
            Why clinic websites lose patient enquiries
          </motion.h2>
          <motion.p
            {...fadeUpProps(shouldReduceMotion, 0.16)}
            className="mt-4 max-w-2xl text-base leading-7 text-muted sm:mt-6 sm:text-lg sm:leading-8"
          >
            Most clinic websites do not fail only because of design. They lose
            enquiries when patients cannot quickly understand the service, trust
            the clinic, or find the next step.
          </motion.p>

          <motion.div
            {...fadeUpProps(shouldReduceMotion, 0.2)}
            className="mt-6 rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_18px_54px_rgb(6_40_31_/_7%)] sm:mt-7 sm:rounded-[24px]"
          >
            <p className="text-xs font-semibold uppercase text-accent">
              Patient decision path
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {enquiryFlow.map((item, index) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="rounded-full bg-[#f4faf0] px-3 py-2 text-xs font-semibold text-forest">
                    {item}
                  </span>
                  {index < enquiryFlow.length - 1 ? (
                    <ArrowRight className="size-4 text-accent" />
                  ) : null}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="mt-6 grid gap-3 sm:mt-7">
            {problems.map((problem, index) => {
              const Icon = problem.icon

              return (
                <motion.article
                  {...fadeUpProps(shouldReduceMotion, 0.22 + index * 0.06)}
                  key={problem.heading}
                  className="grid gap-3 rounded-2xl border border-border bg-white/88 p-4 shadow-[0_18px_50px_rgb(6_40_31_/_6%)] sm:grid-cols-[48px_1fr] sm:gap-4 sm:p-5"
                >
                  <span className="grid size-12 place-items-center rounded-full bg-[#e5f5da] text-forest">
                    <Icon className="size-5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-tight text-forest">
                      {problem.heading}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {problem.description}
                    </p>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>

        <motion.div
          {...imageMotionProps(shouldReduceMotion, 0.18)}
          className="relative order-2 hidden min-h-[540px] overflow-hidden rounded-[28px] border border-[#dbe5d4] bg-forest-deep p-4 shadow-[0_32px_90px_rgb(6_40_31_/_18%)] lg:order-1 lg:block lg:min-h-[680px] lg:p-5"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgb(168_231_127_/_24%),transparent_34%),linear-gradient(145deg,#08382d_0%,#001f18_62%,#00160f_100%)]" />

          <div className="relative grid h-full grid-rows-[1fr_auto] gap-4">
            <div className="relative overflow-hidden rounded-[22px] border border-white/12 bg-white/8">
              <img
                src={tempImages.doctorConsultation.src}
                alt={tempImages.doctorConsultation.alt}
                loading="lazy"
                decoding="async"
                className="h-full min-h-[330px] w-full object-cover opacity-92"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(0_31_24_/_72%))]" />
            </div>

            <div className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
              <div className="overflow-hidden rounded-[20px] border border-white/12 bg-white/8">
                <img
                  src={tempImages.patientPhoneBooking.src}
                  alt={tempImages.patientPhoneBooking.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] h-full w-full object-cover opacity-95"
                />
              </div>
              <div className="overflow-hidden rounded-[20px] border border-white/12 bg-white/8">
                <img
                  src={tempImages.websiteAuditWorkspace.src}
                  alt={tempImages.websiteAuditWorkspace.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] h-full w-full object-cover opacity-90"
                />
              </div>
            </div>
          </div>

          <div className="absolute left-7 top-7 max-w-[240px] rounded-2xl border border-white/18 bg-white p-5 shadow-[0_24px_70px_rgb(0_0_0_/_18%)]">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-accent">
              <MapPinned className="size-4" />
              Common gap
            </div>
            <p className="mt-3 text-lg font-semibold leading-6 text-forest">
              Patients understand the page faster when the next step is clear.
            </p>
          </div>

          <div className="absolute bottom-7 right-7 max-w-[300px] rounded-2xl border border-white/18 bg-[#a8e77f] p-5 text-forest shadow-[0_24px_70px_rgb(0_0_0_/_20%)]">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase">
              <WhatsAppIcon className="size-4" />
              Fix direction
            </div>
            <p className="mt-3 text-xl font-semibold leading-7">
              Search - service clarity - trust - WhatsApp/call - appointment
            </p>
          </div>

          <div className="absolute bottom-[168px] left-7 hidden max-w-[230px] rounded-2xl border border-white/15 bg-white/92 p-4 shadow-[0_22px_60px_rgb(0_0_0_/_16%)] sm:block">
            <p className="text-xs font-semibold uppercase text-muted">
              Review lens
            </p>
            <ul className="mt-3 space-y-2 text-sm font-medium text-forest">
              <li className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary" />
                Service clarity
              </li>
              <li className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary" />
                Doctor trust
              </li>
              <li className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary" />
                Appointment path
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
