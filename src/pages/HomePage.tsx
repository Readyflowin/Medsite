import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  Check,
  ChevronRight,
  FileText,
  Menu,
  Phone,
  Search,
  Stethoscope,
  TrendingUp,
} from 'lucide-react'

import { ClinicWebsiteProblems } from '../components/home/ClinicWebsiteProblems'
import { ClinicWebsiteAuditSection } from '../components/home/ClinicWebsiteAuditSection'
import { FinalCtaSection } from '../components/home/FinalCtaSection'
import { FounderTrustSection } from '../components/home/FounderTrustSection'
import { ClinicSeoVisibilitySection } from '../components/home/ClinicSeoVisibilitySection'
import { HomeFaqSection } from '../components/home/HomeFaqSection'
import { PastProjectsSection } from '../components/home/PastProjectsSection'
import { PricingPreviewSection } from '../components/home/PricingPreviewSection'
import { WhatReadyflowBuilds } from '../components/home/WhatReadyflowBuilds'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { cn } from '../lib/cn'
import { site } from '../lib/site'

const features = [
  {
    icon: FileText,
    title: 'Clear service pages',
    description: 'Services explained the right way',
  },
  {
    icon: Phone,
    title: 'Mobile-first experience',
    description: 'Fast, responsive, and easy to use',
  },
  {
    icon: WhatsAppIcon,
    title: 'Appointment-focused CTAs',
    description: 'WhatsApp, call & appointment ready',
  },
  {
    icon: Search,
    title: 'SEO-ready structure',
    description: 'Built for visibility and growth',
  },
]

const auditRows = [
  { issue: 'Appointment CTA hidden', severity: 'High', tone: 'high' },
  { issue: 'Services unclear', severity: 'High', tone: 'high' },
  { issue: 'Doctor trust section weak', severity: 'Medium', tone: 'medium' },
  { issue: 'Mobile experience needs work', severity: 'Medium', tone: 'medium' },
  { issue: 'Reviews not visible', severity: 'Low', tone: 'low' },
]

function setMetaDescription(content: string) {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')

  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.append(meta)
  }

  meta.content = content
}

const services = [
  'General Consultation',
  'Preventive Care',
  "Women's Health",
  'Child Care',
]

const fixPlan = [
  'Service pages that convert',
  'Doctor profile that builds trust',
  'WhatsApp / Call CTA visible',
  'FAQ + schema-ready content',
]

type VisualMotionProps = {
  className?: string
  delay?: number
  reduceMotion?: boolean
}

function visualMotionProps(reduceMotion = false, delay = 0) {
  return {
    initial: { opacity: 0, y: reduceMotion ? 0 : 18, scale: reduceMotion ? 1 : 0.97 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.55, delay, ease: 'easeOut' as const },
  }
}

function fadeUpProps(reduceMotion = false, delay = 0) {
  return {
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: 'easeOut' as const },
  }
}

function BrowserMockup({
  className,
  delay,
  reduceMotion,
}: VisualMotionProps) {
  return (
    <motion.div
      {...visualMotionProps(reduceMotion, delay)}
      className={cn(
        'rounded-[18px] border border-black/10 bg-white p-2.5 shadow-[0_24px_70px_rgb(0_0_0_/_16%)]',
        className,
      )}
    >
      <div className="overflow-hidden rounded-[14px] border border-black/5 bg-white shadow-[0_16px_38px_rgb(6_40_31_/_9%)]">
        <div className="flex h-8 items-center gap-2 border-b border-black/5 bg-neutral-100 px-4">
          <span className="size-2.5 rounded-full bg-[#ff7b45]" />
          <span className="size-2.5 rounded-full bg-[#f2bc4a]" />
          <span className="size-2.5 rounded-full bg-[#4db985]" />
        </div>

        <div className="px-6 py-3">
          <div className="flex items-center justify-between gap-4 border-b border-border/70 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0c3268]">
              <Stethoscope className="size-[18px] text-[#0d477c]" />
              Your Clinic
            </div>
            <div className="hidden items-center gap-4 text-[9px] font-medium text-black/70 sm:flex">
              <span>Home</span>
              <span>About</span>
              <span>Services</span>
              <span>Doctors</span>
              <span>Contact</span>
            </div>
            <span className="rounded-md bg-[#0b3b84] px-3.5 py-2 text-[10px] font-semibold text-white shadow-sm">
              Book Appointment
            </span>
          </div>

          <div className="grid items-center gap-6 pt-5 sm:grid-cols-[1fr_0.9fr]">
            <div>
              <h2 className="max-w-[240px] text-[1.2rem] font-bold leading-[1.04] text-black">
                Quality care.
                <br />
                Personalised for you.
              </h2>
              <p className="mt-2.5 max-w-[250px] text-[11px] leading-5 text-black/70">
                Expert care across consultation, treatment and follow-up. Book
                your appointment today.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <span className="inline-flex h-7 items-center gap-2 rounded-md bg-[#006a2e] px-3 text-[10px] font-semibold text-white">
                  <WhatsAppIcon className="size-4 text-white" />
                  WhatsApp Us
                </span>
                <span className="inline-flex h-7 items-center rounded-md border border-black/30 bg-white px-3 text-[10px] font-semibold text-black">
                  Book Appointment
                </span>
              </div>
            </div>

            <div className="relative min-h-[118px] overflow-hidden rounded-xl border border-black/10 bg-[linear-gradient(135deg,#eef5f0_0%,#ffffff_42%,#e7d8c4_100%)]">
              <div className="absolute bottom-0 left-5 h-16 w-[64px] rounded-t-full bg-[#dfe8e2]" />
              <div className="absolute bottom-0 right-0 h-full w-[42%] bg-[#ead8c8]" />
              <div className="absolute bottom-8 left-10 h-3 w-24 rounded-full bg-[#c6d2c8]" />
              <div className="absolute bottom-11 left-7 h-8 w-28 rounded-xl border border-[#c6d2c8] bg-white/80" />
              <div className="absolute right-8 top-7 h-14 w-12 rounded-full bg-white/55" />
              <div className="absolute left-2 top-0 h-px w-full bg-white" />
              <div className="absolute left-1/2 top-0 h-full w-px bg-white/80" />
              <div className="absolute bottom-5 left-[47%] h-12 w-3.5 rounded-full bg-[#78a978]" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function AuditCard({ className, delay, reduceMotion }: VisualMotionProps) {
  return (
    <motion.div
      {...visualMotionProps(reduceMotion, delay)}
      className={cn(
        'rounded-2xl border border-black/10 bg-white p-5 shadow-[0_22px_60px_rgb(0_0_0_/_14%)]',
        className,
      )}
    >
      <h2 className="text-base font-bold text-black">Website Plan Review</h2>
      <div className="mt-4 space-y-3">
        {auditRows.map((row) => {
          const isHigh = row.tone === 'high'
          const isMedium = row.tone === 'medium'

          return (
            <div
              key={row.issue}
              className="grid grid-cols-[22px_1fr_auto] items-center gap-3 text-xs"
            >
              {isHigh ? (
                <AlertCircle className="size-[18px] text-[#f25232]" />
              ) : (
                <AlertTriangle
                  className={cn(
                    'size-[18px]',
                    isMedium ? 'text-[#efa623]' : 'text-[#f6b32b]',
                  )}
                />
              )}
              <span className="font-medium text-black">{row.issue}</span>
              <span
                className={cn(
                  'rounded-full px-2.5 py-1 text-[11px] font-medium',
                  isHigh && 'bg-[#fff0ec] text-[#e64728]',
                  isMedium && 'bg-[#fff3d8] text-[#9b6711]',
                  row.tone === 'low' && 'bg-[#e9f6df] text-[#285f32]',
                )}
              >
                {row.severity}
              </span>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}

function PhonePreview({ className, delay, reduceMotion }: VisualMotionProps) {
  return (
    <motion.div
      {...visualMotionProps(reduceMotion, delay)}
      className={cn(
        'rounded-[25px] border-4 border-[#252a2a] bg-[#171b1b] p-1 shadow-[0_22px_60px_rgb(0_0_0_/_24%)]',
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[20px] bg-white">
        <div className="absolute left-1/2 top-1 z-20 h-3.5 w-14 -translate-x-1/2 rounded-b-full bg-[#151919]" />
        <div className="relative z-10 flex items-center justify-between px-4 pt-5 text-[#0c3268]">
          <span className="flex items-center gap-1.5 text-xs font-bold">
            <Stethoscope className="size-4" />
            Your Clinic
          </span>
          <Menu className="size-4 text-black" />
        </div>

        <div className="relative mt-4 overflow-hidden border-b border-border/70 px-4 pb-4">
          <div className="absolute bottom-0 right-0 h-full w-[45%] rounded-tl-[54px] bg-[linear-gradient(150deg,#f2f5f0,#d5e1d8_44%,#c9d2c8)]" />
          <div className="absolute bottom-3 right-8 h-16 w-11 rounded-full bg-[#5c8a72]" />
          <div className="relative max-w-[120px]">
            <h2 className="text-lg font-bold leading-[1.04] text-black">
              Expert care
              <br />
              you can trust
            </h2>
            <p className="mt-2 text-xs leading-4 text-black/70">
              Compassionate care. Better outcomes.
            </p>
            <span className="mt-3 inline-flex h-8 items-center rounded-md bg-[#007c39] px-3.5 text-[11px] font-semibold text-white">
              Book Appointment
            </span>
          </div>
        </div>

        <div className="px-4 py-3.5">
          <p className="text-xs font-bold text-black">Our Services</p>
          <div className="mt-3 space-y-2">
            {services.map((service) => (
              <div
                key={service}
                className="flex h-8 items-center justify-between rounded-md border border-border bg-white px-3 text-[10px] text-black/72"
              >
                <span className="flex items-center gap-2">
                  <Stethoscope className="size-3 text-[#2f7fae]" />
                  {service}
                </span>
                <ChevronRight className="size-3" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function JourneyCard({ className, delay, reduceMotion }: VisualMotionProps) {
  return (
    <motion.div
      {...visualMotionProps(reduceMotion, delay)}
      className={cn(
        'relative min-h-[186px] overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#bdef9e_0%,#9fe575_100%)] p-6 shadow-[0_22px_60px_rgb(0_0_0_/_18%)]',
        className,
      )}
    >
      <span className="grid size-14 place-items-center rounded-full bg-white/42">
        <TrendingUp className="size-7 text-forest" />
      </span>
      <ArrowUpRight className="absolute right-5 top-5 size-6 text-forest" />
      <p className="mt-6 max-w-[190px] text-2xl font-semibold leading-[1.12] text-forest">
        Patient journey
        <br />
        clarified
      </p>
      <div className="absolute bottom-6 right-6 flex -space-x-3">
        <span className="size-11 rounded-full border-2 border-[#bdef9e] bg-[linear-gradient(135deg,#2f7d86,#f5d6b6)]" />
        <span className="size-11 rounded-full border-2 border-[#bdef9e] bg-[linear-gradient(135deg,#152d3a,#f0c4a5)]" />
      </div>
    </motion.div>
  )
}

function FixPlanCard({ className, delay, reduceMotion }: VisualMotionProps) {
  return (
    <motion.div
      {...visualMotionProps(reduceMotion, delay)}
      className={cn(
        'rounded-2xl border border-black/10 bg-white p-4 shadow-[0_22px_60px_rgb(0_0_0_/_16%)]',
        className,
      )}
    >
      <h2 className="text-base font-bold text-black">MedSite Fix Plan</h2>
      <div className="mt-3 space-y-2">
        {fixPlan.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2.5 text-[11px] text-black/72"
          >
            <span className="grid size-[18px] shrink-0 place-items-center rounded-full bg-[#c9efad] text-forest">
              <Check className="size-3" strokeWidth={3} />
            </span>
            {item}
          </div>
        ))}
      </div>
    </motion.div>
  )
}

function HeroVisuals({ reduceMotion }: { reduceMotion?: boolean }) {
  return (
    <>
      <div className="mx-auto mt-7 grid max-w-xl gap-4 rounded-[24px] bg-forest-deep p-4 sm:grid-cols-2 lg:max-w-3xl xl:hidden">
        <AuditCard
          reduceMotion={reduceMotion}
          delay={0.24}
          className="p-4 sm:col-span-1"
        />
        <FixPlanCard
          reduceMotion={reduceMotion}
          delay={0.3}
          className="hidden sm:block"
        />
      </div>

    <div className="relative mx-auto mt-10 hidden max-w-3xl gap-5 rounded-[28px] bg-forest-deep p-5 sm:grid-cols-2 lg:p-7 xl:absolute xl:bottom-0 xl:left-[49%] xl:right-0 xl:top-0 xl:mx-0 xl:mt-0 xl:block xl:max-w-none xl:rounded-none xl:bg-transparent xl:p-0">
      <BrowserMockup
        reduceMotion={reduceMotion}
        delay={0.24}
        className="z-20 sm:col-span-2 xl:absolute xl:right-[13%] xl:top-[38px] xl:w-[36.5vw] xl:max-w-[570px]"
      />
      <AuditCard
        reduceMotion={reduceMotion}
        delay={0.34}
        className="z-30 xl:absolute xl:right-[42%] xl:top-[350px] xl:w-[342px]"
      />
      <PhonePreview
        reduceMotion={reduceMotion}
        delay={0.4}
        className="z-40 mx-auto w-[188px] xl:absolute xl:right-[13%] xl:top-[350px] xl:w-[210px]"
      />
      <JourneyCard
        reduceMotion={reduceMotion}
        delay={0.48}
        className="z-10 xl:absolute xl:right-[54%] xl:top-[548px] xl:h-[206px] xl:w-[342px]"
      />
      <FixPlanCard
        reduceMotion={reduceMotion}
        delay={0.54}
        className="z-30 xl:absolute xl:right-[13%] xl:top-[760px] xl:w-[290px]"
      />
    </div>
    </>
  )
}

export function HomePage() {
  const shouldReduceMotion = useReducedMotion()
  const reduceMotion = Boolean(shouldReduceMotion)

  useEffect(() => {
    document.title = 'MedSite | Clinic Website Design & Appointment-Focused Websites'
    setMetaDescription(
      'MedSite builds founder-led clinic websites in India with service clarity, patient trust, appointment-focused actions, pricing transparency, and practical website planning.',
    )
  }, [])

  return (
    <>
      <section className="relative isolate overflow-hidden bg-background lg:bg-[linear-gradient(90deg,#fbfbf7_0%,#fbfbf7_65.45%,#00271f_65.45%,#00271f_100%)]">
        <div className="absolute inset-y-0 right-0 hidden w-[34.55%] bg-[radial-gradient(circle_at_70%_28%,rgb(14_71_54_/_68%),transparent_32%),linear-gradient(155deg,#07352a_0%,#001e17_58%,#00160f_100%)] lg:block" />

        <div className="relative mx-auto w-full max-w-[1536px] px-5 pb-9 pt-8 sm:px-8 sm:pb-12 sm:pt-10 lg:px-10 xl:min-h-[820px] xl:px-12 xl:pt-14">
          <div className="max-w-[570px] xl:max-w-[660px]">
            <motion.h1
              {...fadeUpProps(reduceMotion, 0.08)}
              className="text-[clamp(2.55rem,11vw,3.25rem)] font-bold leading-[0.96] text-forest sm:text-[clamp(3rem,7vw,4rem)] xl:text-[clamp(3.25rem,5.8vw,5rem)]"
            >
              Clinic websites built to turn visitors into appointment
              enquiries.
            </motion.h1>

            <motion.div
              {...fadeUpProps(reduceMotion, 0.18)}
              className="mt-5 border-l-4 border-forest pl-4 sm:mt-7 sm:pl-5"
            >
              <p className="text-base font-semibold leading-7 text-black sm:text-xl">
                Get the right clinic website package, plan, and quote before
                you spend on design, follow-ups, automation, or SEO.
              </p>
              <p className="mt-3 hidden max-w-[540px] text-sm leading-6 text-muted sm:mt-4 sm:block sm:text-lg sm:leading-8">
                MedSite builds fast, mobile-first websites for clinics,
                doctors, and service businesses in India, with clear pages and enquiry actions.
              </p>
              <p className="mt-3 max-w-[540px] text-sm font-semibold leading-6 text-forest">
                For new clinic websites, redesigns, and appointment-focused
                website systems.
              </p>
              <p className="mt-3 max-w-[540px] text-sm font-semibold leading-6 text-forest">
                Clinic websites start at {site.pricing.starter}. Appointment
                flows, follow-ups, and SEO-ready pages are quoted based on
                scope.
              </p>
            </motion.div>

            <motion.div
              {...fadeUpProps(reduceMotion, 0.28)}
              className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-4"
            >
              <Link
                to={site.planQuotePath}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-forest shadow-[0_14px_34px_rgb(157_224_116_/_35%)] transition-transform hover:-translate-y-0.5 sm:min-h-[52px] sm:w-auto sm:px-6 sm:text-base"
              >
                <ArrowUpRight className="size-5" />
                Get Clinic Website Plan & Quote
              </Link>
              <Link
                to="/pricing"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-xl border border-forest bg-white px-5 text-sm font-semibold text-forest shadow-[0_12px_26px_rgb(6_40_31_/_5%)] transition-transform hover:-translate-y-0.5 sm:h-[52px] sm:min-h-[52px] sm:w-auto sm:min-w-[176px] sm:px-6 sm:text-base"
              >
                View Pricing
                <ArrowUpRight className="size-5" />
              </Link>
            </motion.div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:mt-11 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 xl:w-[610px] xl:gap-0">
              {features.map((feature, index) => {
                const Icon = feature.icon

                return (
                  <motion.div
                    {...fadeUpProps(reduceMotion, 0.36 + index * 0.07)}
                    key={feature.title}
                    className={cn(
                      'relative pr-2 sm:pr-5',
                      index > 0 && 'xl:border-l xl:border-black/10 xl:pl-8',
                    )}
                  >
                    <span className="grid size-10 place-items-center rounded-full bg-[#e5f5da] text-forest">
                      <Icon className="size-5" strokeWidth={2.3} />
                    </span>
                    <h2 className="mt-3 text-[14px] font-bold leading-tight text-black sm:mt-4 sm:text-[15px]">
                      {feature.title}
                    </h2>
                    <p className="mt-2 text-xs leading-5 text-muted sm:text-sm sm:leading-6">
                      {feature.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>

          <HeroVisuals reduceMotion={reduceMotion} />
        </div>
      </section>

      <ClinicWebsiteProblems />
      <WhatReadyflowBuilds />
      <ClinicWebsiteAuditSection />
      <PricingPreviewSection />
      <PastProjectsSection />
      <ClinicSeoVisibilitySection />
      <FounderTrustSection />
      <HomeFaqSection />
      <FinalCtaSection />
    </>
  )
}
