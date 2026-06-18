import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeIndianRupee,
  CalendarClock,
  Check,
  CircleHelp,
  ClipboardList,
  ExternalLink,
  FileText,
  LayoutDashboard,
  SearchCheck,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react'

import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { referenceLinks } from '../lib/businessLinks'
import { site } from '../lib/site'

const costRanges = {
  launch: '₹25,000–₹35,000',
  growth: '₹40,000–₹65,000',
  automation: '₹75,000–₹1,50,000+',
} as const

const scopeLevels = [
  {
    title: 'Basic clinic website',
    cost: costRanges.launch,
    mapsTo:
      'Usually includes a mobile-first website, core clinic pages, service pages, enquiry form, WhatsApp/call actions, Google Maps, and basic SEO setup.',
    text: 'Best for clinics that need a professional public presence with a home page, service pages, doctor or clinic details, enquiry form, call button, WhatsApp, Google Maps, and basic SEO.',
    icon: Stethoscope,
  },
  {
    title: 'Appointment-focused clinic website',
    cost: costRanges.growth,
    mapsTo:
      'Usually adds appointment request forms, confirmation emails, follow-ups, reminders, review request flow, and basic lead tracking.',
    text: 'Best for clinics that need appointment request flow, follow-up emails, reminders, review request flow, FAQ sections, and simple lead tracking.',
    icon: CalendarClock,
  },
  {
    title: 'Clinic automation system',
    cost: costRanges.automation,
    mapsTo:
      'Usually adds dashboard views, staff access, enquiry or patient lead tabs, appointment status, review tracking, and optional automation.',
    text: 'Best for clinics with staff, multiple doctors, higher enquiry volume, dashboard needs, status tracking, review tracking, and optional automation.',
    icon: LayoutDashboard,
  },
]

const visualPanels = {
  costPlanning: {
    src: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=75',
    alt: 'Clinic website cost planning desk with laptop, calculator, and documents for budget decisions.',
    label: 'Cost planning',
    title: 'The right budget depends on what the website needs to handle after launch.',
  },
  clinicPlanning: {
    src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=75',
    alt: 'Healthcare workspace with digital planning tools, representing clinic website scope planning.',
    label: 'Clinic scope',
    title: 'Pages, trust, location clarity, and patient actions shape the real project scope.',
  },
  workflowPlanning: {
    src: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=75',
    alt: 'Team reviewing digital workflow on a laptop, representing appointment follow-up and automation planning.',
    label: 'Workflow layer',
    title: 'Appointment reminders, review requests, dashboards, and automation are workflow costs.',
  },
} as const

const costFactors = [
  {
    title: 'Number of pages and services',
    text: 'A clinic with five core services needs less planning than a multi-speciality clinic with many departments, doctors, and treatment pages.',
    icon: FileText,
  },
  {
    title: 'Doctor profiles and trust content',
    text: 'Doctor bios, qualifications, clinic details, real photos, FAQs, and credibility sections take more planning than a simple contact page.',
    icon: ShieldCheck,
  },
  {
    title: 'Content writing and treatment explanation',
    text: 'Patient-friendly service content is different from generic filler. Detailed treatment explanations increase content and review time.',
    icon: ClipboardList,
  },
  {
    title: 'Mobile-first design',
    text: 'Most patients check clinics on mobile, so layouts, tap targets, forms, buttons, loading speed, and responsive spacing matter.',
    icon: Smartphone,
  },
  {
    title: 'Enquiry form vs appointment request form',
    text: 'A simple enquiry form is lighter than a structured appointment request flow with confirmations, reminders, and follow-up logic.',
    icon: WhatsAppIcon,
  },
  {
    title: 'WhatsApp, call, and Google Maps actions',
    text: 'Simple click-to-WhatsApp, call, and Maps buttons are straightforward. API-level messaging or automation costs more.',
    icon: WhatsAppIcon,
  },
  {
    title: 'SEO and Google visibility foundation',
    text: 'Build-time SEO includes structure, meta details, internal links, service pages, and local clarity. Ongoing SEO is separate.',
    icon: SearchCheck,
  },
  {
    title: 'Reminders, review requests, and follow-ups',
    text: 'These are workflow features, not just design features. They usually belong in an appointment-focused or growth package.',
    icon: CalendarClock,
  },
  {
    title: 'Dashboard and automation',
    text: 'Staff login, lead tabs, appointment status, review tracking, analytics, AI voice, and automation move the project into system scope.',
    icon: LayoutDashboard,
  },
  {
    title: 'Redesign versus new website',
    text: 'Existing sites may need cleanup, migration, design correction, copy restructuring, SEO URL handling, or an existing website audit.',
    icon: Sparkles,
  },
]

const packageMapping = [
  {
    name: 'Clinic Launch Website',
    price: costRanges.launch,
    bestFor: 'Clinics that need a professional website with enquiry actions.',
    summary:
      'Usually covers clear service pages, trust content, contact form, WhatsApp/call actions, Google Maps, and basic SEO without follow-up automation.',
  },
  {
    name: 'Appointment Growth Website',
    price: costRanges.growth,
    bestFor: 'Clinics that want appointment flow and follow-up structure.',
    summary:
      'Usually covers appointment requests, follow-up emails, reminders, review request flow, and basic lead tracking.',
  },
  {
    name: 'Clinic Automation System',
    price: costRanges.automation,
    bestFor: 'Clinics with staff, multiple doctors, or higher enquiry volume.',
    summary:
      'Usually covers dashboard views, status tracking, review tracking, multi-user handling, and optional automation.',
  },
]

const includedItems = [
  'Mobile-first design',
  'Core pages',
  'Service or treatment pages',
  'Doctor or clinic profile',
  'Contact/enquiry form',
  'Call button',
  'WhatsApp button',
  'Google Maps',
  'Basic SEO setup',
  'Basic launch support',
  'Responsive layout',
  'Basic performance optimization',
]

const extraItems = [
  'Domain or hosting if not included',
  'Ongoing maintenance',
  'Content writing beyond agreed scope',
  'Professional photography',
  'Booking provider subscription',
  'WhatsApp API',
  'SMS provider',
  'Email automation provider',
  'AI calling or voice tool',
  'Dashboard/backend hosting',
  'Ongoing SEO/content work',
  'EMR/EHR, billing, prescriptions, or medical records',
]

const cheapEnough = [
  'The clinic is new',
  'The clinic only needs a professional web presence',
  'There are few services',
  'No appointment reminders or follow-ups are needed',
  'WhatsApp/call enquiry is enough',
  'The clinic wants to start small and upgrade later',
]

const cheapRisk = [
  'Poor mobile layout',
  'Unclear services',
  'No trust structure',
  'No real enquiry path',
  'Weak forms',
  'No Google Maps or location clarity',
  'No basic SEO structure',
  'No ownership clarity',
  'No upgrade path',
  'No support after launch',
]

const officialReferences = [
  {
    label: 'Google Business Profile local ranking guidance',
    href: referenceLinks.googleBusinessProfileLocalRanking,
  },
  {
    label: 'Google Business Profile review guidance',
    href: referenceLinks.googleBusinessProfileReviews,
  },
  {
    label: 'Google SEO Starter Guide',
    href: referenceLinks.googleSeoStarterGuide,
  },
  {
    label: 'WhatsApp Business Platform pricing',
    href: referenceLinks.whatsappBusinessPricing,
  },
]

const faqs = [
  {
    question: 'How much does a clinic or doctor website cost in India?',
    answer:
      `A practical MedSite-style clinic website usually falls into three ranges: ${costRanges.launch} for a professional launch website, ${costRanges.growth} for an appointment-focused website, and ${costRanges.automation} for clinic automation systems. A single-doctor website usually costs less than a multi-doctor or multi-speciality clinic website because the page structure, doctor profiles, service depth, and appointment flow are simpler.`,
  },
  {
    question: 'What affects clinic website pricing and package scope the most?',
    answer:
      'The biggest cost drivers are number of service pages, doctor profiles, content depth, mobile-first design, enquiry or appointment forms, basic SEO setup, Google Maps, WhatsApp/call actions, follow-ups, review request flow, dashboards, and third-party integrations.',
  },
  {
    question: 'What is usually included in a basic clinic website package?',
    answer:
      'A basic professional clinic website usually includes core pages, mobile-first design, service or treatment pages, doctor or clinic profile, enquiry form, WhatsApp/call buttons, Google Maps, basic SEO setup, responsive layout, basic performance optimization, and launch support.',
  },
  {
    question: 'How much do booking forms, WhatsApp, reminders, and review flows change the cost?',
    answer:
      'A basic enquiry form and simple click-to-WhatsApp button can fit inside normal website scope. A structured appointment request form with confirmations, follow-up emails, appointment reminders, Google review request flow, WhatsApp API automation, SMS, or lead tracking usually moves the project into an appointment-focused or automation range.',
  },
  {
    question: 'Does clinic website cost include SEO, Google Maps, or Google Business Profile?',
    answer:
      'Google Maps is commonly included on the contact or location section. Basic SEO setup can be included at build time through page titles, meta descriptions, headings, internal links, service pages, and local clarity. Google Business Profile setup or optimization may be included or separately scoped depending on the project; ongoing SEO is usually separate.',
  },
  {
    question: 'Which costs are one-time, monthly, annual, or third-party?',
    answer:
      'The website build is usually a one-time cost. Monthly or annual costs may come from domain renewal, hosting, maintenance, SEO retainers, booking tools, SMS, email tools, WhatsApp API, backend hosting, AI voice/calling providers, or other usage-based services. Domain and hosting should always be clarified before finalizing the project.',
  },
  {
    question: 'Should I choose a cheap website, appointment website, or automation system?',
    answer:
      'A cheap or basic clinic website may be enough for a small new clinic that only needs a trustworthy online presence. Choose an appointment-focused website when you need booking requests, reminders, follow-ups, and review collection. Choose an automation system when staff, multiple doctors, higher enquiry volume, lead tabs, dashboard views, or appointment status tracking are needed.',
  },
  {
    question: 'Do you guarantee rankings, traffic, enquiries, or appointments?',
    answer:
      'No. MedSite does not guarantee Google rankings, traffic, appointment volume, leads, or AI recommendations. The goal is to build a clear, trustworthy website foundation and enquiry path.',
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

  link.href = `${window.location.origin}${path}`
}

function PrimaryCta() {
  return (
    <Link
      to={site.planQuotePath}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest shadow-[0_14px_34px_rgb(168_231_127_/_24%)] transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-6"
    >
      Get Clinic Website Plan & Quote
      <ArrowUpRight className="size-4" strokeWidth={2.5} />
    </Link>
  )
}

function PricingCta() {
  return (
    <Link
      to="/pricing"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-forest/30 bg-white px-5 py-3 text-sm font-semibold text-forest transition-transform hover:scale-[1.03] hover:bg-[#f4faf0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-6"
    >
      View Pricing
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
    <div className="max-w-4xl">
      <p className="text-sm font-semibold uppercase text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold leading-tight text-forest sm:text-4xl lg:text-5xl">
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
      className={`overflow-hidden rounded-[24px] border border-[#dbe5d4] bg-white shadow-[0_22px_70px_rgb(6_40_31_/_8%)] ${className}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]">
        <img
          src={image.src}
          alt={image.alt}
          className="size-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent_0%,rgb(0_31_24_/_0.84)_100%)] p-4 text-white sm:p-5">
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

function CostBandsVisual() {
  return (
    <figure
      role="img"
      aria-label={`Clinic website cost bands in India showing ${costRanges.launch} basic clinic website, ${costRanges.growth} appointment-focused clinic website, and ${costRanges.automation} clinic automation system ranges.`}
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        clinic-website-cost-bands-india
      </p>
      <div className="mt-5 grid gap-3">
        {scopeLevels.map((level, index) => (
          <div
            key={level.title}
            className="grid gap-3 rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] p-4 sm:grid-cols-[auto_1fr_auto] sm:items-center"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
              {index + 1}
            </span>
            <div>
              <p className="text-sm font-semibold text-forest">{level.title}</p>
              <p className="mt-1 text-xs leading-5 text-muted">{level.cost}</p>
            </div>
            <p className="text-2xl font-bold leading-none text-forest">
              {index === 0
                ? costRanges.launch
                : index === 1
                  ? costRanges.growth
                  : costRanges.automation}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-2xl bg-[linear-gradient(135deg,#e5f5da_0%,#ffffff_100%)] p-4">
        <p className="text-sm font-semibold text-forest">
          Cost follows scope: pages, trust, enquiry flow, follow-ups,
          dashboards, and integrations.
        </p>
      </div>
    </figure>
  )
}

function CostFactorsDiagram() {
  return (
    <figure
      role="img"
      aria-label="Clinic website cost factors including page count, doctor profiles, service pages, appointment forms, SEO, Google Maps, WhatsApp, reminders, and dashboards."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)]"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        clinic-website-cost-factors-MedSite
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {[
          ['Pages', 'service depth'],
          ['Trust', 'doctor context'],
          ['Actions', 'form + WhatsApp'],
          ['Visibility', 'SEO basics'],
          ['Workflow', 'reminders + reviews'],
          ['System', 'dashboard + automation'],
        ].map(([title, text]) => (
          <div key={title} className="rounded-2xl bg-[#f4faf0] p-4">
            <p className="text-base font-semibold text-forest">{title}</p>
            <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
          </div>
        ))}
      </div>
    </figure>
  )
}

function CostTypeVisual() {
  return (
    <figure
      role="img"
      aria-label="Visual comparison of a clinic website, appointment workflow, and clinic software scope."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)]"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        website-vs-appointment-system-vs-clinic-software
      </p>
      <div className="mt-5 grid gap-3">
        {[
          ['Website', 'Explains services and captures enquiry'],
          ['Appointment workflow', 'Confirms, reminds, follows up'],
          ['Clinic software', 'Records, billing, prescriptions, operations'],
        ].map(([title, text], index) => (
          <div
            key={title}
            className="grid grid-cols-[auto_1fr] gap-3 rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] p-4"
          >
            <span className="grid size-10 place-items-center rounded-full bg-primary/80 text-sm font-bold text-forest">
              {index + 1}
            </span>
            <div>
              <p className="font-semibold text-forest">{title}</p>
              <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </figure>
  )
}

function OneTimeVsMonthlyVisual() {
  return (
    <figure
      role="img"
      aria-label="Breakdown of one-time clinic website build costs and recurring costs such as domain, hosting, maintenance, booking tools, SMS, WhatsApp API, and automation providers."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)]"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        clinic-website-one-time-vs-monthly-costs
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-[#f4faf0] p-4">
          <p className="text-lg font-semibold">One-time</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            Design, development, page setup, form setup, basic SEO setup, and
            launch support.
          </p>
        </div>
        <div className="rounded-2xl bg-[#fbfcf8] p-4">
          <p className="text-lg font-semibold">Recurring</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            Domain, hosting, maintenance, booking tools, SMS, email tools,
            WhatsApp API, and automation providers.
          </p>
        </div>
      </div>
    </figure>
  )
}

export function ClinicWebsiteCostIndiaPage() {
  useEffect(() => {
    document.title = 'Clinic Website Cost in India | Pricing, Packages & Scope | MedSite'
    setMetaTag(
      'description',
      `Learn clinic website cost in India, what affects pricing, and how MedSite's ${costRanges.launch}, ${costRanges.growth}, and ${costRanges.automation} scope ranges map to basic websites, appointment flows, and automation systems.`,
    )
    setMetaTag('og:title', 'Clinic Website Cost in India', 'property')
    setMetaTag(
      'og:description',
      'Understand clinic website pricing, package scope, one-time vs monthly costs, booking forms, SEO basics, WhatsApp, Google Maps, and automation costs.',
      'property',
    )
    setCanonical('/clinic-website-cost-india')
  }, [])

  return (
    <div className="overflow-hidden bg-[#f6f9f2] text-forest">
      <Section className="relative border-t border-border pb-12 pt-14 sm:pb-16 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 opacity-[0.34] [background-image:radial-gradient(circle_at_14%_18%,rgb(255_255_255_/_0.72),transparent_24%),linear-gradient(120deg,transparent_0%,rgb(6_40_31_/_0.035)_30%,transparent_54%)] [background-size:760px_520px,620px_500px]" />
        <Container className="relative max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.52fr)] lg:items-center">
            <div className="max-w-4xl min-w-0">
              <p className="text-sm font-semibold uppercase text-accent">
                Clinic website cost India
              </p>
              <h1 className="mt-4 text-[clamp(2.25rem,7vw,4.8rem)] font-bold leading-[0.98]">
                Clinic Website Cost in India: Pricing, Packages, and What
                Affects Scope
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                Clinic website prices in India vary because every clinic does
                not need the same website. A one-doctor clinic may only need
                clear service pages, WhatsApp, call actions, enquiry form,
                Google Maps, and basic SEO. A growing clinic may need
                appointment requests, reminders, review flow, lead tracking, or
                a dashboard.
              </p>
              <div className="mt-5 rounded-[24px] border border-[#dbe5d4] bg-white/84 p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
                <p className="text-sm font-semibold uppercase text-accent">
                  Direct answer
                </p>
                <p className="mt-3 text-base leading-7 text-muted">
                  Clinic website cost in India usually depends on scope. At
                  MedSite-style clinic websites usually fall into practical
                  scope ranges: a focused launch website may sit around{' '}
                  <span className="font-semibold text-forest">
                    {costRanges.launch}
                  </span>
                  , an appointment-focused website around{' '}
                  <span className="font-semibold text-forest">
                    {costRanges.growth}
                  </span>
                  , and a clinic automation system around{' '}
                  <span className="font-semibold text-forest">
                    {costRanges.automation}
                  </span>
                  . The right budget depends on pages, service depth,
                  appointment flow, follow-ups, SEO needs, integrations, and
                  whether you need a dashboard.
                </p>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta />
                <PricingCta />
              </div>
              <p className="mt-4 text-sm font-semibold text-forest">
                Transparent scope - No fake ranking promises - No guaranteed
                appointment claims
              </p>
            </div>
            <div className="grid gap-5">
              <CostBandsVisual />
              <VisualPanel image={visualPanels.costPlanning} />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.48fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Cost clarity"
                title="How much does a clinic website cost in India?"
                text="There is no single universal price because a clinic website can be a simple presence site, an appointment-focused website, or a lightweight clinic automation system."
              />
              <div className="mt-6 grid gap-4 text-base leading-7 text-muted">
                <p>
                  Low-cost templates and subscription websites exist, and some
                  clinics only need a basic starting point. Custom agency builds
                  can cost much more when they include deeper content,
                  integrations, or operational systems. The honest answer is
                  less about page count and more about what the website must
                  help patients do.
                </p>
                <p>
                  Instead of asking only "how many pages?", clinics should ask
                  "what does the website need to help patients do?" A basic
                  presence site should build patient trust, explain services,
                  work well on mobile, capture enquiries, and make call,
                  WhatsApp, and location actions easy. An appointment-focused
                  website adds appointment request flow, follow-ups, and review
                  request structure. A dashboard or automation system costs more
                  because it behaves like a simple operations layer behind the
                  website.
                </p>
              </div>
              <Link
                to={site.planQuotePath}
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest shadow-[0_14px_34px_rgb(168_231_127_/_22%)] transition-transform hover:scale-[1.03]"
              >
                Get Clinic Website Plan & Quote
                <ArrowRight className="size-4" strokeWidth={2.5} />
              </Link>
            </div>
            <div className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)]">
              <BadgeIndianRupee className="size-8 text-accent" strokeWidth={2.3} />
              <h2 className="mt-4 text-2xl font-semibold leading-tight">
                The buying question
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                  A doctor website cost or medical website cost in India should
                  not be judged only by a cheap headline number. A useful quote
                  should clarify pages, content, mobile actions, enquiry capture,
                  basic SEO, support, ownership, third-party costs, and what is
                  excluded. If the website is centered on one doctor's profile,
                  use the{' '}
                  <Link
                    to="/doctor-website-design"
                    className="font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    doctor website design
                  </Link>{' '}
                  guide with this cost page.
                </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <SectionIntro
            eyebrow="Why prices differ"
            title="Why clinic website pricing varies so much"
            text="Some clinic websites are only brochure-style pages. Others include appointment flow, follow-up systems, review requests, tracking, or dashboards."
          />
          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            {[
              {
                title: 'Page count is only one part of the cost',
                text: (
                  <>
                    More service pages, treatment pages, doctor profiles, FAQs,
                    and location/contact sections increase planning, design, and
                    content work. That is why a proper{' '}
                    <Link
                      to="/clinic-website-design"
                      className="font-semibold text-forest underline-offset-4 hover:underline"
                    >
                      clinic website design
                    </Link>{' '}
                    quote should explain page structure, not just say "5
                    pages". Use the{' '}
                    <Link
                      to="/what-should-a-clinic-website-include"
                      className="font-semibold text-forest underline-offset-4 hover:underline"
                    >
                      clinic website checklist
                    </Link>{' '}
                    first if you are still deciding what the site needs. For
                    service-page depth, use the{' '}
                    <Link
                      to="/treatment-pages-for-clinic-seo"
                      className="font-semibold text-forest underline-offset-4 hover:underline"
                    >
                      treatment pages for clinic SEO
                    </Link>{' '}
                    guide.
                  </>
                ),
              },
              {
                title: 'Workflow changes the price',
                text: (
                  <>
                    A simple enquiry form is different from appointment request
                    logic, confirmation emails, reminders, review request
                    systems, dashboard views, and staff logins. Workflow work is
                    what makes an{' '}
                    <Link
                      to="/appointment-focused-clinic-websites"
                      className="font-semibold text-forest underline-offset-4 hover:underline"
                    >
                      appointment-focused clinic website
                    </Link>{' '}
                    more valuable than a brochure site.
                  </>
                ),
              },
              {
                title: 'Custom design and mobile experience matter',
                text: (
                  <>
                    Clinic owners should not pay only for visual polish. The
                    website should work on mobile and make call, WhatsApp, map,
                    and appointment actions easy. Basic{' '}
                    <Link
                      to="/clinic-website-seo"
                      className="font-semibold text-forest underline-offset-4 hover:underline"
                    >
                      clinic website SEO foundation
                    </Link>{' '}
                    should also be planned at launch.
                  </>
                ),
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_16px_48px_rgb(6_40_31_/_6%)]"
              >
                <h3 className="text-xl font-semibold leading-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro
              eyebrow="Scope levels"
              title="Three practical budget levels clinics should understand"
              text="These are educational scope bands, not three separate doorway pages. They help you decide whether your clinic needs a basic website, an appointment-focused website, or a clinic automation system."
            />
            <PricingCta />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {scopeLevels.map((level) => {
              const Icon = level.icon
              return (
                <article
                  key={level.title}
                  className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-[#e5f5da] text-forest">
                    <Icon className="size-5" strokeWidth={2.4} />
                  </span>
                  <p className="mt-4 text-sm font-semibold uppercase text-accent">
                    {level.cost}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold leading-tight">
                    {level.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{level.text}</p>
                  <p className="mt-4 rounded-2xl bg-[#f4faf0] p-4 text-sm font-semibold leading-6 text-forest">
                    {level.mapsTo}
                  </p>
                </article>
              )
            })}
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.72fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Cost factors"
                title="What affects clinic website cost?"
                text="Clinic website development cost changes when the website has to handle more content, trust, appointment flow, local visibility, or clinic operations."
              />
              <div className="mt-6 grid gap-4 text-base leading-7 text-muted">
                <p>
                  Specialty examples are only examples inside this page: dental
                  clinics may need treatment pages, eye care clinics may need
                  doctor profile clarity, physiotherapy clinics may need pages
                  around pain areas, dermatology clinics need careful treatment
                  explanations, and multi-speciality clinics may need department
                  structure.
                </p>
                <p>
                  Existing website redesign cost can also change if the old site
                  needs migration, content cleanup, mobile correction, or SEO URL
                  handling.{' '}
                  <Link
                    to={site.auditOptionPath}
                    className="font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    Need an Existing Website Audit?
                  </Link>{' '}
                  or read the{' '}
                  <Link
                    to="/clinic-website-redesign"
                    className="font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    clinic website redesign guide
                  </Link>
                  .
                </p>
              </div>
              <div className="mt-6">
                <CostFactorsDiagram />
              </div>
              <VisualPanel image={visualPanels.clinicPlanning} className="mt-5" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {costFactors.map((factor) => {
                const Icon = factor.icon
                return (
                  <article
                    key={factor.title}
                    className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
                  >
                    <Icon className="size-5 text-accent" strokeWidth={2.4} />
                    <h3 className="mt-3 text-lg font-semibold leading-tight">
                      {factor.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {factor.text}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <SectionIntro
            eyebrow="Tradeoffs"
            title="Cheap clinic website vs proper clinic website"
            text="A lower-cost website is not automatically wrong. The risk starts when the clinic expects trust, mobile actions, SEO structure, enquiry flow, and future upgrades from a site that was never scoped for those jobs."
          />
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            <article className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
              <h3 className="text-2xl font-semibold leading-tight">
                When a cheaper website may be enough
              </h3>
              <div className="mt-4 grid gap-2">
                {cheapEnough.map((item) => (
                  <p key={item} className="flex gap-3 text-sm leading-6 text-muted">
                    <Check className="mt-1 size-4 shrink-0 text-accent" />
                    {item}
                  </p>
                ))}
              </div>
            </article>
            <article className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
              <h3 className="text-2xl font-semibold leading-tight">
                When cheap becomes risky
              </h3>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {cheapRisk.map((item) => (
                  <p key={item} className="flex gap-3 text-sm leading-6 text-muted">
                    <X className="mt-1 size-4 shrink-0 text-[#d86443]" />
                    {item}
                  </p>
                ))}
              </div>
            </article>
          </div>
          <div className="mt-5 rounded-[24px] border border-[#dbe5d4] bg-[#fbfcf8] p-5">
            <h3 className="text-xl font-semibold leading-tight">
              What clinics often regret leaving out
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              The most common regrets are weak doctor profile content, unclear
              treatment explanations, hidden phone or WhatsApp actions, missing
              Google Maps, no service-page structure, no support after launch,
              and no upgrade path when enquiries start increasing.
            </p>
            <Link
              to={site.planQuotePath}
              className="mt-4 inline-flex text-sm font-semibold text-forest underline-offset-4 hover:underline"
            >
              Get the right scope before choosing a cheap clinic website
            </Link>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.48fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Cost categories"
                title="Website cost vs appointment system vs clinic software cost"
                text="A website, appointment workflow, and clinic software are not the same thing. Comparing them as one cost creates confusion."
              />
              <div className="mt-6 grid gap-4 text-base leading-7 text-muted">
                <p>
                  A clinic website explains the clinic, services, doctor or
                  clinic profile, contact details, forms, WhatsApp/call buttons,
                  Google Maps, and basic SEO. An appointment workflow adds
                  request forms, confirmation emails, reminders, follow-ups,
                  review requests, and lead tracking.
                </p>
                <p>
                  Clinic software is different. EMR/EHR, billing,
                  prescriptions, medical records, inventory, insurance
                  workflows, and advanced patient-data workflows belong in
                  clinic software or separately scoped systems. MedSite builds
                  clinic websites and lightweight appointment/enquiry systems.
                  For a deeper channel comparison, see{' '}
                  <Link
                    to="/clinic-website-vs-platforms"
                    className="font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    clinic website vs platforms
                  </Link>
                  .
                </p>
              </div>
            </div>
            <div className="grid gap-5">
              <CostTypeVisual />
              <VisualPanel image={visualPanels.workflowPlanning} />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.72fr)] lg:items-start">
            <OneTimeVsMonthlyVisual />
            <div>
              <SectionIntro
                eyebrow="Recurring costs"
                title="One-time costs, monthly costs, and third-party costs"
                text="Some clinic website costs are one-time. Others can be annual, monthly, or usage-based depending on providers."
              />
              <div className="mt-6 grid gap-4 text-base leading-7 text-muted">
                <p>
                  One-time build cost usually covers website design,
                  development, page setup, form setup, basic SEO setup, and
                  launch support. Annual or monthly costs may include domain
                  renewal, hosting, maintenance, content updates, an SEO retainer
                  if chosen, or booking tools if chosen.
                </p>
                <p>
                  Third-party tools that may cost extra include WhatsApp API,
                  SMS providers, email automation tools, booking providers, AI
                  voice/calling providers, analytics, backend providers, or
                  premium assets. Simple WhatsApp click-to-chat is different
                  from WhatsApp Business Platform automation. Google Business
                  Profile itself is free on Google, but setup or alignment work
                  is a service cost. Review request flows should be genuine and
                  policy-compliant.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro
              eyebrow="MedSite mapping"
              title="How MedSite's packages map to clinic website cost"
              text="This is a short fit-based summary. For the full package cards, inclusions, exclusions, and comparison table, use the pricing page."
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <PrimaryCta />
              <PricingCta />
            </div>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {packageMapping.map((item) => (
              <article
                key={item.name}
                className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]"
              >
                <p className="text-sm font-semibold uppercase text-accent">
                  {item.price}
                </p>
                <h3 className="mt-2 text-2xl font-semibold leading-tight">
                  {item.name}
                </h3>
                <p className="mt-3 text-sm font-semibold leading-6 text-forest">
                  {item.bestFor}
                </p>
                <p className="mt-3 text-sm leading-6 text-muted">{item.summary}</p>
                <Link
                  to="/pricing"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest underline-offset-4 hover:underline"
                >
                  See full pricing
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-5 rounded-[24px] border border-[#dbe5d4] bg-[#fbfcf8] p-5">
            <p className="text-sm leading-6 text-muted">
              A clinic can start smaller and upgrade later when the foundation
              is planned well. The cost question is not "what is the cheapest
              doctor website package India can offer?" It is "what should this
              clinic website help patients do now, and what can wait?"
            </p>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <SectionIntro
            eyebrow="Scope boundary"
            title="What is usually included and not included in clinic website cost?"
            text="A transparent clinic website quote should make inclusions and separately scoped costs easy to understand before work starts."
          />
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            <article className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
              <h3 className="text-2xl font-semibold leading-tight">
                Included in most professional projects
              </h3>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {includedItems.map((item, index) => (
                  <p
                    key={`cost-included-${index}-${item}`}
                    className="flex gap-3 text-sm leading-6 text-muted"
                  >
                    <Check className="mt-1 size-4 shrink-0 text-accent" />
                    {item}
                  </p>
                ))}
              </div>
            </article>
            <article className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
              <h3 className="text-2xl font-semibold leading-tight">
                May cost extra or require separate scope
              </h3>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {extraItems.map((item, index) => (
                  <p
                    key={`cost-extra-${index}-${item}`}
                    className="flex gap-3 text-sm leading-6 text-muted"
                  >
                    <X className="mt-1 size-4 shrink-0 text-[#d86443]" />
                    {item}
                  </p>
                ))}
              </div>
            </article>
          </div>
          <div className="mt-5 rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]">
            <p className="text-sm leading-6 text-muted">
              MedSite does not guarantee rankings, traffic, enquiries,
              appointments, leads, or AI recommendations. Final scope depends on
              clinic requirements, pages, content depth, tools, support, and
              integrations. This is not a hospital management system and does
              not include medical records, billing, prescriptions, EHR, EMR, or
              sensitive patient health-data workflows unless separately scoped.
            </p>
            <Link
              to="/founder"
              className="mt-4 inline-flex text-sm font-semibold text-forest underline-offset-4 hover:underline"
            >
              Meet the founder behind MedSite
            </Link>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-7 max-w-4xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Official references
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Useful external references for cost decisions
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              These official references support specific points around Google
              visibility, reviews, SEO basics, and WhatsApp API pricing. They
              are included for clarity, not as ranking promises.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {officialReferences.map((reference) => (
              <a
                key={reference.href}
                href={reference.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-[#dbe5d4] bg-white px-4 py-3 text-sm font-semibold text-forest shadow-[0_12px_34px_rgb(6_40_31_/_5%)] hover:bg-[#f4faf0]"
              >
                {reference.label}
                <ExternalLink className="size-4 shrink-0" strokeWidth={2.4} />
              </a>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Clinic website cost FAQs
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Questions clinics ask before budgeting.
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
                  <Sparkles className="size-3.5" strokeWidth={2.4} />
                  Scope before spend
                </div>
                <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  Get the right clinic website scope before spending
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/74 sm:text-base sm:leading-7">
                  Tell MedSite your clinic type, current website status,
                  number of services, preferred enquiry method, and budget
                  range. You will get a clear recommendation for whether a
                  launch website in the {costRanges.launch} range, an
                  appointment-focused website in the {costRanges.growth} range,
                  or an automation system in the {costRanges.automation} range
                  makes sense.
                </p>
                <Link
                  to={site.auditOptionPath}
                  className="mt-4 inline-flex text-sm font-semibold text-white underline-offset-4 hover:underline"
                >
                  Already have a website? Need an Existing Website Audit?
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <Link
                  to={site.planQuotePath}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest transition-transform hover:scale-[1.03] sm:px-6"
                >
                  Get Clinic Website Plan & Quote
                  <ArrowUpRight className="size-4" strokeWidth={2.5} />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/28 bg-white px-5 py-3 text-sm font-semibold text-forest transition-transform hover:scale-[1.03] hover:bg-[#f4faf0] sm:px-6"
                >
                  View Pricing
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/22 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03] sm:px-6"
                >
                  Contact MedSite
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  )
}
