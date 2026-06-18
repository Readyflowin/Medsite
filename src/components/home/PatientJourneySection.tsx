import { motion, useReducedMotion } from 'motion/react'
import {
  BadgeCheck,
  Check,
  FileText,
  Search,
  ShieldCheck,
} from 'lucide-react'

import { WhatsAppIcon } from '../ui/WhatsAppIcon'

const journeySteps = [
  {
    icon: Search,
    label: 'Search',
    title: 'Patient searches',
    description:
      'They look for a treatment, doctor, symptom, or clinic near them.',
  },
  {
    icon: FileText,
    label: 'Service page',
    title: 'Service becomes clear',
    description:
      'They understand what you offer, who it helps, and what to expect.',
  },
  {
    icon: ShieldCheck,
    label: 'Trust',
    title: 'Clinic trust builds',
    description:
      'Doctor profile, experience, reviews, FAQs, and reassurance reduce doubt.',
  },
  {
    icon: WhatsAppIcon,
    label: 'Action',
    title: 'Next step is obvious',
    description:
      'WhatsApp, call, or appointment CTA appears where the decision happens.',
  },
  {
    icon: WhatsAppIcon,
    label: 'Enquiry',
    title: 'Enquiry starts',
    description:
      'The visitor becomes a real lead instead of silently leaving.',
  },
]

const decisionChecklist = [
  'Service clarity before CTA',
  'Trust before booking request',
  'Mobile-first action placement',
  'FAQ before doubt becomes drop-off',
]

function fadeUpProps(reduceMotion = false, delay = 0) {
  return {
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' as const },
  }
}

export function PatientJourneySection() {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <section className="relative overflow-hidden border-t border-border bg-[#f5f8f1] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-[0.46] [background-image:linear-gradient(115deg,transparent_0%,rgb(255_255_255_/_0.42)_18%,transparent_36%),linear-gradient(72deg,transparent_0%,rgb(6_40_31_/_0.035)_28%,transparent_48%),linear-gradient(164deg,transparent_0%,rgb(255_255_255_/_0.34)_34%,transparent_62%),radial-gradient(circle_at_18%_20%,rgb(255_255_255_/_0.48),transparent_22%),radial-gradient(circle_at_80%_64%,rgb(6_40_31_/_0.035),transparent_26%)] [background-size:520px_420px,460px_360px,620px_500px,700px_520px,760px_560px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.28] [background-image:repeating-linear-gradient(97deg,rgb(6_40_31_/_0.035)_0px,rgb(6_40_31_/_0.035)_1px,transparent_1px,transparent_26px),repeating-linear-gradient(8deg,rgb(255_255_255_/_0.5)_0px,rgb(255_255_255_/_0.5)_1px,transparent_1px,transparent_34px)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-white" />
      <div className="absolute left-0 top-0 hidden h-full w-[24%] bg-[linear-gradient(145deg,rgb(168_231_127_/_12%),transparent_62%)] lg:block" />

      <div className="relative mx-auto w-full max-w-[1536px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(380px,0.55fr)] lg:items-end">
          <div>
            <motion.p
              {...fadeUpProps(shouldReduceMotion)}
              className="text-sm font-semibold uppercase text-accent"
            >
              Patient journey framework
            </motion.p>
            <motion.h2
              {...fadeUpProps(shouldReduceMotion, 0.08)}
              className="mt-4 max-w-4xl text-[clamp(2.35rem,4.6vw,4.6rem)] font-bold leading-[1] text-forest"
            >
              A clinic website should guide patients from confusion to
              appointment.
            </motion.h2>
          </div>

          <motion.p
            {...fadeUpProps(shouldReduceMotion, 0.16)}
            className="max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8 lg:pb-2"
          >
            Patients rarely enquire after seeing one nice homepage. They move
            through a decision journey: understanding the service, trusting the
            clinic, checking reassurance, and finding the next step.
          </motion.p>
        </div>

        <div className="relative mt-10 lg:mt-12">
          <motion.div
            {...fadeUpProps(shouldReduceMotion, 0.18)}
            className="absolute left-6 top-5 h-[calc(100%-40px)] w-px bg-border lg:left-[7%] lg:right-[7%] lg:top-[34px] lg:h-px lg:w-auto"
          />

          <div className="relative grid gap-5 lg:grid-cols-5 xl:gap-6">
            {journeySteps.map((step, index) => {
              const Icon = step.icon

              return (
                <motion.article
                  {...fadeUpProps(shouldReduceMotion, 0.24 + index * 0.06)}
                  key={step.title}
                  className="relative grid gap-4 rounded-2xl border border-border bg-white p-4 shadow-[0_18px_52px_rgb(6_40_31_/_7%)] sm:grid-cols-[52px_1fr] sm:p-5 lg:block lg:min-h-[232px]"
                >
                  <div className="relative z-10">
                    <span className="grid size-12 place-items-center rounded-full border border-[#d8e8ce] bg-[#e9f7df] text-forest shadow-sm">
                      <Icon className="size-5" strokeWidth={2.4} />
                    </span>
                    <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-forest text-[11px] font-semibold text-white lg:right-auto lg:left-8">
                      {index + 1}
                    </span>
                  </div>

                  <div className="lg:mt-5">
                    <p className="text-xs font-semibold uppercase text-accent">
                      {step.label}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold leading-tight text-forest">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      {step.description}
                    </p>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>

        <motion.div
          {...fadeUpProps(shouldReduceMotion, 0.36)}
          className="mt-8 grid gap-5 rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_24px_80px_rgb(6_40_31_/_9%)] sm:p-6 lg:grid-cols-[minmax(0,0.86fr)_minmax(360px,0.64fr)] lg:items-center"
        >
          <div className="flex gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
              <BadgeCheck className="size-5" strokeWidth={2.3} />
            </span>
            <div>
              <h3 className="text-xl font-semibold leading-tight text-forest sm:text-2xl">
                MedSite designs around the decision moment.
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
                The goal is not to place buttons everywhere. The goal is to
                place the right action after enough clarity and trust have been
                built.
              </p>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {decisionChecklist.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-2xl border border-border bg-[#f7faf3] p-3 text-sm font-semibold leading-tight text-forest"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-forest">
                  <Check className="size-4" strokeWidth={2.7} />
                </span>
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
