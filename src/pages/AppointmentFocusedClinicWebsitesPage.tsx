import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  CalendarCheck,
  Check,
  ClipboardList,
  Clock,
  FileText,
  LayoutDashboard,
  MailCheck,
  MapPinned,
  Phone,
  SearchCheck,
  ShieldCheck,
  Smartphone,
  Star,
  Stethoscope,
} from 'lucide-react'

import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { pricingAmounts } from '../lib/pricing'
import { site } from '../lib/site'

const flowSteps = [
  { title: 'Service page visit', detail: 'Patient checks whether the clinic handles the concern.' },
  { title: 'Trust check', detail: 'Doctor details, clinic context, timing, and location reduce doubt.' },
  { title: 'Next action', detail: 'Patient chooses call, WhatsApp, appointment request, or booking.' },
  { title: 'Clinic response', detail: 'Staff confirms manually or the selected tool confirms automatically.' },
  { title: 'Follow-up', detail: 'Reminder, review request, or lead status update can happen if scoped.' },
]

const problemCards = [
  {
    title: 'Hidden CTAs on mobile',
    text: 'Patients may be ready to call or WhatsApp, but the action buttons are buried below long sections.',
    icon: Smartphone,
  },
  {
    title: 'Thin service pages',
    text: 'Generic service lists do not answer what the treatment is, who it is for, what to expect, or how to enquire.',
    icon: FileText,
  },
  {
    title: 'Weak doctor and clinic trust',
    text: 'Patients often want to see doctor details, clinic context, location, timings, FAQs, and reassurance before sharing their number.',
    icon: ShieldCheck,
  },
  {
    title: 'No follow-up path',
    text: 'Many forms collect an enquiry, but the clinic has no clear process for confirmation, reminders, or review requests.',
    icon: MailCheck,
  },
]

const comparisonModels = [
  {
    title: 'Appointment request website',
    bestFor: 'Clinics that want a simple enquiry path first.',
    includes: [
      'Enquiry or appointment request form',
      'Email notification',
      'WhatsApp and call CTAs',
      'Manual confirmation by clinic',
    ],
    note: 'Does not require a live calendar, full software, patient records, or billing.',
  },
  {
    title: 'Online booking system',
    bestFor: 'Clinics that want patients to choose available slots directly.',
    includes: [
      'Real-time availability',
      'Slot selection',
      'Automated confirmation',
      'Reschedule or cancel logic depending on tool',
    ],
    note: 'Usually needs a booking provider, calendar setup, staff process, and provider costs.',
  },
  {
    title: 'Clinic software / HMS',
    bestFor: 'Clinics needing broader operations.',
    includes: [
      'Billing or payments',
      'EMR/EHR or patient records',
      'Prescriptions',
      'Multi-location workflows',
    ],
    note: 'This is a different scope from an appointment-focused website.',
  },
]

const afterEnquiry = [
  {
    title: 'Confirmation and status update',
    text: 'The clinic should know who needs a response, what they asked for, and whether the appointment is requested, confirmed, rescheduled, or closed.',
    icon: CalendarCheck,
  },
  {
    title: 'Reminder setup',
    text: 'Email, SMS, or WhatsApp reminders can be added depending on package and provider. This supports the workflow, but it should not be sold as a guaranteed no-show solution.',
    icon: Bell,
  },
  {
    title: 'Post-appointment review request',
    text: 'Review requests can be sent after visits when included in scope. They should be genuine, policy-aware, and never built around incentives or review gating.',
    icon: Star,
  },
  {
    title: 'Basic lead tracking',
    text: 'A small clinic may only need email notifications and a lead sheet. Higher-volume clinics may need status tracking, staff assignment, and doctor-wise filtering.',
    icon: ClipboardList,
  },
]

const packageFits = [
  {
    name: 'Clinic Launch Website',
    price: pricingAmounts.clinicLaunch,
    bestFor:
      'Clinics that mainly need a professional website with enquiry form, WhatsApp, call, Maps, and basic SEO.',
    bullets: [
      'You need a new clinic website',
      'You want direct enquiry actions',
      'You do not need reminders or dashboard yet',
    ],
  },
  {
    name: 'Appointment Growth Website',
    price: pricingAmounts.appointmentGrowth,
    bestFor:
      'Clinics that want appointment request flow, follow-up emails, reminders, review request flow, and basic lead tracking.',
    bullets: [
      'You want stronger enquiry handling',
      'Your clinic already gets calls, referrals, or Google visitors',
      'You want post-enquiry and post-appointment flow',
    ],
  },
  {
    name: 'Clinic Automation System',
    price: pricingAmounts.clinicAutomation,
    bestFor:
      'Clinics with staff, multiple doctors, or higher enquiry volume that need tracking, dashboard views, and optional automation.',
    bullets: [
      'Staff needs visibility',
      'Enquiries need status tracking',
      'Dashboard or automation is worth the extra scope',
    ],
  },
]

const clinicExamples = [
  {
    title: 'Dental clinic appointment website',
    text: 'Treatment pages, WhatsApp enquiries, appointment request forms, and review request flow can help patients move from treatment interest to booking.',
  },
  {
    title: 'Eye care clinic appointment website',
    text: 'Doctor and location clarity, call actions, and appointment requests matter because patients often compare distance, timing, and available services.',
  },
  {
    title: 'Physiotherapy appointment website',
    text: 'Condition or pain-led service pages, WhatsApp questions, and follow-up reminders can support repeat visits and ongoing care coordination.',
  },
  {
    title: 'Dermatology appointment website',
    text: 'Service explanation, trust, FAQs, and discreet enquiry flow matter because patients may compare treatments before contacting the clinic.',
  },
  {
    title: 'Multi-speciality clinic appointment website',
    text: 'Doctor-wise or service-wise filtering, appointment status tracking, and staff visibility may become useful as enquiry volume grows.',
  },
]

const visualPanels = {
  appointmentDesk: {
    src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=75',
    alt: 'Doctor and patient discussion representing the trust step before a clinic appointment enquiry.',
    label: 'Trust before enquiry',
    title: 'Patients need enough clarity before they call, WhatsApp, or request an appointment.',
  },
  digitalWorkflow: {
    src: 'https://images.unsplash.com/photo-1580281658626-ee379f3cce93?auto=format&fit=crop&w=1200&q=75',
    alt: 'Healthcare workspace with digital tools representing online appointment request and clinic follow-up workflows.',
    label: 'Digital enquiry flow',
    title: 'Forms, calls, WhatsApp messages, and reminders need one clear path.',
  },
  followUpRoom: {
    src: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=75',
    alt: 'Clinic care room representing appointment confirmation, reminders, and post-visit review request workflows.',
    label: 'After enquiry',
    title: 'The follow-up system should support real clinic operations, not overpromise software.',
  },
}

const faqs = [
  {
    question: 'What is an appointment-focused clinic website?',
    answer:
      'It is a clinic website designed around the next patient action: call, WhatsApp, appointment request, or booking, plus follow-up steps like confirmation, reminders, review requests, and basic tracking. It is broader than a brochure site, but not the same as full clinic software.',
  },
  {
    question: 'Is it the same as online booking software?',
    answer:
      'No. Online booking software usually focuses on calendars, slots, reminders, dashboards, and scheduling logic. An appointment-focused clinic website is the front-end conversion layer and may use a request-first form, an embedded booking tool, or a software integration depending on scope.',
  },
  {
    question: 'Can WhatsApp and call buttons be added?',
    answer:
      'Yes. For Indian clinics, click-to-call and WhatsApp click-to-chat are often important mobile actions because different patients prefer different levels of commitment before booking.',
  },
  {
    question: 'Can patients book directly from the website?',
    answer:
      'Yes, if a real-time booking system is included or integrated. Otherwise, the website can collect appointment requests and the clinic can confirm manually.',
  },
  {
    question: 'What is the difference between appointment request and confirmed booking?',
    answer:
      'An appointment request collects preferred details and waits for clinic confirmation. A confirmed booking usually lets the patient choose an available slot directly through a scheduling system.',
  },
  {
    question: 'Can reminders be sent automatically?',
    answer:
      'Yes, if reminders are included in the selected workflow and supported by the tools used. Reminder setup depends on package, provider limits, and communication channel.',
  },
  {
    question: 'Can Google review requests be sent after appointments?',
    answer:
      'Yes, if included in scope. Review requests should be genuine and should not use incentives, review gating, or selective positive-only solicitation.',
  },
  {
    question: 'Do I need a dashboard?',
    answer:
      'Not always. Smaller clinics may manage enquiries with email alerts and a simple sheet. A dashboard becomes useful when there are multiple staff members, doctors, services, or higher enquiry volume.',
  },
  {
    question: 'Is this a hospital management system?',
    answer:
      'No. MedSite appointment-focused websites can include forms, reminders, review flows, tracking, and optional dashboards, but they do not include EMR/EHR, prescriptions, billing, or full hospital management unless separately scoped.',
  },
  {
    question: 'What does an appointment-focused clinic website cost?',
    answer:
      `MedSite packages start at ${pricingAmounts.clinicLaunch} for a clinic launch website. Appointment Growth starts at ${pricingAmounts.appointmentGrowth}, and Clinic Automation starts at ${pricingAmounts.clinicAutomation}. Final scope depends on pages, workflow, reminders, dashboard needs, and third-party tools.`,
  },
  {
    question: 'Can I start simple and upgrade later?',
    answer:
      'Yes. Many clinics can start with a clear website and direct enquiry actions, then add reminders, review requests, lead tracking, or dashboard features as enquiry volume grows.',
  },
  {
    question: 'Do you guarantee more appointments?',
    answer:
      'No. MedSite does not guarantee appointments, rankings, or traffic. The goal is to build a clearer website and stronger enquiry flow foundation.',
  },
]

function setMetaTag(name: string, content: string, attribute: 'name' | 'property' = 'name') {
  let meta = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`)

  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute(attribute, name)
    document.head.append(meta)
  }

  meta.content = content
}

function setCanonical(path: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')

  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.append(link)
  }

  link.href = `${site.siteUrl}${path}`
}

function PrimaryCta({ children = 'Get Clinic Website Plan & Quote' }: { children?: string }) {
  return (
    <Link
      to={site.planQuotePath}
      className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto sm:px-6"
    >
      {children}
      <ArrowUpRight className="size-4" strokeWidth={2.5} />
    </Link>
  )
}

function PricingCta({ children = 'View Pricing' }: { children?: string }) {
  return (
    <Link
      to="/pricing"
      className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-forest/30 bg-white px-5 py-3 text-center text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto sm:px-6"
    >
      {children}
      <ArrowRight className="size-4" strokeWidth={2.5} />
    </Link>
  )
}

function SectionIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string
  title: string
  text?: string
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-bold leading-tight text-forest sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{text}</p> : null}
    </div>
  )
}

function VisualPanel({
  image,
  className = '',
}: {
  image: (typeof visualPanels)[keyof typeof visualPanels]
  className?: string
}) {
  return (
    <figure
      className={`overflow-hidden rounded-[26px] border border-[#dbe5d4] bg-white shadow-[0_22px_70px_rgb(6_40_31_/_8%)] ${className}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]">
        <img
          src={image.src}
          alt={image.alt}
          className="size-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent_0%,rgb(0_31_24_/_0.86)_100%)] p-4 text-white sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
            {image.label}
          </p>
          <figcaption className="mt-2 max-w-md text-base font-semibold leading-6">
            {image.title}
          </figcaption>
        </div>
      </div>
    </figure>
  )
}

function HeroFlowCard() {
  const items = [
    { label: 'Call', icon: Phone },
    { label: 'WhatsApp', icon: WhatsAppIcon },
    { label: 'Request', icon: CalendarCheck },
    { label: 'Reminder', icon: Bell },
    { label: 'Review', icon: Star },
    { label: 'Tracking', icon: LayoutDashboard },
  ]

  return (
    <figure
      role="img"
      aria-label="Appointment-focused clinic website flow showing call, WhatsApp, appointment request, reminder, review request, and lead tracking."
      className="w-full max-w-xl justify-self-center rounded-[28px] border border-[#dbe5d4] bg-white p-3 shadow-[0_28px_90px_rgb(6_40_31_/_12%)] lg:max-w-none"
    >
      <div className="rounded-[24px] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-4 text-white sm:p-5">
        <div className="rounded-[22px] border border-white/12 bg-white/8 p-4">
          <div className="flex items-center gap-2">
            <span className="grid size-10 place-items-center rounded-full bg-primary text-forest">
              <Stethoscope className="size-5" strokeWidth={2.4} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase text-primary">
                Patient action system
              </p>
              <p className="text-lg font-semibold">From visit to next step</p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {items.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/12 bg-white p-3 text-forest"
              >
                <span className="grid size-9 place-items-center rounded-full bg-[#e5f5da]">
                  <Icon className="size-4" strokeWidth={2.5} />
                </span>
                <p className="mt-3 text-sm font-semibold">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-white p-4 text-forest">
            <p className="text-sm font-semibold">Request first. Confirm clearly.</p>
            <p className="mt-2 text-xs leading-5 text-muted">
              The clinic can start with simple enquiry actions, then add booking,
              reminders, reviews, and tracking when the workflow needs it.
            </p>
          </div>
        </div>
      </div>
    </figure>
  )
}

function AppointmentFlowDiagram() {
  return (
    <figure
      role="img"
      aria-label="Diagram showing a clinic website enquiry flow from service page visit to call, WhatsApp, appointment request, confirmation, reminder, and review request."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        appointment-focused-clinic-website-flow-MedSite
      </p>
      <div className="mt-5 grid gap-3">
        {flowSteps.map((step, index) => (
          <div key={step.title} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span className="grid size-9 place-items-center rounded-full bg-[#e5f5da] text-sm font-bold text-forest">
                {index + 1}
              </span>
              {index < flowSteps.length - 1 ? (
                <span className="h-full min-h-7 w-px bg-[#dbe5d4]" />
              ) : null}
            </div>
            <div className="pb-3">
              <h3 className="text-base font-semibold leading-tight text-forest">
                {step.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-muted">{step.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </figure>
  )
}

function MobileCtaMockup() {
  return (
    <figure
      role="img"
      aria-label="Mobile clinic website screen with visible call, WhatsApp, appointment, and enquiry actions placed for quick access."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)]"
    >
      <div className="mx-auto max-w-[280px] rounded-[34px] border-[8px] border-[#17211d] bg-white p-4 shadow-xl">
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-[#17211d]" />
        <div className="flex items-center justify-between text-xs font-semibold text-[#0d477c]">
          <span>Your Clinic</span>
          <span>Menu</span>
        </div>
        <h3 className="mt-5 text-2xl font-bold leading-tight text-forest">
          Book care without confusion
        </h3>
        <p className="mt-3 text-xs leading-5 text-muted">
          Service detail, trust, location, and clear next actions.
        </p>
        <div className="mt-4 grid gap-2">
          <span className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-3 py-3 text-xs font-bold text-forest">
            <CalendarCheck className="size-4" />
            Request appointment
          </span>
          <div className="grid grid-cols-2 gap-2">
            <span className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#dbe5d4] px-2 py-3 text-xs font-bold">
              <Phone className="size-3.5" />
              Call
            </span>
            <span className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#dbe5d4] px-2 py-3 text-xs font-bold">
              <WhatsAppIcon className="size-3.5" />
              WhatsApp
            </span>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-muted">
        Mobile CTA layout should make the next step visible without hiding the
        service content patients came to read.
      </figcaption>
    </figure>
  )
}

function RequestVsSoftwareDiagram() {
  return (
    <figure
      role="img"
      aria-label="Comparison graphic showing clinic website with appointment request, online booking system, and clinic management software."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        appointment-request-vs-booking-vs-clinic-software
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {['Request form', 'Booking slots', 'Clinic software'].map((item, index) => (
          <div key={item} className="rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] p-4">
            <span className="grid size-9 place-items-center rounded-full bg-[#e5f5da] text-sm font-bold">
              {index + 1}
            </span>
            <p className="mt-3 text-sm font-semibold text-forest">{item}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">
        These are different layers. A clinic can start with request-first
        enquiry flow and add more scheduling or software depth only when needed.
      </p>
    </figure>
  )
}

function FollowUpWorkflowDiagram() {
  return (
    <figure
      role="img"
      aria-label="Workflow diagram showing appointment confirmation, reminder setup, visit completion, and post-appointment review request."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        clinic-follow-up-reminder-review-workflow
      </p>
      <div className="mt-5 grid gap-3">
        {[
          ['Confirm', 'Clinic confirms time or asks a clarification.'],
          ['Remind', 'Reminder is sent if the workflow includes it.'],
          ['Visit', 'Patient completes consultation or treatment visit.'],
          ['Review', 'A genuine review request can be sent after the visit.'],
        ].map(([title, text]) => (
          <div key={title} className="flex items-start gap-3 rounded-2xl bg-[#f4faf0] p-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white">
              <Check className="size-4" strokeWidth={2.7} />
            </span>
            <div>
              <p className="text-sm font-semibold text-forest">{title}</p>
              <p className="mt-1 text-xs leading-5 text-muted">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </figure>
  )
}

function DashboardMockup() {
  return (
    <figure
      role="img"
      aria-label="Mockup of a simple clinic enquiry dashboard with lead status, appointment stage, doctor assignment, and review request tracking."
      className="rounded-[28px] border border-[#dbe5d4] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-4 text-white shadow-[0_22px_70px_rgb(6_40_31_/_10%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-primary">
        clinic-enquiry-dashboard-mockup-MedSite
      </p>
      <div className="mt-5 rounded-2xl bg-white p-4 text-forest">
        <div className="grid grid-cols-[1fr_auto] gap-3 border-b border-border pb-3 text-xs font-semibold uppercase text-muted">
          <span>Demo enquiry</span>
          <span>Status</span>
        </div>
        {[
          ['Dental implant enquiry', 'New'],
          ['Skin consultation request', 'Called'],
          ['Eye care follow-up', 'Reminder'],
          ['Physio review request', 'Review sent'],
        ].map(([lead, status]) => (
          <div key={lead} className="grid grid-cols-[1fr_auto] gap-3 border-b border-border py-3 text-sm last:border-0">
            <span>{lead}</span>
            <span className="rounded-full bg-[#e5f5da] px-3 py-1 text-xs font-semibold">
              {status}
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-white/72">
        Dashboard scope is optional and should use demo or fictional data in
        planning visuals. Real patient records are not part of this page.
      </figcaption>
    </figure>
  )
}

function PackagePathDiagram() {
  return (
    <figure
      role="img"
      aria-label="MedSite package path showing Clinic Launch Website, Appointment Growth Website, and Clinic Automation System."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        MedSite-clinic-package-path-launch-growth-automation
      </p>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {['Launch', 'Growth', 'Automation'].map((step, index) => (
          <div key={step} className="rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] p-4">
            <span className="text-xs font-semibold uppercase text-accent">
              Step {index + 1}
            </span>
            <p className="mt-2 text-lg font-bold text-forest">{step}</p>
          </div>
        ))}
      </div>
    </figure>
  )
}

export function AppointmentFocusedClinicWebsitesPage() {
  useEffect(() => {
    document.title =
      'Appointment-Focused Clinic Websites | Calls, WhatsApp & Booking Enquiries | MedSite'
    setMetaTag(
      'description',
      'MedSite builds appointment-focused clinic websites for doctors and clinics with call, WhatsApp, appointment request forms, reminders, review requests, basic tracking, and optional automation.',
    )
    setMetaTag('og:title', 'Appointment-Focused Clinic Websites by MedSite', 'property')
    setMetaTag(
      'og:description',
      'Clinic websites built around patient action flow: calls, WhatsApp, appointment requests, reminders, reviews, and optional tracking.',
      'property',
    )
    setCanonical('/appointment-focused-clinic-websites')
  }, [])

  return (
    <div className="overflow-hidden bg-[#f6f9f2] text-forest">
      <Section className="relative border-t border-border pb-12 pt-14 sm:pb-16 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 opacity-[0.34] [background-image:radial-gradient(circle_at_14%_18%,rgb(255_255_255_/_0.72),transparent_24%),linear-gradient(120deg,transparent_0%,rgb(6_40_31_/_0.035)_30%,transparent_54%)] [background-size:760px_520px,620px_500px]" />
        <Container className="relative max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.5fr)] lg:items-center">
            <div className="max-w-4xl min-w-0">
              <p className="text-sm font-semibold uppercase text-accent">
                Appointment-focused clinic websites
              </p>
              <h1 className="mt-4 text-[clamp(2.25rem,7vw,4.8rem)] font-bold leading-[0.98]">
                Appointment-Focused Clinic Websites Built for Calls, WhatsApp,
                and Booking Enquiries
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                MedSite builds clinic websites that do more than look
                professional. The page structure, mobile actions, enquiry
                forms, reminders, review requests, and optional tracking systems
                are planned around what happens after a patient lands on your
                website.
              </p>
              <div className="mt-5 rounded-[24px] border border-[#dbe5d4] bg-white/84 p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
                <p className="text-sm font-semibold uppercase text-accent">
                  Direct answer
                </p>
                <p className="mt-3 text-base leading-7 text-muted">
                  An appointment-focused clinic website is a clinic website
                  built to move a visitor toward the next practical step:
                  calling, sending a WhatsApp message, submitting an appointment
                  request, or booking online, while supporting confirmations,
                  reminders, review requests, and basic enquiry tracking. It
                  goes beyond a brochure site, but it is not automatically full
                  clinic management software.
                </p>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta />
                <PricingCta />
              </div>
              <p className="mt-4 text-sm font-semibold text-forest">
                Founder-led planning · Built for Indian clinics · No fake
                appointment guarantees
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Built by MedSite as a founder-led clinic website service.
              </p>
            </div>
            <HeroFlowCard />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 grid gap-6 lg:grid-cols-[minmax(0,0.64fr)_minmax(320px,0.36fr)] lg:items-end">
            <div>
              <SectionIntro
                eyebrow="Why visits do not convert"
                title="Why many clinic websites get visits but not appointments"
                text="Most clinic websites do not fail only because of design. They fail because the visitor cannot quickly understand the service, trust the doctor or clinic, find location and timing, or take the next step."
              />
              <div className="mt-6">
                <PrimaryCta />
              </div>
            </div>
            <VisualPanel image={visualPanels.appointmentDesk} />
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {problemCards.map(({ title, text, icon: Icon }) => (
              <article
                key={title}
                className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]"
              >
                <span className="grid size-11 place-items-center rounded-full bg-[#e5f5da] text-forest">
                  <Icon className="size-5" strokeWidth={2.4} />
                </span>
                <h3 className="mt-4 text-xl font-semibold leading-tight">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,0.52fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Patient action flow"
                title="How the patient action flow should work"
                text="The core job is not only to show services. The page should guide patient intent from discovery to a practical next step, then help the clinic respond without losing the enquiry."
              />
              <div className="mt-6 grid gap-5 text-base leading-7 text-muted">
                <p>
                  A patient may land from Google, a referral, Instagram, Practo,
                  WhatsApp, or an ad. First they check whether the clinic handles
                  their concern. Then they look for trust: doctor details,
                  location, timings, first-visit expectations, and service
                  clarity. Only after that does the action make sense.
                </p>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    Call CTA for urgent or high-intent visitors
                  </h3>
                  <p className="mt-2">
                    A clinic website call button should be visible on mobile
                    where intent is high: hero area, service sections, doctor
                    profile, and contact section. A sticky CTA can help when it
                    is tasteful and does not hide content.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    WhatsApp CTA for quick questions
                  </h3>
                  <p className="mt-2">
                    A WhatsApp enquiry website for clinic visitors works well
                    for softer intent. Some patients are not ready to book, but
                    they are ready to ask about timing, location, consultation
                    type, or whether a service is available.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    Appointment request form for structured enquiries
                  </h3>
                  <p className="mt-2">
                    A clinic website with appointment form can collect name,
                    phone, service or concern, preferred date or time, preferred
                    doctor or location if needed, and a short message. Basic
                    forms should not casually collect unnecessary medical data.
                    Sensitive health-data workflows need clearer consent,
                    tooling, and scope.
                  </p>
                  <p className="mt-2">
                    For many clinics, a short request form is better than a
                    long medical intake form on the public website. The first
                    job is to help the clinic respond and schedule. Detailed
                    clinical history, reports, prescriptions, or treatment
                    records should only enter the workflow when the clinic has
                    the right consent process, storage approach, and operating
                    responsibility.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    Google Maps and location clarity
                  </h3>
                  <p className="mt-2">
                    Appointment intent often depends on whether the clinic is
                    nearby, open, and easy to reach. Maps, hours, address,
                    parking notes where relevant, and click-to-call clinic
                    website actions reduce friction.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    Confirmation, reminders, and review requests
                  </h3>
                  <p className="mt-2">
                    The website can support what happens after the form, but
                    reminders, review flows, and automation depend on package,
                    tools, and clinic process. MedSite scopes this honestly
                    instead of pretending every clinic needs the same system.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid gap-4">
              <VisualPanel image={visualPanels.digitalWorkflow} />
              <AppointmentFlowDiagram />
              <MobileCtaMockup />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6">
            <SectionIntro
              eyebrow="Scope clarity"
              title="Appointment request website vs online booking system vs clinic software"
              text="This distinction matters. A doctor appointment website can collect requests, connect to booking tools, or sit beside deeper clinic software. Those are not the same scope, cost, or operational responsibility."
            />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {comparisonModels.map((model) => (
              <article
                key={model.title}
                className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)]"
              >
                <h3 className="text-2xl font-semibold leading-tight">
                  {model.title}
                </h3>
                <p className="mt-3 text-sm font-semibold text-forest">
                  Best for: {model.bestFor}
                </p>
                <ul className="mt-4 grid gap-2">
                  {model.includes.map((item, index) => (
                    <li
                      key={`${model.title}-include-${index}-${item}`}
                      className="flex items-start gap-2 text-sm leading-6 text-muted"
                    >
                      <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.5} />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-2xl border border-[#dbe5d4] bg-[#f4faf0] p-3 text-sm leading-6 text-muted">
                  {model.note}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,0.4fr)]">
            <div className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
              <h3 className="text-xl font-semibold leading-tight">
                What this page does not claim to include
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                MedSite appointment-focused websites can include forms,
                reminders, review flows, tracking sheets, and optional
                dashboards, but they are not hospital management systems by
                default. EMR/EHR, prescriptions, billing, payments, patient
                records, and sensitive patient health-data workflows are
                separately scoped.
              </p>
            </div>
            <RequestVsSoftwareDiagram />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.52fr)_minmax(0,0.68fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="After enquiry"
                title="What should happen after the patient contacts the clinic"
                text="An enquiry is not the end of the flow. The clinic needs a simple next-step process so staff know what came in, what has been confirmed, what needs follow-up, and what can be reviewed later."
              />
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta />
                <PricingCta />
              </div>
              <VisualPanel image={visualPanels.followUpRoom} className="mt-6" />
            </div>
            <div className="grid gap-4">
              {afterEnquiry.map(({ title, text, icon: Icon }) => (
                <article
                  key={title}
                  className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
                >
                  <div className="flex gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
                      <Icon className="size-5" strokeWidth={2.4} />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold leading-tight">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <FollowUpWorkflowDiagram />
            <DashboardMockup />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro
              eyebrow="Package fit"
              title="Which MedSite package fits this kind of clinic?"
              text="This is a package-fit guide, not the full pricing page. The right package depends on whether the clinic needs direct enquiry actions, follow-up workflows, or a lightweight automation layer."
            />
            <PackagePathDiagram />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {packageFits.map((item) => (
              <article
                key={item.name}
                className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)]"
              >
                <p className="text-sm font-semibold uppercase text-accent">
                  MedSite package
                </p>
                <h3 className="mt-3 text-2xl font-semibold leading-tight">
                  {item.name}
                </h3>
                <p className="mt-3 text-4xl font-bold leading-none">
                  {item.price}
                </p>
                <p className="mt-4 text-sm leading-6 text-muted">
                  {item.bestFor}
                </p>
                <ul className="mt-4 grid gap-2">
                  {item.bullets.map((bullet, index) => (
                    <li
                      key={`${item.name}-bullet-${index}-${bullet}`}
                      className="flex items-start gap-2 text-sm leading-6 text-muted"
                    >
                      <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.5} />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <PrimaryCta />
            <PricingCta>View Full Pricing</PricingCta>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-2">
            <article className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-[#e5f5da] text-forest">
                  <SearchCheck className="size-5" strokeWidth={2.4} />
                </span>
                <p className="text-sm font-semibold uppercase text-accent">
                  Google visibility bridge
                </p>
              </div>
              <h2 className="mt-4 text-2xl font-bold leading-tight sm:text-4xl">
                How this supports Google visibility without becoming a generic
                SEO page
              </h2>
              <p className="mt-4 text-base leading-7 text-muted">
                Appointment-focused websites still need service pages, doctor
                trust, Google Maps, mobile usability, and Google Business
                Profile alignment. This page is not a full clinic SEO guide. It
                connects the appointment flow to the broader{' '}
                <Link to="/clinic-website-design" className="font-semibold text-forest underline-offset-4 hover:underline">
                  clinic website design
                </Link>{' '}
                foundation so patients can understand the service and act from
                the page. For deeper setup details, see the{' '}
                <Link to="/clinic-website-seo" className="font-semibold text-forest underline-offset-4 hover:underline">
                  clinic website SEO foundation
                </Link>{' '}
                page.
              </p>
            </article>
            <article className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-[#e5f5da] text-forest">
                  <MapPinned className="size-5" strokeWidth={2.4} />
                </span>
                <p className="text-sm font-semibold uppercase text-accent">
                  Platform bridge
                </p>
              </div>
              <h2 className="mt-4 text-2xl font-bold leading-tight sm:text-4xl">
                Clinic website, Google Business Profile, Practo, and WhatsApp
                should work together
              </h2>
              <p className="mt-4 text-base leading-7 text-muted">
                Google Business Profile helps discovery. Practo or other
                platforms can support marketplace visibility. Instagram can
                support social proof and updates. WhatsApp helps conversation.
                The website is the owned place for service detail, trust, and a
                structured appointment or enquiry flow. See how these channels
                fit together on the{' '}
                <Link to="/clinic-website-vs-platforms" className="font-semibold text-forest underline-offset-4 hover:underline">
                  clinic website vs platforms
                </Link>{' '}
                page.
              </p>
            </article>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6">
            <SectionIntro
              eyebrow="Clinic examples"
              title="Appointment flow examples for different clinic types"
              text="These are compact examples inside one support page, not doorway pages. The core system stays the same: service clarity, trust, mobile action, and follow-up when needed."
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {clinicExamples.map((item) => (
              <article
                key={item.title}
                className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
              >
                <h3 className="text-lg font-semibold leading-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Appointment website questions
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-4xl">
              Questions clinics ask about appointment-focused websites
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              These answers clarify request forms, online booking, reminders,
              dashboards, pricing, and scope boundaries without turning the
              page into a software pitch.
            </p>
          </div>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_12px_34px_rgb(6_40_31_/_5%)] sm:p-5"
              >
                <h3 className="flex items-start gap-3 text-base font-semibold leading-6">
                  <BadgeCheck className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={2.4} />
                  {faq.question}
                </h3>
                <p className="mt-3 max-w-5xl text-sm leading-6 text-muted">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pb-10 pt-6 sm:pb-12 lg:pb-14">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="relative overflow-hidden rounded-[26px] border border-[#dbe5d4] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-5 text-white shadow-[0_22px_70px_rgb(6_40_31_/_12%)] sm:p-6 lg:p-7">
            <div className="relative grid gap-5 lg:grid-cols-[minmax(0,0.7fr)_minmax(320px,0.42fr)] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-3 py-1 text-xs font-semibold uppercase text-primary">
                  <Clock className="size-3.5" strokeWidth={2.4} />
                  Plan before building
                </div>
                <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  Plan the appointment flow before building the website
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/74 sm:text-base sm:leading-7">
                  Tell MedSite your clinic type, current setup, preferred
                  enquiry method, and whether you need simple forms, booking,
                  reminders, review requests, or dashboard support. We will
                  recommend the right website path and scope.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <Link
                  to={site.planQuotePath}
                  className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] sm:w-auto sm:px-6"
                >
                  Get Clinic Website Plan & Quote
                  <ArrowUpRight className="size-4" strokeWidth={2.5} />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/24 bg-white/8 px-5 py-3 text-center text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03] hover:bg-white/12 sm:w-auto sm:px-6"
                >
                  View Pricing
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
            <Link
              to={site.auditOptionPath}
              className="relative mt-5 inline-flex text-sm font-semibold text-white/68 underline-offset-4 hover:text-white hover:underline"
            >
              Already have a website? Need an Existing Website Audit?
            </Link>
            <Link
              to="/work"
              className="relative ml-0 mt-3 inline-flex text-sm font-semibold text-white/68 underline-offset-4 hover:text-white hover:underline sm:ml-5 sm:mt-5"
            >
              See recent website work
            </Link>
          </div>
        </Container>
      </Section>
    </div>
  )
}
