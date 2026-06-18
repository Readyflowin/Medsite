import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowUpRight,
  ChevronDown,
  CircleHelp,
  MessageCircleQuestion,
} from 'lucide-react'

import { site } from '../../lib/site'
import { cn } from '../../lib/cn'

const faqItems = [
  {
    question: 'What should a clinic website include?',
    answer:
      'A clinic website should clearly explain services, doctor or clinic credibility, location, patient reassurance, FAQs, and the next step to enquire or book. For most clinics, WhatsApp, call, and appointment CTAs should be easy to find, especially on mobile.',
  },
  {
    question: 'Can a clinic website help increase appointment enquiries?',
    answer:
      'Yes, when the website makes services clear, builds trust quickly, and places WhatsApp or booking actions where patients are ready to take the next step. A better homepage alone is not enough.',
  },
  {
    question: 'How much does a clinic website cost?',
    answer: `MedSite clinic websites start at ${site.pricing.starter}. Appointment-focused and SEO-ready websites cost more depending on page count, content depth, booking flow, and local SEO requirements.`,
  },
  {
    question: 'What if I already have a clinic website?',
    answer:
      "If you already have a website, you can request the existing website audit option inside the Plan & Quote form. The audit reviews clarity, mobile experience, service pages, trust sections, appointment CTAs, and search visibility foundation.",
  },
  {
    question:
      'Do clinics need a website if they already have Google Business Profile?',
    answer:
      'Google Business Profile is important, but it is not a full replacement for a clinic website. A website gives you more control over service pages, doctor profiles, FAQs, patient trust, SEO structure, and enquiry actions.',
  },
  {
    question: 'Can WhatsApp, call, and booking links be added?',
    answer:
      'Yes. MedSite can structure the website so WhatsApp, call, and appointment actions appear in the right places. The goal is not to place buttons everywhere, but to make the next step clear when the patient is ready.',
  },
  {
    question: 'Do you build websites for individual doctors too?',
    answer:
      'Yes. The same approach can work for individual doctors, consultants, small clinics, and service businesses that need a clear online presence and better enquiry flow.',
  },
  {
    question: 'Do you guarantee Google rankings or appointment bookings?',
    answer:
      'No. MedSite does not guarantee rankings, traffic, or bookings. The focus is on building a stronger website foundation: clearer services, better trust, mobile-first structure, local SEO readiness, and more visible enquiry actions.',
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

export function HomeFaqSection() {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const [openQuestion, setOpenQuestion] = useState(faqItems[0].question)

  return (
    <section className="relative overflow-hidden border-t border-border bg-[#f6f9f2] py-14 sm:py-16 lg:py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-white" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.28] [background-image:repeating-linear-gradient(95deg,rgb(6_40_31_/_0.032)_0px,rgb(6_40_31_/_0.032)_1px,transparent_1px,transparent_32px),linear-gradient(128deg,transparent_0%,rgb(255_255_255_/_0.55)_38%,transparent_66%)]" />
      <div className="pointer-events-none absolute left-0 top-0 hidden h-full w-[26%] bg-[linear-gradient(145deg,rgb(168_231_127_/_11%),transparent_66%)] lg:block" />

      <div className="relative mx-auto grid w-full max-w-[1536px] gap-7 px-5 sm:px-8 lg:grid-cols-[minmax(360px,0.52fr)_minmax(0,0.9fr)] lg:items-start lg:gap-12 lg:px-10 xl:px-12">
        <div>
          <motion.p
            {...fadeUpProps(shouldReduceMotion)}
            className="text-sm font-semibold uppercase text-accent"
          >
            Common questions
          </motion.p>
          <motion.h2
            {...fadeUpProps(shouldReduceMotion, 0.08)}
            className="mt-4 max-w-3xl text-[clamp(2rem,9vw,2.45rem)] font-bold leading-[1] text-forest sm:text-[clamp(2.1rem,3.45vw,3.55rem)]"
          >
            Questions clinic owners usually ask before redesigning their
            website.
          </motion.h2>
          <motion.p
            {...fadeUpProps(shouldReduceMotion, 0.16)}
            className="mt-4 max-w-2xl text-base leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8"
          >
            Before you invest in a new clinic website, it helps to understand
            what actually affects enquiries, visibility, trust, and appointment
            flow.
          </motion.p>

          <motion.div
            {...fadeUpProps(shouldReduceMotion, 0.24)}
            className="mt-7 rounded-[24px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:mt-8 sm:rounded-[28px] sm:p-6"
          >
            <span className="grid size-12 place-items-center rounded-full bg-[#e5f5da] text-forest">
              <MessageCircleQuestion className="size-5" strokeWidth={2.4} />
            </span>
            <h3 className="mt-5 text-xl font-semibold leading-tight text-forest sm:text-2xl">
              Still unsure what your website needs?
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted sm:text-base sm:leading-7">
              Request a clinic website plan and quote to understand the right
              starting point before redesigning or building from scratch.
            </p>
            <Link
              to={site.planQuotePath}
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto sm:px-6 sm:py-3.5"
            >
              Get Clinic Website Plan & Quote
              <ArrowUpRight className="size-4" strokeWidth={2.5} />
            </Link>
          </motion.div>
        </div>

        <div className="grid gap-3">
          {faqItems.map((item, index) => {
            const isOpen = openQuestion === item.question
            const answerId = `home-faq-answer-${index}`

            return (
              <motion.article
                {...fadeUpProps(shouldReduceMotion, 0.18 + index * 0.04)}
                key={item.question}
                className="rounded-[24px] border border-[#dbe5d4] bg-white shadow-[0_16px_54px_rgb(6_40_31_/_6%)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() =>
                    setOpenQuestion(isOpen ? '' : item.question)
                  }
                  className="flex w-full items-start gap-3 p-4 text-left sm:gap-4 sm:p-6"
                >
                  <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-[#e9f7df] text-forest">
                    <CircleHelp className="size-5" strokeWidth={2.4} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-semibold leading-tight text-forest sm:text-lg">
                      {item.question}
                    </span>
                  </span>
                  <ChevronDown
                    className={cn(
                      'mt-1 size-5 shrink-0 text-forest transition-transform duration-300',
                      isOpen && 'rotate-180',
                    )}
                    strokeWidth={2.4}
                  />
                </button>

                <div
                  id={answerId}
                  className={cn(
                    'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 pl-[4.25rem] text-sm leading-6 text-muted sm:px-6 sm:pb-6 sm:pl-[5.5rem] sm:text-base sm:leading-7">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
