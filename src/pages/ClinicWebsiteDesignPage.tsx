import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  CircleHelp,
  ClipboardList,
  FileQuestion,
  FileText,
  LayoutDashboard,
  MailCheck,
  MousePointerClick,
  Phone,
  SearchCheck,
  ShieldCheck,
  Smartphone,
  Stethoscope,
} from 'lucide-react'

import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { pricingAmounts } from '../lib/pricing'
import { site } from '../lib/site'

const patientFlow = [
  'Google search or referral',
  'Clinic website',
  'Service clarity',
  'Doctor trust',
  'WhatsApp, call, or form',
  'Follow-up',
]

const essentials = [
  {
    title: 'Homepage essentials',
    text: 'The homepage should explain who the clinic helps, what services are available, where the clinic is located, and the clearest next step. It should not try to carry every treatment detail on one long generic page.',
    icon: FileText,
  },
  {
    title: 'Doctor profile and clinic trust',
    text: 'A useful doctor or clinic profile should include credible qualifications, experience context, clinic details, photos where appropriate, timings, and reassurance. It should help patients understand why they can trust the clinic before they click a CTA.',
    icon: ShieldCheck,
  },
  {
    title: 'Service and treatment pages',
    text: 'Service pages help patients compare symptoms, treatments, first-visit expectations, FAQs, and next steps. They also give Google a clearer picture of what the clinic actually provides.',
    icon: ClipboardList,
  },
  {
    title: 'WhatsApp, call, form, booking, and map actions',
    text: 'Patients should not hunt for contact options. Mobile-first action paths should make call, WhatsApp, appointment request, enquiry form, and Google Maps easy to find at the right moments.',
    icon: WhatsAppIcon,
  },
  {
    title: 'Basic SEO and visibility foundations',
    text: 'A clinic website needs clean page titles, descriptive headings, local details, service structure, image descriptions, internal links, and a consistent Google Business Profile connection.',
    icon: SearchCheck,
  },
]

const packages = [
  {
    name: 'Clinic Launch Website',
    price: pricingAmounts.clinicLaunch,
    fit: 'Best for doctors and clinics that need a complete professional website and clear enquiry actions.',
    scope:
      'A focused launch structure with up to 10 pages, homepage, service pages, doctor profile, contact page, enquiry form, WhatsApp/call actions, Google Maps, basic SEO setup, 10-day delivery, and 15 days support.',
    notFor:
      'Not meant for follow-up automation, appointment reminder systems, dashboards, or voice calling assistant workflows.',
  },
  {
    name: 'Appointment Growth Website',
    price: pricingAmounts.appointmentGrowth,
    fit: 'Best for clinics that want a stronger enquiry and follow-up flow after the first website visit.',
    scope:
      'Adds up to 15 pages, dedicated treatment pages, appointment request form, auto-confirmation email, follow-up emails, appointment reminder email setup, Google review collection flow, FAQ sections, basic lead tracking, and 20 days support.',
    notFor:
      'Not a full CRM, multi-user dashboard, WhatsApp API automation, monthly SEO retainer, or AI voice calling assistant unless separately scoped.',
  },
  {
    name: 'Clinic Automation System',
    price: pricingAmounts.clinicAutomation,
    fit: 'Best for clinics with staff, multiple doctors, or higher enquiry volume that need a lightweight system behind the website.',
    scope:
      'Adds up to 20 pages, multi-user dashboard, admin/staff login, enquiry and patient lead tabs, appointment status tracking, follow-up status, review tracking, reminder workflow setup, analytics, optional AI voice/calling assistant integration, and 30 days support.',
    notFor:
      'Not a hospital management system and not a medical records, billing, prescription, EHR, or EMR workflow unless separately scoped.',
  },
]

const platformRows = [
  {
    channel: 'Google Business Profile',
    helpsWith: 'Discovery, Maps visibility, reviews, hours, address, and quick local trust.',
    limits:
      'It does not replace detailed service pages, doctor profiles, structured FAQs, or a controlled enquiry flow.',
  },
  {
    channel: 'Practo or directory platforms',
    helpsWith:
      'Profile exposure, marketplace-style discovery, and platform booking tools where patients already search.',
    limits:
      'The clinic does not fully control the page structure, service depth, brand presentation, or follow-up system.',
  },
  {
    channel: 'Instagram',
    helpsWith:
      'Updates, social proof, educational posts, clinic atmosphere, and informal discovery.',
    limits:
      'It is not built for structured treatment pages, local SEO, searchable FAQs, or complete appointment workflows.',
  },
  {
    channel: 'Clinic website',
    helpsWith:
      'Owned service detail, doctor trust, local landing structure, CTA placement, enquiry forms, and upgradeable follow-up systems.',
    limits:
      'It works best when connected with GBP, maps, reviews, selected platforms, and real clinic operations.',
  },
]

const actionPrinciples = [
  {
    title: 'Service clarity',
    text: 'Patients should quickly know whether the clinic handles their concern. This means services need plain names, supporting details, FAQs, and a path from symptoms or treatment intent to the right page.',
    icon: FileQuestion,
  },
  {
    title: 'Doctor and clinic trust',
    text: 'Trust should appear before the final action, not after it. A stronger clinic website makes credentials, care approach, experience context, location, and reassurance visible in the decision path.',
    icon: BadgeCheck,
  },
  {
    title: 'Mobile-first browsing',
    text: 'Most clinic website visits happen in moments of urgency or comparison. Buttons, text sizes, maps, service cards, and forms need to be readable and easy to use on phones.',
    icon: Smartphone,
  },
  {
    title: 'Enquiry and follow-up flow',
    text: 'The website should make the next step clear, then support the clinic with email notifications, follow-up emails, review requests, and lead tracking when those workflows are part of scope.',
    icon: MailCheck,
  },
  {
    title: 'Optional dashboards and automation',
    text: 'A dashboard or automation layer is useful only when the clinic has enough enquiry volume or staff workflow to justify it. MedSite scopes this separately instead of pretending every clinic needs software.',
    icon: LayoutDashboard,
  },
]

const specialtyExamples = [
  {
    title: 'Dental clinic example',
    text: 'A dental clinic may need pages for cleaning, implants, braces, root canal treatment, smile design, and emergency dental care. The design should make procedures understandable without overwhelming patients.',
  },
  {
    title: 'Eye care clinic example',
    text: 'An eye care clinic may need service pages for consultation, cataract, retina, LASIK, contact lenses, and child eye care, with strong doctor trust, equipment context, and appointment actions.',
  },
  {
    title: 'Physiotherapy clinic example',
    text: 'A physiotherapy clinic often needs pages around pain areas, rehabilitation, sports injury, posture, recovery expectations, and visit frequency, with WhatsApp and call actions close to service explanations.',
  },
  {
    title: 'Dermatology clinic example',
    text: 'A dermatology clinic may need structured pages for acne, hair, skin treatments, cosmetic procedures, and consultation guidance, with careful wording and no unrealistic treatment promises.',
  },
  {
    title: 'Multi-speciality clinic example',
    text: 'A multi-speciality clinic needs cleaner navigation by department, doctor, and service category. It may also need filtering, lead routing, and staff workflows if enquiries come from many services.',
  },
]

const visualPanels = {
  reception: {
    src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=75',
    alt: 'Modern clinic reception area showing the kind of real-world environment a clinic website should represent clearly.',
    label: 'Real clinic context',
    title: 'The website should make the clinic feel clear before the visit.',
  },
  patientAction: {
    src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=75',
    alt: 'Healthcare professional using a digital device, representing online enquiry and appointment workflows for clinics.',
    label: 'Patient action flow',
    title: 'The page should guide patients from intent to call, WhatsApp, form, or directions.',
  },
  serviceRoom: {
    src: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=75',
    alt: 'Clean clinic treatment room showing why service pages need practical detail and expectation-setting.',
    label: 'Service depth',
    title: 'Each important service needs enough context for patients to decide what to do next.',
  },
}

const faqs = [
  {
    question: 'What should a clinic website include?',
    answer:
      'A strong clinic website should clearly show services, doctor or clinic trust details, timings, contact information, Google Maps, and one obvious next step such as call, WhatsApp, or an appointment/enquiry form.',
  },
  {
    question: 'How much does a clinic website cost in India?',
    answer:
      'Cost depends on pages, writing scope, feature depth, and whether you need only a website or a more complete appointment-follow-up system. MedSite uses transparent packages instead of pretending there is one universal market price.',
  },
  {
    question: 'Do doctors need a website if they already have Google Business Profile?',
    answer:
      'Usually, yes. A Business Profile helps people discover you in Search and Maps, but your website gives you more control over service pages, doctor details, FAQs, trust content, and enquiry flow.',
  },
  {
    question: 'Can WhatsApp and call buttons be added to a clinic website?',
    answer:
      'Yes. For clinics in India, WhatsApp and click-to-call actions are often essential mobile actions, especially when the goal is enquiries and appointment requests rather than a complex portal.',
  },
  {
    question: 'Can appointment reminders and review requests be added?',
    answer:
      'Yes, depending on package and scope. Reminder emails, follow-up emails, and Google review request flows can be added when the clinic needs more than a basic website.',
  },
  {
    question: 'How many pages does a clinic website need?',
    answer:
      'For many clinics, a practical starting point is a homepage, about or doctor page, focused service pages, contact page, and supporting FAQ content. More pages become useful when the clinic offers multiple treatments, doctors, or locations.',
  },
  {
    question: 'Do you build websites for dental, eye care, physiotherapy, dermatology, and multi-speciality clinics?',
    answer:
      'Yes. Those are handled as tailored examples within a solid main website structure, not as thin copy-paste specialty pages. The core system stays the same: services, trust, visibility, and patient action.',
  },
  {
    question: 'Do you guarantee Google rankings or appointments?',
    answer:
      'No. No credible provider should guarantee either. The website can improve clarity, trust, usability, and discoverability foundations, but rankings and appointments depend on many factors outside the website build.',
  },
  {
    question: 'What is the difference between a clinic website and an appointment system?',
    answer:
      'A clinic website explains the clinic and captures enquiries or requests. An appointment system adds workflow logic such as reminders, status tracking, follow-ups, review requests, and sometimes dashboard access.',
  },
  {
    question: 'Can I start with a basic website and upgrade later?',
    answer:
      'Yes. A clinic can start with a focused website and later add more service pages, appointment growth features, review flows, dashboards, or automation when the clinic is ready.',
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

function SecondaryCta() {
  return (
    <Link
      to="/pricing"
      className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-forest/30 bg-white px-5 py-3 text-center text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto sm:px-6"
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
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-bold leading-tight text-forest sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text ? (
        <p className="mt-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
          {text}
        </p>
      ) : null}
    </div>
  )
}

function HeroMockup() {
  return (
    <figure
      role="img"
      aria-label="Responsive clinic website mockup with doctor profile, service pages, WhatsApp CTA, call button, and appointment request button."
      className="w-full max-w-xl justify-self-center rounded-[28px] border border-[#dbe5d4] bg-white p-3 shadow-[0_28px_90px_rgb(6_40_31_/_12%)] lg:max-w-none"
    >
      <div className="rounded-[24px] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-4 text-white sm:p-5">
        <div className="overflow-hidden rounded-[20px] border border-white/12 bg-white text-forest">
          <div className="flex h-9 items-center gap-2 border-b border-border bg-[#f6f7f4] px-4">
            <span className="size-2.5 rounded-full bg-[#ff7b45]" />
            <span className="size-2.5 rounded-full bg-[#f2bc4a]" />
            <span className="size-2.5 rounded-full bg-[#4db985]" />
            <span className="ml-auto text-xs font-semibold text-muted">
              Clinic website UI
            </span>
          </div>
          <div className="grid gap-5 p-4 sm:grid-cols-[0.95fr_0.75fr] sm:p-5">
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-[#0d477c]">
                <Stethoscope className="size-4" />
                Your Clinic
              </div>
              <h3 className="mt-4 max-w-sm text-3xl font-bold leading-tight text-forest">
                Clear care. Easy next step.
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                Service pages, doctor trust, location details, and mobile-first
                enquiry actions.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg bg-[#007c39] px-3 py-2 text-xs font-semibold text-white">
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-forest">
                  <Phone className="size-4" />
                  Call
                </span>
                <span className="inline-flex rounded-lg border border-border bg-[#fbfcf8] px-3 py-2 text-xs font-semibold text-forest">
                  Request appointment
                </span>
              </div>
            </div>
            <div className="grid gap-3">
              {['Doctor profile', 'Service pages', 'FAQ and map', 'Review flow'].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-[#f7faf3] p-3 text-sm font-semibold"
                  >
                    <span className="grid size-8 place-items-center rounded-full bg-[#e5f5da]">
                      <Check className="size-4" strokeWidth={2.8} />
                    </span>
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">
        Mobile-first clinic website design mockup with doctor profile, services,
        map, WhatsApp, call, and appointment actions.
      </figcaption>
    </figure>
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
          loading="lazy"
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

function FitChecklistCard() {
  return (
    <aside className="mt-6 rounded-[26px] border border-[#dbe5d4] bg-white/88 p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
      <p className="text-sm font-semibold uppercase text-accent">
        Good fit for
      </p>
      <div className="mt-4 grid gap-3">
        {[
          'New clinic websites that need clear service and location pages.',
          'Older clinic websites that need better enquiry flow.',
          'Doctors who want WhatsApp, call, form, and map actions placed properly.',
        ].map((item) => (
          <div key={item} className="flex items-start gap-3 text-sm font-semibold leading-6 text-forest">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#e5f5da]">
              <Check className="size-3.5" strokeWidth={2.8} />
            </span>
            {item}
          </div>
        ))}
      </div>
    </aside>
  )
}

function FlowDiagram() {
  return (
    <figure
      role="img"
      aria-label="Patient journey diagram from Google search to clinic website, service page, WhatsApp or call action, appointment request, and follow-up."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <div className="flex flex-wrap items-center gap-2">
        {patientFlow.map((step, index) => (
          <div key={step} className="flex items-center gap-2">
            <span className="rounded-full border border-[#dbe5d4] bg-[#f4faf0] px-3 py-2 text-xs font-semibold text-forest">
              {step}
            </span>
            {index < patientFlow.length - 1 ? (
              <ArrowRight className="size-4 text-accent" />
            ) : null}
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-muted">
        A clinic website should not stop at a brochure-style page. It should
        help a patient move from discovery to understanding, trust, enquiry,
        and follow-up.
      </figcaption>
    </figure>
  )
}

function ActionPlacementCard() {
  return (
    <aside className="rounded-[28px] border border-[#dbe5d4] bg-[linear-gradient(145deg,#ffffff_0%,#f2f8ee_100%)] p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5">
      <p className="text-sm font-semibold uppercase text-accent">
        Patient action map
      </p>
      <h3 className="mt-3 text-2xl font-semibold leading-tight text-forest">
        Place contact actions where intent is highest.
      </h3>
      <div className="mt-5 grid gap-3">
        {[
          ['Hero', 'Call, WhatsApp, appointment request'],
          ['Service page', 'Service-specific enquiry or booking CTA'],
          ['Doctor trust', 'Consultation CTA after credibility context'],
          ['Contact area', 'Maps, timings, phone, WhatsApp, form'],
        ].map(([area, action]) => (
          <div
            key={area}
            className="flex items-start gap-3 rounded-2xl border border-[#dbe5d4] bg-white/86 p-3"
          >
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-[#dff3d1] text-forest">
              <MousePointerClick className="size-4" strokeWidth={2.5} />
            </span>
            <div>
              <p className="text-sm font-semibold text-forest">{area}</p>
              <p className="mt-1 text-xs leading-5 text-muted">{action}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-2xl bg-forest p-4 text-white">
        <p className="text-xs font-semibold uppercase text-primary">
          Mobile rule
        </p>
        <p className="mt-2 text-sm leading-6 text-white/76">
          On phones, the next step should stay easy to find without forcing
          patients to hunt through the full page.
        </p>
      </div>
    </aside>
  )
}

function WebsiteStructureDiagram() {
  return (
    <figure
      role="img"
      aria-label="Diagram showing homepage, doctor profile, service pages, FAQ, contact, map, and appointment actions in a clinic website."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ['Homepage', 'Positioning, trust, core services, location, CTAs'],
          ['Doctor profile', 'Qualifications, experience, care approach, timings'],
          ['Service pages', 'Treatments, FAQs, expectations, next steps'],
          ['Contact + Maps', 'Address, phone, WhatsApp, directions, hours'],
          ['Enquiry flow', 'Forms, notifications, follow-up emails'],
          ['Visibility base', 'Titles, headings, local details, internal links'],
        ].map(([title, text]) => (
          <div key={title} className="rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] p-4">
            <p className="text-sm font-semibold text-forest">{title}</p>
            <p className="mt-2 text-xs leading-5 text-muted">{text}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-muted">
        The strongest clinic websites are built as a connected content and
        action system, not as isolated pages.
      </figcaption>
    </figure>
  )
}

export function ClinicWebsiteDesignPage() {
  useEffect(() => {
    document.title = 'Clinic Website Design for Doctors & Clinics | MedSite'
    setMetaDescription(
      'MedSite builds clinic website design for doctors and clinics in India, focused on service clarity, doctor trust, appointment actions, local visibility, follow-ups, and clinic automation scope.',
    )
  }, [])

  return (
    <div className="overflow-hidden bg-[#f6f9f2] text-forest">
      <Section className="relative border-t border-border pb-12 pt-14 sm:pb-16 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 opacity-[0.34] [background-image:radial-gradient(circle_at_14%_18%,rgb(255_255_255_/_0.72),transparent_24%),linear-gradient(120deg,transparent_0%,rgb(6_40_31_/_0.035)_30%,transparent_54%),linear-gradient(72deg,transparent_0%,rgb(255_255_255_/_0.48)_42%,transparent_68%)] [background-size:760px_520px,620px_500px,560px_420px]" />
        <Container className="relative max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.5fr)] lg:items-center">
            <div className="max-w-4xl min-w-0">
              <p className="text-sm font-semibold uppercase text-accent">
                Clinic website design
              </p>
              <h1 className="mt-4 text-[clamp(2.35rem,8vw,5rem)] font-bold leading-[0.98]">
                Clinic Website Design for Doctors and Clinics in India
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                Clinic website design is the planning, writing, and building of
                a website for a doctor or clinic so patients can quickly
                understand services, trust the provider, find the location, and
                take the next step: call, WhatsApp, submit an enquiry, or
                request an appointment on any device.
              </p>
              <p className="mt-4 max-w-3xl text-sm font-semibold leading-6 text-forest sm:text-base sm:leading-7">
                MedSite builds clinic websites around patient action and
                enquiry flow, not brochure pages.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta />
                <SecondaryCta />
              </div>
              <Link
                to={site.auditOptionPath}
                className="mt-4 inline-flex text-sm font-semibold text-muted underline-offset-4 hover:text-forest hover:underline"
              >
                Need an Existing Website Audit?
              </Link>
            </div>
            <HeroMockup />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.72fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Clinic website design explained simply"
                title="Who this page is for"
                text="This page is for Indian doctors, single-location clinics, specialty clinics, and growing multi-doctor practices deciding whether they need a new clinic website, redesign, appointment-focused website, or automation layer."
              />
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta>Request your clinic website plan</PrimaryCta>
                <Link
                  to="/work"
                  className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-forest/30 bg-white px-5 py-3 text-center text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] sm:w-auto sm:px-6"
                >
                  View recent projects
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </Link>
              </div>
              <FitChecklistCard />
            </div>
            <div className="grid gap-4">
              <VisualPanel image={visualPanels.reception} />
              <div className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-6">
                <p className="text-sm font-semibold uppercase text-accent">
                  What MedSite builds
                </p>
                <div className="mt-4 grid gap-4 text-base leading-7 text-muted">
                  <p>
                    MedSite designs and builds clinic websites that make the
                    clinic easier to understand and easier to contact. That
                    means clear service pages, doctor or clinic trust content,
                    mobile-first action paths, Google Maps, enquiry forms,
                    WhatsApp and call buttons, and optional follow-up workflows
                    when the clinic is ready.
                  </p>
                  <p>
                    The goal is not to copy a generic agency template. The goal
                    is to create an owned clinic website that works alongside
                    Google Business Profile, Practo, Instagram, referrals, and
                    ads, while giving the clinic more control over service
                    detail and patient enquiry flow.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,0.65fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Why visits do not become enquiries"
                title="Why most clinic websites do not turn visits into enquiries"
                text="Most clinic websites do not fail only because they look old. They fail because patients cannot answer four simple questions quickly enough: Do you offer the service I need? Can I trust this doctor or clinic? Where are you located? What should I do next?"
              />
              <div className="mt-6 grid gap-4 text-base leading-7 text-muted">
                <p>
                  Thin service pages make every treatment sound the same. Buried
                  trust content forces patients to search for doctor credibility
                  after they have already become uncertain. Weak mobile CTAs
                  make the patient scroll around for a phone number, WhatsApp
                  link, booking button, or map. A single generic homepage might
                  look acceptable, but it rarely explains enough for patients
                  comparing options.
                </p>
                <p>
                  An appointment-focused website treats the visit as a journey.
                  It starts with the patient intent, explains the service,
                  supports trust, and places the next action where the patient
                  is ready to act. That action might be a WhatsApp click,
                  call button, appointment request form, map direction, or a
                  follow-up email after enquiry.
                </p>
              </div>
            </div>
            <div className="grid gap-4">
              <FlowDiagram />
              <ActionPlacementCard />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6">
            <SectionIntro
              eyebrow="Clinic website essentials"
              title="What a clinic website should include"
              text="A clinic website does not need dozens of pages on day one, but it does need the right structure. A practical launch can start with a homepage, doctor or about page, focused service pages, contact page, map, timings, FAQs, and clear enquiry actions."
            />
          </div>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,0.52fr)] lg:items-start">
            <div className="grid gap-4">
              {essentials.map(({ title, text, icon: Icon }) => (
                <article
                  key={title}
                  className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]"
                >
                  <div className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
                      <Icon className="size-5" strokeWidth={2.4} />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold leading-tight">
                        {title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {text}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <WebsiteStructureDiagram />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro
              eyebrow="Pricing and packages"
              title="Clinic website packages and what affects cost"
              text="Clinic website cost depends on more than design. Page count, content depth, number of doctors, number of services, appointment logic, follow-up needs, review request flow, dashboards, and third-party integrations all affect scope."
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <PrimaryCta />
              <SecondaryCta />
            </div>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {packages.map((item) => (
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
                <p className="mt-4 text-sm leading-6 text-muted">{item.fit}</p>
                <p className="mt-4 text-sm leading-6 text-muted">
                  {item.scope}
                </p>
                <div className="mt-5 rounded-2xl border border-[#dbe5d4] bg-[#f4faf0] p-4">
                  <p className="text-xs font-semibold uppercase text-accent">
                    Not for
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {item.notFor}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
            <h3 className="text-xl font-semibold leading-tight">
              What is not included by default
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Third-party tools may cost extra. Hosting, domains, SMS,
              WhatsApp API, email tools, booking tools, backend services, AI
              voice calling, and advanced automation may be billed separately
              based on provider pricing and usage. Automation and dashboard
              scope depends on clinic requirements. MedSite's automation
              package is not a hospital management system and does not include
              medical records, billing, prescriptions, EHR, or EMR workflows
              unless separately scoped.
            </p>
            <Link
              to="/clinic-website-seo"
              className="mt-4 inline-flex text-sm font-semibold text-muted underline-offset-4 hover:text-forest hover:underline"
            >
              Learn how clinic website SEO foundations work
            </Link>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 max-w-4xl">
            <SectionIntro
              eyebrow="Website vs platforms"
              title="Clinic website vs Google Business Profile, Practo, and Instagram"
              text="Most clinics should not think of these channels as replacements for each other. Google Business Profile, Practo, Instagram, and the clinic website each play a different role in discovery, trust, and action."
            />
          </div>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.46fr)_minmax(0,0.74fr)] lg:items-start">
            <div>
              <p className="text-base leading-7 text-muted">
                The simplest stack for most clinics is: keep Google Business
                Profile accurate, use selected platforms when they fit the
                clinic's patient acquisition, post useful updates on social
                channels, and make the website the owned destination for
                service detail, trust, enquiry actions, and follow-up systems.
              </p>
              <VisualPanel image={visualPanels.patientAction} className="mt-6" />
            </div>
            <div className="grid gap-3">
              {platformRows.map((row) => (
                <article
                  key={row.channel}
                  className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
                >
                  <h3 className="text-lg font-semibold leading-tight">
                    {row.channel}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    <span className="font-semibold text-forest">Helps with: </span>
                    {row.helpsWith}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    <span className="font-semibold text-forest">Limits: </span>
                    {row.limits}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6">
            <SectionIntro
              eyebrow="MedSite approach"
              title="How MedSite builds appointment-focused clinic websites"
              text="MedSite's approach is built around service clarity, doctor and clinic trust, mobile-first browsing, enquiry flow, and optional automation. A basic website should stay focused; a larger system should be scoped only when the clinic needs it."
            />
            <Link
              to="/appointment-focused-clinic-websites"
              className="mt-5 inline-flex text-sm font-semibold text-muted underline-offset-4 hover:text-forest hover:underline"
            >
              See how appointment-focused clinic websites work
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {actionPrinciples.map(({ title, text, icon: Icon }) => (
              <article
                key={title}
                className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
              >
                <span className="grid size-11 place-items-center rounded-full bg-[#e5f5da] text-forest">
                  <Icon className="size-5" strokeWidth={2.4} />
                </span>
                <h3 className="mt-4 text-lg font-semibold leading-tight">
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
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.72fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Clinic use cases"
                title="Examples of clinic website structure"
                text="Dental, eye care, physiotherapy, dermatology, and multi-speciality clinics may need different page emphasis, but they should not become thin copy-paste pages. They are examples of how one strong clinic website structure adapts to real services."
              />
            </div>
            <div className="grid gap-3">
              {specialtyExamples.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
                >
                  <h3 className="text-lg font-semibold leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-7 lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,0.7fr)] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase text-accent">
                  Redesign decisions
                </p>
                <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                  When a clinic should redesign its website
                </h2>
                <p className="mt-4 text-base leading-7 text-muted">
                  A clinic should consider a redesign when the current website
                  looks outdated, has weak mobile actions, hides important
                  doctor trust, uses vague service content, loads slowly, or has
                  no clear enquiry tracking. A redesign does not always mean
                  throwing everything away. Good content, real photos,
                  established URLs, and useful service explanations can often be
                  retained or improved.
                </p>
                <Link
                  to={site.auditOptionPath}
                  className="mt-5 inline-flex text-sm font-semibold text-muted underline-offset-4 hover:text-forest hover:underline"
                >
                  Need an Existing Website Audit?
                </Link>
              </div>
              <div className="grid gap-4">
                <VisualPanel image={visualPanels.serviceRoom} />
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    'Keep useful service information and real clinic details.',
                    'Rebuild unclear navigation and weak mobile action paths.',
                    'Improve trust blocks before asking for an appointment.',
                    'Add follow-up or review flows only when the clinic is ready.',
                  ].map((item) => (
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
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)] sm:p-6">
            <p className="text-sm font-semibold uppercase text-accent">
              Related clinic website planning
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {[
                ['what should a clinic website include?', '/what-should-a-clinic-website-include'],
                ['doctor website design', '/doctor-website-design'],
                ['treatment pages for clinic SEO', '/treatment-pages-for-clinic-seo'],
                ['clinic website redesign', '/clinic-website-redesign'],
                ['clinic website vs platforms', '/clinic-website-vs-platforms'],
                ['clinic website cost in India', '/clinic-website-cost-india'],
                ['clinic website pricing', '/pricing'],
                ['Meet the founder', '/founder'],
                ['Get Clinic Website Plan & Quote', site.planQuotePath],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  to={href}
                  className="inline-flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold text-[#06281f] hover:bg-[#f4faf0]"
                >
                  {label}
                  <ArrowRight className="size-4 shrink-0" strokeWidth={2.5} />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Clinic website questions
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              These answers cover cost, pages, platforms, features, timelines,
              and scope boundaries for clinic website design.
            </p>
          </div>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_12px_34px_rgb(6_40_31_/_5%)] sm:p-5"
              >
                <h3 className="flex items-start gap-3 text-base font-semibold leading-6">
                  <CircleHelp
                    className="mt-0.5 size-5 shrink-0 text-accent"
                    strokeWidth={2.4}
                  />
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
                  <Building2 className="size-3.5" strokeWidth={2.4} />
                  Get your clinic website plan
                </div>
                <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  Ready to plan a clinic website that patients can act on?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/74 sm:text-base sm:leading-7">
                  Share your clinic type, services, timeline, and budget range.
                  MedSite will suggest whether you should start with a basic
                  clinic website, an appointment-focused website, or a clinic
                  automation system.
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-white/64">
                  MedSite does not guarantee rankings or appointments. The
                  focus is a clearer website and stronger enquiry foundation.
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
              Need an Existing Website Audit?
            </Link>
          </div>
        </Container>
      </Section>
    </div>
  )
}
