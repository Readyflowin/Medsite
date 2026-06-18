import { type FormEvent, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  CircleHelp,
  ClipboardList,
  MailCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react'

import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'
import { pricingAmounts } from '../lib/pricing'
import { site } from '../lib/site'

type PlanFormState = {
  name: string
  clinicName: string
  phone: string
  email: string
  city: string
  clinicType: string
  need: string
  websiteUrl: string
  budget: string
  timeline: string
  message: string
}

const initialFormState: PlanFormState = {
  name: '',
  clinicName: '',
  phone: '',
  email: '',
  city: '',
  clinicType: '',
  need: '',
  websiteUrl: '',
  budget: '',
  timeline: '',
  message: '',
}

const needCards = [
  {
    title: 'New clinic website',
    text: 'For doctors and clinics that need a professional website from scratch.',
    icon: Stethoscope,
  },
  {
    title: 'Redesign existing website',
    text: 'For clinics with an old or unclear website that needs better structure and enquiry flow.',
    icon: ClipboardList,
  },
  {
    title: 'Appointment and follow-up system',
    text: 'For clinics that want forms, reminders, review requests, and better lead handling.',
    icon: MailCheck,
  },
  {
    title: 'Not sure yet',
    text: 'Share your clinic details and MedSite will suggest the right starting point.',
    icon: CircleHelp,
  },
]

const packagePreview = [
  {
    name: 'Clinic Launch Website',
    price: pricingAmounts.clinicLaunch,
    hook: '10-page clinic website with enquiry form, WhatsApp/call actions, Google Maps, basic SEO, 10-day delivery, and 15 days support.',
  },
  {
    name: 'Appointment Growth Website',
    price: pricingAmounts.appointmentGrowth,
    hook: '15-page website with follow-up emails, appointment reminders, review request flow, and basic lead tracking.',
  },
  {
    name: 'Clinic Automation System',
    price: pricingAmounts.clinicAutomation,
    hook: 'Website plus dashboard, patient/enquiry tabs, appointment status tracking, automation, and optional voice assistant support.',
  },
]

const recommendationRows = [
  ['New website', 'Clinic Launch Website'],
  ['More enquiries', 'Appointment Growth Website'],
  ['Dashboard/automation', 'Clinic Automation System'],
  ['Existing website', 'Audit + recommendation'],
]

const clinicTypes = [
  'General clinic',
  'Dental clinic',
  'Eye care clinic',
  'Physiotherapy clinic',
  'Dermatology clinic',
  'Multi-speciality clinic',
  'Other',
]

const needOptions = [
  'New clinic website',
  'Redesign existing website',
  'Appointment/follow-up system',
  'Existing website audit',
  'Not sure yet',
]

const budgetOptions = [
  '₹25,000–₹40,000',
  '₹40,000–₹75,000',
  '₹75,000+',
  'Not sure yet',
]

const timelineOptions = [
  'Within 10 days',
  'This month',
  'Next month',
  'Just exploring',
]

const auditChecks = [
  'Homepage clarity',
  'Mobile experience',
  'Service pages',
  'Doctor/clinic trust',
  'WhatsApp/call/booking actions',
  'Google visibility foundation',
]

const faqs = [
  {
    question: 'Is this only for clinics that already have a website?',
    answer:
      'No. You can request a plan if you need a new clinic website, a redesign, an appointment system, or if you are not sure where to start.',
  },
  {
    question: 'Is the plan and quote free?',
    answer:
      'Yes. You can share your requirement and MedSite will suggest the most relevant package or next step. Detailed implementation starts only after scope and payment are confirmed.',
  },
  {
    question: 'Why do you ask for budget range?',
    answer:
      'The budget range helps avoid suggesting a package that does not fit. MedSite packages start at ₹25,000 and increase based on pages, follow-ups, automation, dashboard, and third-party tools.',
  },
  {
    question: 'Can I request only a website audit?',
    answer:
      "Yes. If you already have a website, choose 'Existing website audit' in the form.",
  },
  {
    question: 'Do you guarantee enquiries or rankings?',
    answer:
      'No. MedSite does not guarantee bookings, traffic, rankings, or AI recommendations. The focus is on building a clearer website and stronger enquiry system foundation.',
  },
  {
    question: 'What happens after I submit the form?',
    answer:
      'MedSite reviews your requirement and responds with the next step, usually a package recommendation, clarification questions, or a short discussion if the project looks like a fit.',
  },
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

function buildPlanMessage(form: PlanFormState) {
  return [
    'Clinic Website Plan & Quote Request',
    '',
    `Name: ${form.name}`,
    `Clinic name: ${form.clinicName}`,
    `Phone / WhatsApp: ${form.phone}`,
    `Email: ${form.email || 'Not provided'}`,
    `City: ${form.city}`,
    `Clinic type: ${form.clinicType || 'Not selected'}`,
    `What they need: ${form.need}`,
    `Current website URL: ${form.websiteUrl || 'Not provided'}`,
    `Budget range: ${form.budget}`,
    `Timeline: ${form.timeline || 'Not selected'}`,
    `Message / notes: ${form.message || 'Not provided'}`,
  ].join('\n')
}

function PlanSelect({
  label,
  value,
  required,
  options,
  onChange,
}: {
  label: string
  value: string
  required?: boolean
  options: string[]
  onChange: (value: string) => void
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-forest">
      {label}
      <select
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-12 w-full rounded-xl border border-border bg-[#fbfcf8] px-4 text-base font-normal text-foreground outline-none transition focus:border-accent"
      >
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

export function PlanQuotePage() {
  const [form, setForm] = useState<PlanFormState>(initialFormState)
  const [statusMessage, setStatusMessage] = useState('')

  const selectedNeed = useMemo(
    () => form.need || 'Select what your clinic needs',
    [form.need],
  )

  useEffect(() => {
    document.title = 'Get a Clinic Website Plan & Quote | MedSite'
    setMetaDescription(
      'Request a MedSite clinic website plan and quote for a new website, redesign, appointment flow, follow-up system, review collection, or clinic automation package.',
    )
  }, [])

  function updateField(field: keyof PlanFormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const message = buildPlanMessage(form)
    const configuredWhatsAppNumber = site.whatsappNumber
    const configuredEmail = site.primaryEmail

    if (configuredWhatsAppNumber.trim()) {
      const phoneNumber = configuredWhatsAppNumber.replace(/\D/g, '')
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
        message,
      )}`

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
      setStatusMessage(
        'A WhatsApp message has been prepared. Please send it to request your clinic website plan and quote.',
      )
      return
    }

    if (configuredEmail.trim()) {
      const mailtoUrl = `mailto:${configuredEmail}?subject=${encodeURIComponent(
        'Clinic Website Plan & Quote Request',
      )}&body=${encodeURIComponent(message)}`

      window.location.href = mailtoUrl
      setStatusMessage(
        'An email draft has been prepared. Please send it to request your clinic website plan and quote.',
      )
      return
    }

    setStatusMessage(
      'Form connection is not live yet. Please contact MedSite from the contact page.',
    )
  }

  return (
    <div className="overflow-hidden bg-[#f6f9f2] text-forest">
      <Section className="relative border-t border-border pb-12 pt-14 sm:pb-16 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 opacity-[0.34] [background-image:radial-gradient(circle_at_14%_18%,rgb(255_255_255_/_0.72),transparent_24%),linear-gradient(120deg,transparent_0%,rgb(6_40_31_/_0.035)_30%,transparent_54%),linear-gradient(72deg,transparent_0%,rgb(255_255_255_/_0.48)_42%,transparent_68%)] [background-size:760px_520px,620px_500px,560px_420px]" />
        <Container className="relative max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.86fr)_minmax(320px,0.44fr)] lg:items-center">
            <div className="max-w-4xl">
              <p className="text-sm font-semibold uppercase text-accent">
                Clinic website plan and quote
              </p>
              <h1 className="mt-4 text-[clamp(2.35rem,8vw,5rem)] font-bold leading-[0.98]">
                Get the right clinic website plan before you start building.
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                Tell MedSite whether you need a new clinic website, a
                redesign, or an appointment-focused system. We'll use your
                requirements to suggest the right package and next step.
              </p>
              <p className="mt-4 max-w-2xl text-sm font-semibold leading-6 text-forest sm:text-base sm:leading-7">
                For clinic websites, appointment flows, follow-ups, review
                collection, dashboards, and redesigns.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#plan-form"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-6"
                >
                  Start Your Website Plan
                  <ArrowDown className="size-4" strokeWidth={2.5} />
                </a>
                <Link
                  to="/pricing"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-forest/30 bg-white px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-6"
                >
                  View Pricing
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </Link>
              </div>
              <p className="mt-5 max-w-2xl rounded-2xl border border-[#dbe5d4] bg-white/76 p-4 text-sm font-semibold leading-6 shadow-[0_14px_34px_rgb(6_40_31_/_5%)]">
                Packages start at {pricingAmounts.clinicLaunch}. Final scope
                depends on pages, content, follow-ups, automation, and
                integrations.
              </p>
            </div>

            <aside className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase text-accent">
                    Direction preview
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold leading-tight">
                    Compact package recommendation card
                  </h2>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
                  <Sparkles className="size-5" strokeWidth={2.4} />
                </span>
              </div>
              <div className="mt-5 grid gap-3">
                {recommendationRows.map(([need, packageName]) => (
                  <div
                    key={need}
                    className="grid gap-1 rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] p-3"
                  >
                    <span className="text-xs font-semibold uppercase text-muted">
                      {need}
                    </span>
                    <span className="text-sm font-semibold text-forest">
                      {packageName}
                    </span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section className="py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Requirement type
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              What do you need help with?
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {needCards.map(({ title, text, icon: Icon }) => (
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
                <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.46fr)_minmax(0,0.74fr)] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase text-accent">
                Package direction
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                Your plan usually fits one of three packages
              </h2>
              <p className="mt-4 text-base leading-7 text-muted">
                This is only a compact preview. Use the pricing page for the
                full package details, comparison table, cost factors, and scope
                boundaries.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/pricing"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] sm:px-6"
                >
                  Compare Full Pricing
                  <ArrowUpRight className="size-4" strokeWidth={2.5} />
                </Link>
                <Link
                  to="/clinic-website-cost-india"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-forest/30 bg-white px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] hover:bg-[#f4faf0] sm:px-6"
                >
                  Read Cost Guide
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </Link>
                <Link
                  to="/what-should-a-clinic-website-include"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-forest/30 bg-white px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] hover:bg-[#f4faf0] sm:px-6"
                >
                  Use Website Checklist
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
            <div className="grid gap-4">
              {packagePreview.map((item) => (
                <article
                  key={item.name}
                  className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold leading-tight">
                      {item.name}
                    </h3>
                    <span className="rounded-full bg-[#eef8e8] px-3 py-1 text-sm font-bold text-forest">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {item.hook}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section id="plan-form" className="scroll-mt-28 py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.72fr)] lg:items-start">
            <div className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-6">
              <p className="text-sm font-semibold uppercase text-accent">
                Plan request
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                Request your clinic website plan and quote
              </h2>
              <p className="mt-4 text-base leading-7 text-muted">
                Share a few details so MedSite can understand your clinic
                requirement and suggest the right package.
              </p>
              <div className="mt-5 rounded-2xl border border-[#dbe5d4] bg-[#f4faf0] p-4">
                <p className="text-sm font-semibold text-forest">
                  Current selection
                </p>
                <p className="mt-1 text-sm leading-6 text-muted">
                  {selectedNeed}
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_24px_80px_rgb(6_40_31_/_10%)] sm:p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold text-forest">
                  Name
                  <input
                    required
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    className="min-h-12 w-full rounded-xl border border-border bg-[#fbfcf8] px-4 text-base font-normal text-foreground outline-none transition focus:border-accent"
                    placeholder="Your name"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-forest">
                  Clinic name
                  <input
                    required
                    value={form.clinicName}
                    onChange={(event) =>
                      updateField('clinicName', event.target.value)
                    }
                    className="min-h-12 w-full rounded-xl border border-border bg-[#fbfcf8] px-4 text-base font-normal text-foreground outline-none transition focus:border-accent"
                    placeholder="Clinic or practice name"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-forest">
                  Phone / WhatsApp number
                  <input
                    required
                    value={form.phone}
                    onChange={(event) => updateField('phone', event.target.value)}
                    className="min-h-12 w-full rounded-xl border border-border bg-[#fbfcf8] px-4 text-base font-normal text-foreground outline-none transition focus:border-accent"
                    placeholder="+91..."
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-forest">
                  Email
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    className="min-h-12 w-full rounded-xl border border-border bg-[#fbfcf8] px-4 text-base font-normal text-foreground outline-none transition focus:border-accent"
                    placeholder="you@example.com"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-forest">
                  City
                  <input
                    required
                    value={form.city}
                    onChange={(event) => updateField('city', event.target.value)}
                    className="min-h-12 w-full rounded-xl border border-border bg-[#fbfcf8] px-4 text-base font-normal text-foreground outline-none transition focus:border-accent"
                    placeholder="City"
                  />
                </label>
                <PlanSelect
                  label="Clinic type"
                  value={form.clinicType}
                  options={clinicTypes}
                  onChange={(value) => updateField('clinicType', value)}
                />
                <PlanSelect
                  required
                  label="What do you need?"
                  value={form.need}
                  options={needOptions}
                  onChange={(value) => updateField('need', value)}
                />
                <label className="grid gap-2 text-sm font-semibold text-forest">
                  Current website URL
                  <input
                    type="url"
                    value={form.websiteUrl}
                    onChange={(event) =>
                      updateField('websiteUrl', event.target.value)
                    }
                    className="min-h-12 w-full rounded-xl border border-border bg-[#fbfcf8] px-4 text-base font-normal text-foreground outline-none transition focus:border-accent"
                    placeholder="Leave blank if you do not have one"
                  />
                </label>
                <PlanSelect
                  required
                  label="Budget range"
                  value={form.budget}
                  options={budgetOptions}
                  onChange={(value) => updateField('budget', value)}
                />
                <PlanSelect
                  label="Timeline"
                  value={form.timeline}
                  options={timelineOptions}
                  onChange={(value) => updateField('timeline', value)}
                />
              </div>

              <label className="mt-5 grid gap-2 text-sm font-semibold text-forest">
                Message / notes
                <textarea
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  className="min-h-32 w-full resize-y rounded-xl border border-border bg-[#fbfcf8] px-4 py-3 text-base font-normal leading-7 text-foreground outline-none transition focus:border-accent"
                  placeholder="Tell us about your clinic, services, and what you want the website to do."
                />
              </label>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-forest shadow-[0_16px_38px_rgb(157_224_116_/_28%)] transition hover:-translate-y-0.5"
                >
                  Send Plan & Quote Request
                  <ArrowUpRight className="size-4" />
                </button>
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-forest/20 bg-white px-6 text-sm font-semibold text-forest transition hover:-translate-y-0.5"
                >
                  Contact MedSite
                </Link>
              </div>

              {statusMessage ? (
                <p
                  className="mt-4 rounded-2xl border border-[#dbe5d4] bg-[#f5fbef] p-4 text-sm leading-6 text-forest"
                  role="status"
                >
                  {statusMessage}
                </p>
              ) : null}
            </form>
          </div>
        </Container>
      </Section>

      <Section id="audit" className="scroll-mt-28 py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-7 lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,0.7fr)] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase text-accent">
                  Existing website audit
                </p>
                <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                  Already have a clinic website?
                </h2>
                <p className="mt-4 text-base leading-7 text-muted">
                  If you already have a website, MedSite can review what is
                  unclear, what is hurting enquiries, and whether you need a
                  redesign or only smaller fixes.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#plan-form"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] sm:px-6"
                  >
                    Request Existing Website Audit
                    <ArrowDown className="size-4" strokeWidth={2.5} />
                  </a>
                </div>
                <p className="mt-4 text-sm font-semibold text-muted">
                  Choose 'Existing website audit' in the form.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {auditChecks.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-[#e4eadf] bg-[#fbfcf8] p-4 text-sm font-semibold leading-6 text-forest"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#e5f5da]">
                      <Check className="size-3.5" strokeWidth={2.8} />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Plan & quote FAQ
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Questions before requesting a clinic website quote.
            </h2>
          </div>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_12px_34px_rgb(6_40_31_/_5%)] open:bg-[#fbfcf8] sm:p-5"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-semibold leading-6 marker:hidden">
                  <span className="flex items-start gap-3">
                    <CircleHelp
                      className="mt-0.5 size-5 shrink-0 text-accent"
                      strokeWidth={2.4}
                    />
                    {faq.question}
                  </span>
                  <ArrowDown
                    className="mt-1 size-4 shrink-0 transition-transform group-open:rotate-180"
                    strokeWidth={2.5}
                  />
                </summary>
                <p className="mt-4 max-w-4xl text-sm leading-6 text-muted">
                  {faq.answer}
                </p>
              </details>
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
                  <BadgeCheck className="size-3.5" strokeWidth={2.4} />
                  Plan before building
                </div>
                <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  Ready to plan your clinic website properly?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/74 sm:text-base sm:leading-7">
                  Share your clinic requirement and get a clear direction
                  before spending on design, follow-ups, automation, or SEO.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <a
                  href="#plan-form"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6"
                >
                  Start Your Website Plan
                  <ArrowDown className="size-4" strokeWidth={2.5} />
                </a>
                <Link
                  to="/pricing"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/24 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03] hover:bg-white/12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6"
                >
                  View Pricing
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  )
}
