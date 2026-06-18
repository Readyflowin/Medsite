import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  ClipboardCheck,
  Eye,
  FileQuestion,
  FileText,
  MapPinned,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'

import { site } from '../../lib/site'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

const auditItems = [
  {
    icon: Eye,
    title: 'Website clarity',
    text: 'Whether the offer is clear in the first few seconds.',
  },
  {
    icon: FileText,
    title: 'Service page structure',
    text: 'How services, expectations, and FAQs are organized.',
  },
  {
    icon: ShieldCheck,
    title: 'Doctor and clinic trust',
    text: 'Where credibility and reassurance appear before action.',
  },
  {
    icon: WhatsAppIcon,
    title: 'Appointment CTA placement',
    text: 'Where WhatsApp, call, and booking actions show up.',
  },
  {
    icon: Smartphone,
    title: 'Mobile experience',
    text: 'How readable and action-friendly the site feels on phones.',
  },
  {
    icon: MapPinned,
    title: 'Search visibility foundation',
    text: 'Whether pages, FAQs, local signals, and schema-ready content are planned.',
  },
]

const previewRows = [
  { label: 'Homepage message', status: 'Needs clarity' },
  { label: 'Primary booking path', status: 'Hidden CTA' },
  { label: 'Doctor profile block', status: 'Trust gap' },
  { label: 'Phone browsing flow', status: 'Mobile friction' },
  { label: 'Service pages + FAQs', status: 'SEO opportunity' },
]

function fadeUpProps(reduceMotion = false, delay = 0) {
  return {
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' as const },
  }
}

function previewMotionProps(reduceMotion = false, delay = 0) {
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

export function ClinicWebsiteAuditSection() {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <section className="relative overflow-hidden border-t border-border bg-background py-14 sm:py-20 lg:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-white" />
      <div className="absolute right-0 top-0 hidden h-full w-[35%] bg-[radial-gradient(circle_at_80%_18%,rgb(168_231_127_/_14%),transparent_30%),linear-gradient(145deg,rgb(6_40_31_/_8%),transparent_62%)] lg:block" />

      <div className="relative mx-auto grid w-full max-w-[1536px] gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(430px,0.74fr)] lg:items-center lg:gap-10 lg:px-10 xl:px-12">
        <div>
          <motion.p
            {...fadeUpProps(shouldReduceMotion)}
            className="text-sm font-semibold uppercase text-accent"
          >
            Existing website audit
          </motion.p>
          <motion.h2
            {...fadeUpProps(shouldReduceMotion, 0.08)}
            className="mt-4 max-w-4xl text-[clamp(2rem,9vw,2.45rem)] font-bold leading-[1] text-forest sm:text-[clamp(2.15rem,3.8vw,3.75rem)]"
          >
            Already have a clinic website? Check what needs fixing before
            rebuilding.
          </motion.h2>
          <motion.p
            {...fadeUpProps(shouldReduceMotion, 0.16)}
            className="mt-4 max-w-2xl text-base leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8"
          >
            MedSite reviews your website clarity, mobile experience,
            appointment actions, trust sections, and search foundation so you
            know what to fix first.
          </motion.p>

          <motion.div
            {...fadeUpProps(shouldReduceMotion, 0.22)}
            className="mt-6 flex flex-col items-stretch gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <Link
              to={site.auditOptionPath}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-primary px-5 text-sm font-semibold text-forest shadow-[0_14px_34px_rgb(168_231_127_/_26%)] transition-transform hover:-translate-y-0.5"
            >
              Request Existing Website Audit
              <ArrowUpRight className="size-4" />
            </Link>
            <p className="text-sm font-medium text-muted">
              For clinics that already have a website and want a practical
              review before rebuilding.
            </p>
          </motion.div>

          <div className="mt-7 grid gap-3 sm:mt-9 sm:grid-cols-2">
            {auditItems.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.article
                  {...fadeUpProps(shouldReduceMotion, 0.28 + index * 0.045)}
                  key={item.title}
                  className="rounded-2xl border border-border bg-white p-3.5 shadow-[0_16px_44px_rgb(6_40_31_/_6%)] sm:p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
                      <Icon className="size-5" strokeWidth={2.25} />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold leading-tight text-forest">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>

        <motion.div
          {...previewMotionProps(shouldReduceMotion, 0.2)}
          className="rounded-[24px] border border-[#dbe5d4] bg-white p-3 shadow-[0_32px_90px_rgb(6_40_31_/_14%)] sm:rounded-[28px] sm:p-5"
        >
          <div className="rounded-[20px] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-4 text-white sm:rounded-[23px] sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase text-primary">
                  Audit report preview
                </p>
                <h3 className="mt-2 text-xl font-semibold leading-tight sm:text-2xl">
                  Clinic website audit preview
                </h3>
              </div>
              <span className="grid size-12 place-items-center rounded-full bg-white/10 text-primary">
                <ClipboardCheck className="size-5" strokeWidth={2.3} />
              </span>
            </div>

            <div className="mt-5 overflow-hidden rounded-[20px] border border-white/12 bg-white text-forest">
              <div className="flex h-9 items-center gap-2 border-b border-border bg-[#f6f7f4] px-4">
                <span className="size-2.5 rounded-full bg-[#ff7b45]" />
                <span className="size-2.5 rounded-full bg-[#f2bc4a]" />
                <span className="size-2.5 rounded-full bg-[#4db985]" />
                <span className="ml-auto text-xs font-semibold text-muted">
                  Review notes
                </span>
              </div>

              <div className="p-3 sm:p-4">
                <div className="grid gap-3">
                  {previewRows.map((row, index) => (
                    <motion.div
                      {...fadeUpProps(shouldReduceMotion, 0.32 + index * 0.045)}
                      key={row.label}
                      className="grid gap-2 rounded-2xl border border-border bg-[#f7faf3] p-3 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-forest shadow-sm">
                          <Check className="size-4" strokeWidth={2.6} />
                        </span>
                        <p className="text-sm font-semibold text-forest">
                          {row.label}
                        </p>
                      </div>
                      <span className="w-fit rounded-full border border-[#dbe5d4] bg-white px-3 py-1.5 text-xs font-semibold text-accent">
                        {row.status}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-[18px] border border-white/12 bg-[#a8e77f] p-4 text-forest sm:rounded-[20px] sm:p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase">
                <FileQuestion className="size-4" strokeWidth={2.4} />
                Your audit outcome
              </div>
              <p className="mt-3 text-lg font-semibold leading-6 sm:text-xl sm:leading-7">
                A clear list of what to fix first, what can wait, and what will
                help enquiries fastest.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
