import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  CircleHelp,
  ClipboardList,
  ExternalLink,
  FileCheck2,
  FileText,
  LayoutDashboard,
  MapPinned,
  MessageCircle,
  Phone,
  SearchCheck,
  ShieldCheck,
  Stethoscope,
  UserRoundCheck,
  X,
} from 'lucide-react'

import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { businessLinks, referenceLinks } from '../lib/businessLinks'
import { pricingAmounts } from '../lib/pricing'
import { site } from '../lib/site'

const pagePath = '/what-should-a-clinic-website-include'

const liveImages = {
  planning:
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=75',
  reception:
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=75',
  mobile:
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=75',
}

const journeySteps = [
  {
    title: 'Understand',
    text: 'Patients should quickly see what the clinic does, who it helps, and where it is located.',
    icon: SearchCheck,
  },
  {
    title: 'Trust',
    text: 'They should see real doctor details, clinic identity, useful photos, and genuine proof if available.',
    icon: ShieldCheck,
  },
  {
    title: 'Choose service',
    text: 'They should find the service or treatment they need without guessing through vague menus.',
    icon: ClipboardList,
  },
  {
    title: 'Contact',
    text: 'Call, WhatsApp, map, and enquiry actions should be visible at the moments patients are ready.',
    icon: MessageCircle,
  },
  {
    title: 'Request appointment',
    text: 'If the clinic wants appointment enquiries, the site should offer a simple request path.',
    icon: FileCheck2,
  },
]

const essentialPages = [
  {
    title: 'Homepage',
    status: 'Essential at launch',
    purpose: 'First impression, direction, service overview, and primary action.',
    include:
      'Clear headline, service overview, doctor or clinic trust intro, location/timing cues, and WhatsApp, call, or appointment CTA.',
    why: 'It routes patients to the right service, profile, location, or enquiry path.',
    icon: FileText,
  },
  {
    title: 'About clinic page',
    status: 'Usually essential',
    purpose: 'Explain who the clinic serves and what kind of care or service it provides.',
    include:
      'Clinic story, care approach, real location, trust details, and clinic photos if available.',
    why: 'It makes the clinic feel real before asking patients to contact you.',
    icon: Stethoscope,
  },
  {
    title: 'Doctor profile or team page',
    status: 'Essential for doctor-led clinics',
    purpose: 'Help patients trust the real person behind the clinic.',
    include:
      'Doctor name, real photo, qualifications, consultation areas, short bio, and timings if relevant.',
    why: 'Doctor trust is often the decision point before a patient calls.',
    icon: UserRoundCheck,
  },
  {
    title: 'Service or treatment pages',
    status: 'Essential when there are multiple services',
    purpose: 'Help patients understand whether the clinic handles their need.',
    include:
      'Plain-language service explanation, who it is for, what patients can expect, related FAQs, and next-step CTA.',
    why: 'Dedicated pages make the site clearer for patients and easier for search engines to understand.',
    icon: ClipboardList,
  },
  {
    title: 'Appointment or enquiry page',
    status: 'Essential for enquiry-led websites',
    purpose: 'Turn interest into action.',
    include:
      'Short form, contact options, expected response path, and WhatsApp or call alternatives.',
    why: 'It gives patients a low-friction way to take the next step.',
    icon: FileCheck2,
  },
  {
    title: 'Contact and location page',
    status: 'Essential at launch',
    purpose: 'Remove last-mile friction.',
    include:
      'Address, phone, WhatsApp, clinic timings, map, directions, and landmark or parking note if useful.',
    why: 'Patients often need fast confirmation before they call, book, or visit.',
    icon: MapPinned,
  },
  {
    title: 'FAQ sections',
    status: 'Useful at launch',
    purpose: 'Answer common patient questions before they call.',
    include:
      'Homepage FAQs, service-page FAQs, or one standalone FAQ page for visit, timing, booking, and service questions.',
    why: 'FAQs reduce hesitation and support clearer service pages.',
    icon: CircleHelp,
  },
  {
    title: 'Reviews or testimonials section',
    status: 'Useful only if genuine',
    purpose: 'Support trust carefully.',
    include:
      'Real reviews or selected feedback only when permission, accuracy, and policy fit are clear.',
    why: 'Social proof helps trust, but fake proof damages the site.',
    icon: BadgeCheck,
  },
  {
    title: 'Privacy and policy pages',
    status: 'Essential when forms are live',
    purpose: 'Give basic transparency when the site collects user details.',
    include:
      'Privacy policy and relevant policy copy. Avoid collecting unnecessary sensitive medical data through public forms.',
    why: 'Forms should feel responsible, not intrusive.',
    icon: ShieldCheck,
  },
  {
    title: 'Blog or resources',
    status: 'Can wait',
    purpose: 'Support education and future content growth.',
    include:
      'Only publish resources if the clinic can maintain useful, accurate content over time.',
    why: 'A thin inactive blog is less useful than strong core pages.',
    icon: FileText,
  },
]

const homepageChecklist = [
  'Clear headline',
  'Short clinic or service positioning',
  'Primary CTA',
  'WhatsApp and call buttons',
  'Service overview cards',
  'Doctor or clinic trust section',
  'Location and timings',
  'Google Maps or directions path',
  'Genuine reviews or trust signals',
  'FAQ highlights',
  'Footer with full contact details',
]

const trustChecklist = [
  'Real doctor name',
  'Real clinic identity',
  'Qualifications or professional context if publicly provided',
  'Specializations or consultation areas',
  'Real doctor or clinic photos',
  'Clinic location and timings',
  'Google Business Profile link if available',
  'Genuine reviews only',
  'Clear policies',
  'No fake doctor identity, testimonials, or unsupported medical claims',
]

const actionGroups = [
  {
    title: 'Basic launch website',
    text: 'Click-to-call, click-to-WhatsApp, short enquiry form, map or directions button, visible contact section, and clear timings.',
    icon: Phone,
  },
  {
    title: 'Appointment-focused website',
    text: 'Structured appointment request form, confirmation email, reminder setup, follow-up flow, review request flow, and basic enquiry tracking.',
    icon: FileCheck2,
  },
  {
    title: 'Advanced system',
    text: 'Dashboard, appointment status tracking, staff login, review tracking, optional automation, or AI voice/calling only when separately scoped.',
    icon: LayoutDashboard,
  },
]

const seoBasics = [
  'Indexable pages',
  'Unique service or treatment pages',
  'Clear headings',
  'Meta titles and descriptions',
  'Internal links',
  'Descriptive image alt text',
  'Mobile-friendly layout',
  'Fast loading',
  'Structured data if appropriate',
  'Google Business Profile alignment',
  'Location and contact consistency',
  'Sitemap, robots.txt, canonical URLs, and Search Console setup',
]

const contentPrep = [
  'Clinic name and logo',
  'Real clinic photos',
  'Doctor photos and bios',
  'Qualifications and consultation areas',
  'Services or treatments list',
  'Short explanation of each service',
  'Address, timings, phone, and WhatsApp',
  'Google Maps and Business Profile links',
  'FAQs and policy details',
  'Social links, review link, existing website link, and preferred CTA path',
]

const featureMatrix = [
  {
    title: 'Must-have at launch',
    items: [
      'Homepage',
      'Service pages',
      'Doctor or clinic trust details',
      'Contact/location page',
      'Mobile-friendly design',
      'Call and WhatsApp buttons',
      'Enquiry or appointment form',
      'Google Maps',
      'Basic SEO structure',
    ],
  },
  {
    title: 'Useful for growth',
    items: [
      'Appointment request flow',
      'Reminder emails',
      'Follow-up emails',
      'Google review request flow',
      'FAQ sections',
      'Detailed treatment pages',
      'Useful blog/resources',
      'Basic lead tracking',
    ],
  },
  {
    title: 'Advanced, only when needed',
    items: [
      'Dashboard',
      'Staff login',
      'Appointment status tracking',
      'Review tracking',
      'Automation',
      'WhatsApp API or SMS integrations',
      'AI voice/calling',
      'Patient portals, EMR/EHR, billing, prescriptions, or medical records',
    ],
  },
]

const avoidItems = [
  'Fake reviews',
  'Fake doctor photos or clinic proof',
  'Unsupported medical claims',
  'Copied treatment content',
  'Too much medical jargon',
  'Intrusive popups',
  'Long forms asking for unnecessary sensitive information',
  'Hidden phone or WhatsApp details',
  'No mobile CTA',
  'Weak location details',
  'Stock image overload',
  'Thin city, specialty, or doorway pages',
  'Outdated timings, pricing, or service details',
  'No ownership or admin access',
  'Guaranteed ranking or appointment claims',
]

const packageMap = [
  {
    name: 'Clinic Launch Website',
    price: pricingAmounts.clinicLaunch,
    text: 'For clinics that need the essentials: clear pages, trust, contact actions, Google Maps, and basic SEO.',
  },
  {
    name: 'Appointment Growth Website',
    price: pricingAmounts.appointmentGrowth,
    text: 'For clinics that need appointment requests, reminders, follow-ups, review request flow, and lead tracking.',
  },
  {
    name: 'Clinic Automation System',
    price: pricingAmounts.clinicAutomation,
    text: 'For clinics with higher enquiry volume, staff workflows, dashboards, and optional automation.',
  },
]

const officialReferences = [
  {
    label: 'Google SEO Starter Guide',
    href: referenceLinks.googleSeoStarterGuide,
  },
  {
    label: 'Google Business Profile Help',
    href: referenceLinks.googleBusinessProfileLocalRanking,
  },
  {
    label: 'Google review guidance',
    href: referenceLinks.googleBusinessProfileReviews,
  },
  {
    label: 'Google structured data basics',
    href: referenceLinks.googleStructuredData,
  },
]

const faqs = [
  {
    question: 'What should a clinic website include?',
    answer:
      'A clinic website should include a clear homepage, doctor or clinic trust details, service pages, visible contact and location information, mobile-friendly call-to-action buttons, and an enquiry or appointment path. The goal is to help patients understand the clinic, trust it, and take the next step.',
  },
  {
    question: 'What pages should a clinic website have?',
    answer:
      'Most clinic websites should have a homepage, about page, doctor profile or team page, service pages, contact/location page, and an appointment or enquiry page. FAQ and privacy pages are also useful, especially when forms are live.',
  },
  {
    question: 'What should be on a clinic homepage?',
    answer:
      'The homepage should quickly show who the clinic is for, what it offers, where it is located, and how to contact it. It should include a visible CTA, trust elements, service overview, and location/contact cues.',
  },
  {
    question: 'Does a clinic website need separate service pages?',
    answer:
      'Usually yes, especially if the clinic offers more than one key treatment or service area. Separate service pages make the website clearer for patients and easier for search engines to understand.',
  },
  {
    question: 'Should a clinic website have doctor profile pages?',
    answer:
      'Often yes. Real doctor profiles with names, photos, qualifications, and short bios are strong trust elements and help patients feel more confident before contacting the clinic.',
  },
  {
    question: 'Does a clinic website need WhatsApp and call buttons?',
    answer:
      'For many clinics in India, yes. Quick-contact actions reduce friction, especially on mobile, and match how many patients prefer to take the next step.',
  },
  {
    question: 'Does a clinic website need Google Maps?',
    answer:
      'Yes, a clear map and location path are highly useful because patients often need quick direction and location confirmation before they call or visit.',
  },
  {
    question: 'Does a clinic website need an appointment form?',
    answer:
      'A basic website can start with an enquiry form and visible call/WhatsApp actions. A more appointment-focused website should add a structured appointment request flow.',
  },
  {
    question: 'Does a clinic website need reviews?',
    answer:
      'Reviews help trust when they are genuine and honestly presented. Do not fake reviews, incentivize them improperly, or publish anything that cannot be supported.',
  },
  {
    question: 'Does a clinic website need SEO?',
    answer:
      'Yes, at least at the foundational level. The site should be crawlable, mobile-friendly, internally linked, and built with clear pages and titles so search engines can understand it.',
  },
  {
    question: 'What content should I prepare before building a clinic website?',
    answer:
      'Prepare clinic and doctor photos, bios, qualifications, services list, address, timings, phone number, WhatsApp number, map link, FAQs, and policy copy.',
  },
  {
    question: 'What features can wait until later?',
    answer:
      'For many clinics, dashboards, advanced automation, patient portals, reminder systems, and deeper integrations can wait until the website is already generating enough enquiry volume to justify them.',
  },
  {
    question: 'What should small clinics include first?',
    answer:
      'Small clinics should start with clarity, trust, contact, and location. That usually means a focused homepage, doctor or clinic trust section, service pages, map/contact details, and easy mobile actions.',
  },
  {
    question: 'What should a doctor website include?',
    answer:
      "A doctor website should usually include the doctor's profile, qualifications, consultation context, clinic location/timings, main services, and a clear enquiry or appointment path.",
  },
  {
    question: 'What should clinics avoid on their website?',
    answer:
      'Clinics should avoid fake reviews, fake identities, copied treatment content, hidden contact details, long intrusive forms, stock-photo overload, outdated hours, and doorway-style city or specialty pages.',
  },
  {
    question: 'Do you guarantee enquiries or appointments?',
    answer:
      'No. A strong website can improve clarity, trust, and conversion paths, but MedSite does not guarantee search rankings, enquiries, appointments, leads, or patient volume.',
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

function setJsonLd(id: string, data: unknown) {
  let script = document.querySelector<HTMLScriptElement>(`script#${id}`)

  if (!script) {
    script = document.createElement('script')
    script.id = id
    script.type = 'application/ld+json'
    document.head.append(script)
  }

  script.textContent = JSON.stringify(data)
}

function PrimaryCta({ children = 'Get Clinic Website Plan & Quote' }: { children?: string }) {
  return (
    <Link
      to={site.planQuotePath}
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-forest shadow-[0_14px_34px_rgb(168_231_127_/_24%)] transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto sm:px-6"
    >
      {children}
      <ArrowUpRight className="size-4" strokeWidth={2.5} />
    </Link>
  )
}

function SecondaryCta({ children = 'View Pricing' }: { children?: string }) {
  return (
    <Link
      to="/pricing"
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-forest/30 bg-white px-5 py-3 text-center text-sm font-semibold text-forest transition-transform hover:scale-[1.03] hover:bg-[#f4faf0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto sm:px-6"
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
    <div className="max-w-4xl">
      <p className="text-sm font-semibold uppercase text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold leading-tight text-forest sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{text}</p> : null}
    </div>
  )
}

function EditorialImage({
  src,
  alt,
  label,
  caption,
  loading = 'lazy',
  className = '',
  compact = false,
}: {
  src: string
  alt: string
  label: string
  caption: string
  loading?: 'eager' | 'lazy'
  className?: string
  compact?: boolean
}) {
  return (
    <figure
      className={`overflow-hidden rounded-[24px] border border-[#dbe5d4] bg-white shadow-[0_18px_54px_rgb(6_40_31_/_7%)] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width="960"
        height="640"
        loading={loading}
        decoding="async"
        className={`${compact ? 'aspect-[16/9]' : 'aspect-[4/3]'} w-full object-cover`}
      />
      <figcaption className="border-t border-[#e4eadf] bg-white px-4 py-3 sm:px-5">
        <span className="text-xs font-semibold uppercase text-accent">{label}</span>
        <span className="mt-1 block text-sm font-semibold leading-5 text-forest">
          {caption}
        </span>
      </figcaption>
    </figure>
  )
}

function PhotoPanel({
  src,
  alt,
  label,
  caption,
  loading = 'lazy',
}: {
  src: string
  alt: string
  label: string
  caption: string
  loading?: 'eager' | 'lazy'
}) {
  return (
    <figure className="overflow-hidden rounded-[24px] border border-[#dbe5d4] bg-white shadow-[0_18px_54px_rgb(6_40_31_/_7%)]">
      <img
        src={src}
        alt={alt}
        width="1200"
        height="800"
        loading={loading}
        decoding="async"
        className="aspect-[16/10] w-full object-cover"
      />
      <figcaption className="border-t border-[#e4eadf] bg-white px-4 py-3 sm:px-5">
        <span className="text-xs font-semibold uppercase text-accent">{label}</span>
        <span className="mt-1 block text-sm font-semibold leading-5 text-forest">
          {caption}
        </span>
      </figcaption>
    </figure>
  )
}

function ChecklistVisual() {
  return (
    <figure
      role="img"
      aria-label="Checklist showing the core parts of a clinic website: homepage, doctor trust, service pages, contact actions, and local SEO basics."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_24px_80px_rgb(6_40_31_/_10%)] sm:p-5"
    >
      <div className="rounded-[24px] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-4 text-white sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">
              Clinic website checklist
            </p>
            <h2 className="mt-2 text-2xl font-semibold leading-tight">
              Clear, trusted, easy to act on.
            </h2>
          </div>
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10 text-primary">
            <ClipboardList className="size-6" strokeWidth={2.5} />
          </span>
        </div>
        <div className="mt-5 grid gap-3">
          {[
            'Homepage clarity',
            'Doctor or clinic trust',
            'Service pages',
            'Call, WhatsApp, form',
            'Maps and SEO basics',
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-3 text-sm font-semibold"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-forest">
                <Check className="size-4" strokeWidth={3} />
              </span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </figure>
  )
}

function JourneyVisual() {
  return (
    <figure
      role="img"
      aria-label="Patient journey flow from understanding the clinic to trusting the doctor, choosing a service, contacting the clinic, and requesting an appointment."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        Patient journey flow
      </p>
      <div className="mt-5 grid gap-3 lg:grid-cols-5">
        {journeySteps.map(({ title, icon: Icon }, index) => (
          <div key={title} className="relative">
            <div className="rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] p-4">
              <span className="grid size-10 place-items-center rounded-full bg-[#e5f5da] text-forest">
                <Icon className="size-5" strokeWidth={2.4} />
              </span>
              <p className="mt-3 text-sm font-semibold text-forest">{title}</p>
            </div>
            {index < journeySteps.length - 1 ? (
              <ArrowRight
                className="absolute -right-5 top-1/2 hidden size-5 -translate-y-1/2 text-accent lg:block"
                strokeWidth={2.6}
              />
            ) : null}
          </div>
        ))}
      </div>
    </figure>
  )
}

function HomepageWireframeVisual() {
  return (
    <figure
      role="img"
      aria-label="Wireframe of a clinic homepage with headline, service overview, doctor trust section, contact actions, map, and FAQ highlights."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <div className="overflow-hidden rounded-[22px] border border-[#dbe5d4] bg-[#fbfcf8]">
        <div className="flex h-9 items-center gap-2 border-b border-[#dbe5d4] bg-white px-4">
          <span className="size-2.5 rounded-full bg-[#ff7b45]" />
          <span className="size-2.5 rounded-full bg-[#f2bc4a]" />
          <span className="size-2.5 rounded-full bg-[#4db985]" />
          <span className="ml-auto text-xs font-semibold text-muted">Homepage anatomy</span>
        </div>
        <div className="grid gap-3 p-4">
          <div className="rounded-2xl bg-[#e5f5da] p-4">
            <div className="h-4 w-3/4 rounded-full bg-forest/80" />
            <div className="mt-3 h-3 w-1/2 rounded-full bg-forest/25" />
            <div className="mt-4 flex gap-2">
              <span className="h-9 w-28 rounded-full bg-primary" />
              <span className="h-9 w-20 rounded-full border border-[#b7c7ad] bg-white" />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {['Services', 'Doctor trust', 'Location'].map((item) => (
              <div key={item} className="rounded-2xl border border-[#dbe5d4] bg-white p-3">
                <div className="h-3 w-2/3 rounded-full bg-forest/70" />
                <p className="mt-3 text-xs font-semibold text-muted">{item}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-[1fr_0.72fr]">
            <div className="rounded-2xl border border-[#dbe5d4] bg-white p-3">
              <p className="text-xs font-semibold text-forest">FAQ highlights</p>
              <div className="mt-3 grid gap-2">
                <span className="h-3 rounded-full bg-[#dbe5d4]" />
                <span className="h-3 w-4/5 rounded-full bg-[#dbe5d4]" />
              </div>
            </div>
            <div className="rounded-2xl bg-[linear-gradient(135deg,#d9ead1,#ffffff)] p-3">
              <MapPinned className="size-5 text-accent" />
              <p className="mt-3 text-xs font-semibold text-forest">Map and contact path</p>
            </div>
          </div>
        </div>
      </div>
    </figure>
  )
}

function PrepVisual() {
  return (
    <figure
      role="img"
      aria-label="Checklist of content a clinic should prepare before website build, including photos, bios, services, FAQs, contact details, and map link."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)]"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        Content preparation card
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {['Photos', 'Bios', 'Services', 'FAQs', 'Contact', 'Map link'].map((item) => (
          <div key={item} className="flex items-center gap-3 rounded-2xl bg-[#f4faf0] p-3">
            <Check className="size-4 text-accent" strokeWidth={2.8} />
            <span className="text-sm font-semibold text-forest">{item}</span>
          </div>
        ))}
      </div>
    </figure>
  )
}

function SeoVisual() {
  return (
    <figure
      role="img"
      aria-label="Clinic website SEO basics checklist showing service pages, internal links, mobile-friendliness, image alt text, sitemap, Search Console, and Google Business Profile alignment."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)]"
    >
      <p className="text-sm font-semibold uppercase text-accent">SEO basics card</p>
      <div className="mt-4 grid gap-3">
        {['Service pages', 'Internal links', 'Mobile layout', 'Alt text', 'Sitemap', 'GBP alignment'].map(
          (item) => (
            <div key={item} className="grid grid-cols-[auto_1fr] items-center gap-3">
              <span className="grid size-8 place-items-center rounded-full bg-[#e5f5da] text-forest">
                <SearchCheck className="size-4" strokeWidth={2.4} />
              </span>
              <span className="rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] px-3 py-2 text-sm font-semibold text-forest">
                {item}
              </span>
            </div>
          ),
        )}
      </div>
    </figure>
  )
}

export function WhatShouldClinicWebsiteIncludePage() {
  useEffect(() => {
    document.title = 'What Should a Clinic Website Include? Checklist for Clinics | MedSite'
    setMetaTag(
      'description',
      'Use this clinic website checklist to plan essential pages, homepage sections, doctor trust details, WhatsApp/call actions, appointment forms, Google Maps, and basic SEO before building or redesigning your clinic website.',
    )
    setMetaTag('og:title', 'What Should a Clinic Website Include?', 'property')
    setMetaTag(
      'og:description',
      'A practical checklist for clinic owners covering essential pages, trust elements, patient actions, content preparation, and SEO basics.',
      'property',
    )
    setCanonical(pagePath)
    setJsonLd('what-should-clinic-website-include-schema', [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'What Should a Clinic Website Include?',
        description:
          'A practical clinic website checklist covering essential pages, homepage sections, doctor trust, patient actions, content preparation, and SEO basics.',
        url: `${site.siteUrl}${pagePath}`,
        isPartOf: {
          '@type': 'WebSite',
          name: site.siteName,
          url: site.siteUrl,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: site.siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'What Should a Clinic Website Include?',
            item: `${site.siteUrl}${pagePath}`,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ])
  }, [])

  return (
    <div className="overflow-hidden bg-[#f6f9f2] text-forest">
      <Section className="relative border-t border-border pb-12 pt-14 sm:pb-16 lg:pb-20 lg:pt-24">
        <div className="pointer-events-none absolute inset-0 opacity-[0.34] [background-image:radial-gradient(circle_at_14%_18%,rgb(255_255_255_/_0.72),transparent_24%),linear-gradient(120deg,transparent_0%,rgb(6_40_31_/_0.035)_30%,transparent_54%),linear-gradient(72deg,transparent_0%,rgb(255_255_255_/_0.48)_42%,transparent_68%)] [background-size:760px_520px,620px_500px,560px_420px]" />
        <Container className="relative max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.84fr)_minmax(340px,0.48fr)] lg:items-center">
            <div className="max-w-4xl">
              <p className="text-sm font-semibold uppercase text-accent">
                Clinic website checklist
              </p>
              <h1 className="mt-4 text-[clamp(2.35rem,8vw,5rem)] font-bold leading-[0.98]">
                What Should a Clinic Website Include?
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                Before building or redesigning a clinic website, it helps to know what
                actually needs to be on the site. A good clinic website is not just a
                pretty homepage. It should help patients understand your clinic, trust
                the doctor, find the right service, and take the next step through call,
                WhatsApp, directions, or an appointment request.
              </p>
              <div className="mt-6 rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-semibold uppercase text-accent">
                    Direct answer
                  </p>
                  <img
                    src="/clinic-checklist-images/clinic-website-planning.svg"
                    alt=""
                    width="144"
                    height="96"
                    loading="eager"
                    decoding="async"
                    className="h-14 w-20 shrink-0 rounded-2xl border border-[#dbe5d4] object-cover sm:h-16 sm:w-24"
                  />
                </div>
                <p className="mt-3 text-base font-semibold leading-7 text-forest sm:text-lg">
                  A clinic website should include a clear homepage, doctor or clinic
                  trust details, dedicated service pages, visible contact and location
                  information, click-to-call or WhatsApp actions, an appointment or
                  enquiry form, mobile-friendly design, and basic SEO structure. At
                  launch, the goal is simple: help patients understand the clinic, trust
                  it, and take the next step.
                </p>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <PrimaryCta />
                <SecondaryCta />
                <a
                  href={businessLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-forest/30 bg-white px-5 py-3 text-center text-sm font-semibold text-forest transition-transform hover:scale-[1.03] hover:bg-[#f4faf0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto sm:px-6"
                >
                  <WhatsAppIcon className="size-4" />
                  Message on WhatsApp
                </a>
              </div>
              <p className="mt-5 text-sm font-semibold leading-6 text-muted">
                Practical checklist - No fake ranking promises - No unnecessary software
                upsell
              </p>
            </div>
            <div className="grid gap-4">
              <PhotoPanel
                src={liveImages.planning}
                alt="Healthcare website planning workspace with a laptop and notes for clinic website page structure."
                label="Planning view"
                caption="Pages, trust, contact, and local visibility should be planned together."
                loading="eager"
              />
              <ChecklistVisual />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <SectionIntro
            eyebrow="Patient journey"
            title="What a clinic website needs to do"
            text="The best clinic websites are not overloaded. They are clear, trustworthy, mobile-friendly, and action-focused."
          />
          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.62fr)_minmax(320px,0.42fr)] lg:items-start">
            <div>
              <div className="grid gap-4 text-base leading-7 text-muted">
                <p>
                  A useful clinic website follows the way patients actually decide:
                  understand the clinic, trust the doctor or clinic team, choose a
                  relevant service, contact the clinic, and request an appointment if
                  that is the next step. If the site is centered around one
                  specialist, the structure becomes closer to a{' '}
                  <Link
                    to="/doctor-website-design"
                    className="font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    doctor website design
                  </Link>{' '}
                  project.
                </p>
                <p>
                  This is why MedSite treats a{' '}
                  <Link
                    to="/clinic-website-design"
                    className="font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    clinic website design
                  </Link>{' '}
                  project as a planning exercise first, not a feature dump.
                </p>
              </div>
            </div>
            <PhotoPanel
              src={liveImages.reception}
              alt="Clean clinic reception area showing why a clinic website should feel real and easy to trust."
              label="Patient trust"
              caption="The website should help patients understand the real clinic before they contact it."
            />
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,0.56fr)_minmax(0,0.64fr)] lg:items-start">
            <JourneyVisual />
            <div className="grid gap-3 sm:grid-cols-2">
              {journeySteps.map(({ title, text, icon: Icon }) => (
                <article key={title} className="rounded-2xl border border-[#dbe5d4] bg-white p-4 shadow-[0_12px_34px_rgb(6_40_31_/_5%)]">
                  <div className="flex gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
                      <Icon className="size-5" strokeWidth={2.4} />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold leading-tight">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-4 md:grid-cols-3">
            <EditorialImage
              src="/clinic-checklist-images/mobile-patient-actions.svg"
              alt="Illustration of a mobile clinic website with call, WhatsApp, appointment, and map actions."
              label="Mobile actions"
              caption="Patients should not hunt for phone, WhatsApp, appointment, or map actions."
              compact
            />
            <EditorialImage
              src="/clinic-checklist-images/local-seo-map.svg"
              alt="Illustration of a map, clinic location pin, and local visibility checklist card."
              label="Local visibility"
              caption="Clinic details should align across the website, maps, reviews, and business profiles."
              compact
            />
            <EditorialImage
              src="/clinic-checklist-images/content-prep-workspace.svg"
              alt="Illustration of a content preparation workspace with photos, bios, service notes, and checklist items."
              label="Build inputs"
              caption="Real photos, bios, services, FAQs, and location details make the website stronger."
              compact
            />
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <SectionIntro
            eyebrow="Pages needed"
            title="The essential pages most clinic websites need"
            text="A clinic website does not need every possible page on day one, but it does need the pages that support clarity, trust, contact, and location."
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {essentialPages.map(({ title, status, purpose, include, why, icon: Icon }) => (
              <article
                key={title}
                className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]"
              >
                <div className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
                    <Icon className="size-5" strokeWidth={2.4} />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-semibold leading-tight">{title}</h3>
                      <span className="rounded-full bg-[#eef8e8] px-3 py-1 text-xs font-semibold text-accent">
                        {status}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      <span className="font-semibold text-forest">Purpose: </span>
                      {purpose}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      <span className="font-semibold text-forest">Include: </span>
                      {include}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      <span className="font-semibold text-forest">Why it matters: </span>
                      {why}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 rounded-[24px] border border-[#dbe5d4] bg-[#fbfcf8] p-5">
            <p className="text-sm leading-6 text-muted">
              Service pages and doctor profiles can also support an{' '}
              <Link
                to="/appointment-focused-clinic-websites"
                className="font-semibold text-forest underline-offset-4 hover:underline"
              >
                appointment-focused website
              </Link>
              , but the core page structure should still stay clear and useful.
              When service pages need deeper planning, use the{' '}
              <Link
                to="/treatment-pages-for-clinic-seo"
                className="font-semibold text-forest underline-offset-4 hover:underline"
              >
                treatment pages for clinic SEO
              </Link>{' '}
              guide.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <SectionIntro
            eyebrow="Homepage sections"
            title="Clinic homepage checklist"
            text="The homepage should not try to say everything. It should make the clinic's purpose, services, trust, location, and next action clear."
          />
          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.65fr)_minmax(320px,0.48fr)] lg:items-start">
            <div>
              <p className="text-base leading-7 text-muted">
                On mobile, call, WhatsApp, and appointment actions should be easy to
                tap. Avoid tiny buttons, hidden phone numbers, and long forms.
              </p>
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {homepageChecklist.map((item) => (
                  <p key={item} className="flex gap-3 rounded-2xl border border-[#dbe5d4] bg-white p-3 text-sm font-semibold leading-6 text-forest">
                    <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.8} />
                    {item}
                  </p>
                ))}
              </div>
            </div>
            <HomepageWireframeVisual />
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.48fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Trust"
                title="Trust and credibility checklist"
                text="Patients do not only compare design. They compare trust. A clinic website should feel real, current, and verifiable."
              />
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {trustChecklist.map((item) => (
                  <p key={item} className="flex gap-3 rounded-2xl border border-[#dbe5d4] bg-white p-3 text-sm leading-6 text-muted">
                    <ShieldCheck className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.4} />
                    {item}
                  </p>
                ))}
              </div>
            </div>
            <aside className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
              <h3 className="text-2xl font-semibold leading-tight">
                Honest trust beats polished fiction.
              </h3>
              <p className="mt-4 text-sm leading-6 text-muted">
                If a trust signal is not real, do not publish it. A simple honest
                website is better than a polished fake one. MedSite's{' '}
                <Link
                  to="/founder"
                  className="font-semibold text-forest underline-offset-4 hover:underline"
                >
                  founder-led process
                </Link>{' '}
                keeps scope and claims grounded before the build starts.
              </p>
            </aside>
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <SectionIntro
            eyebrow="Patient action"
            title="Patient action checklist"
            text="A clinic website should make the next step obvious, especially on mobile."
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {actionGroups.map(({ title, text, icon: Icon }) => (
              <article key={title} className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
                <span className="grid size-11 place-items-center rounded-full bg-[#e5f5da] text-forest">
                  <Icon className="size-5" strokeWidth={2.4} />
                </span>
                <h3 className="mt-4 text-xl font-semibold leading-tight">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-5">
            <EditorialImage
              src="/clinic-checklist-images/mobile-patient-actions.svg"
              alt="Illustration showing mobile-first clinic website actions for call, WhatsApp, appointment request, and directions."
              label="Action path"
              caption="For many Indian clinics, the most important mobile features are visible call, WhatsApp, appointment, and map actions."
              compact
            />
          </div>
          <p className="mt-5 rounded-[24px] border border-[#dbe5d4] bg-[#fbfcf8] p-5 text-sm leading-6 text-muted">
            Not every clinic needs dashboards, portals, EMR, billing, prescription
            systems, or full booking software on day one. Read more about{' '}
            <Link
              to="/appointment-focused-clinic-websites"
              className="font-semibold text-forest underline-offset-4 hover:underline"
            >
              appointment-focused clinic websites
            </Link>{' '}
            when the website needs follow-up flow beyond basic enquiry.
          </p>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.68fr)_minmax(320px,0.48fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="SEO basics"
                title="SEO and local visibility basics"
                text="SEO starts with a site that search engines and patients can understand. It does not start with stuffing keywords into every page."
              />
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {seoBasics.map((item) => (
                  <p key={item} className="flex gap-3 rounded-2xl border border-[#dbe5d4] bg-white p-3 text-sm leading-6 text-muted">
                    <SearchCheck className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.4} />
                    {item}
                  </p>
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-muted">
                This is website readiness, not a full SEO guide. For deeper planning,
                see the{' '}
                <Link
                  to="/clinic-website-seo"
                  className="font-semibold text-forest underline-offset-4 hover:underline"
                >
                  clinic website SEO foundation
                </Link>
                . For channel boundaries, compare the{' '}
                <Link
                  to="/clinic-website-vs-platforms"
                  className="font-semibold text-forest underline-offset-4 hover:underline"
                >
                  clinic website vs platforms
                </Link>
                .
              </p>
            </div>
            <div className="grid gap-5">
              <EditorialImage
                src="/clinic-checklist-images/local-seo-map.svg"
                alt="Illustration of clinic local visibility with a map pin, profile card, review cue, and checklist."
                label="Local SEO readiness"
                caption="Website details, map details, profile details, and review paths should tell the same story."
                compact
              />
              <SeoVisual />
              <div className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]">
                <p className="text-sm font-semibold uppercase text-accent">
                  Official references
                </p>
                <div className="mt-4 grid gap-3">
                  {officialReferences.map((reference) => (
                    <a
                      key={reference.href}
                      href={reference.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold text-forest hover:bg-[#f4faf0]"
                    >
                      {reference.label}
                      <ExternalLink className="size-4 shrink-0" strokeWidth={2.4} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <SectionIntro
            eyebrow="Before build"
            title="What content should clinics prepare before website build?"
            text="Better inputs make the website clearer. A designer can improve structure and presentation, but real clinic details still need to come from the clinic."
          />
          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(320px,0.48fr)_minmax(0,0.68fr)] lg:items-start">
            <div className="grid gap-5">
              <PhotoPanel
                src={liveImages.mobile}
                alt="Healthcare team using a tablet and notes, representing clinic content preparation for a website."
                label="Content inputs"
                caption="Good website structure still depends on real clinic material: photos, bios, services, FAQs, and contact details."
              />
              <PrepVisual />
            </div>
            <div>
              <div className="grid gap-2 sm:grid-cols-2">
                {contentPrep.map((item) => (
                  <p key={item} className="flex gap-3 rounded-2xl border border-[#dbe5d4] bg-white p-3 text-sm leading-6 text-muted">
                    <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.8} />
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro
              eyebrow="Feature phases"
              title="Must-have vs nice-to-have vs advanced clinic website features"
              text="Most small clinics should not start by overbuilding advanced systems. Plan the launch first, then add workflow features when volume justifies them."
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <PrimaryCta />
              <SecondaryCta />
            </div>
          </div>
          <div
            role="img"
            aria-label="Feature matrix comparing must-have launch features, growth features, and advanced clinic website system features."
            className="grid gap-4 lg:grid-cols-3"
          >
            {featureMatrix.map((column, index) => (
              <article key={column.title} className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
                <p className="text-sm font-semibold uppercase text-accent">Phase {index + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold leading-tight">{column.title}</h3>
                <div className="mt-5 grid gap-2">
                  {column.items.map((item) => (
                    <p key={item} className="flex gap-3 text-sm leading-6 text-muted">
                      <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.8} />
                      {item}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 rounded-[24px] border border-[#dbe5d4] bg-[#fbfcf8] p-5 text-sm leading-6 text-muted">
            Scope affects cost. Use the{' '}
            <Link
              to="/clinic-website-cost-india"
              className="font-semibold text-forest underline-offset-4 hover:underline"
            >
              clinic website cost in India
            </Link>{' '}
            guide or{' '}
            <Link
              to="/pricing"
              className="font-semibold text-forest underline-offset-4 hover:underline"
            >
              see package direction
            </Link>{' '}
            before choosing advanced features.
          </p>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <SectionIntro
            eyebrow="Avoid"
            title="What to avoid on a clinic website"
            text="A clinic website should be honest before it is aggressive. Trust matters more than tricks."
          />
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {avoidItems.map((item) => (
              <p key={item} className="flex gap-3 rounded-2xl border border-[#dbe5d4] bg-white p-3 text-sm leading-6 text-muted">
                <X className="mt-1 size-4 shrink-0 text-[#d86443]" strokeWidth={2.4} />
                {item}
              </p>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-7 lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.52fr)_minmax(0,0.68fr)] lg:items-start">
              <div>
                <SectionIntro
                  eyebrow="MedSite process"
                  title="How MedSite uses this checklist"
                  text="MedSite uses a practical checklist before recommending a clinic website scope. The goal is not to sell every clinic the largest package."
                />
                <p className="mt-5 text-sm leading-6 text-muted">
                  The goal is to understand whether the clinic needs a focused launch
                  website, an appointment-focused website, or an automation system.
                  You can also review{' '}
                  <Link
                    to="/work"
                    className="font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    MedSite work
                  </Link>{' '}
                  and the{' '}
                  <Link
                    to="/founder"
                    className="font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    founder-led process
                  </Link>
                  .
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <PrimaryCta />
                  <SecondaryCta />
                </div>
              </div>
              <div className="grid gap-4">
                {packageMap.map((item) => (
                  <article key={item.name} className="rounded-[22px] border border-[#dbe5d4] bg-[#fbfcf8] p-4">
                    <p className="text-sm font-semibold uppercase text-accent">{item.price}</p>
                    <h3 className="mt-2 text-xl font-semibold leading-tight">{item.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Clinic website checklist FAQs
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Questions clinics ask before building.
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
                    <CircleHelp className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={2.4} />
                    {faq.question}
                  </span>
                  <ArrowDown className="mt-1 size-4 shrink-0 transition-transform group-open:rotate-180" strokeWidth={2.5} />
                </summary>
                <p className="mt-4 max-w-4xl text-sm leading-6 text-muted">{faq.answer}</p>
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
                  <ClipboardList className="size-3.5" strokeWidth={2.4} />
                  Use this checklist before building
                </div>
                <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  Use this checklist before building your clinic website
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/74 sm:text-base sm:leading-7">
                  Share your clinic type, services, current website status,
                  preferred contact method, and budget direction. MedSite will help
                  you understand whether you need a {pricingAmounts.clinicLaunch}{' '}
                  launch website, {pricingAmounts.appointmentGrowth}{' '}
                  appointment-focused website, or {pricingAmounts.clinicAutomation}{' '}
                  automation system.
                </p>
                <Link
                  to={site.auditOptionPath}
                  className="mt-4 inline-flex text-sm font-semibold text-white/72 underline-offset-4 hover:text-white hover:underline"
                >
                  Already have a weak or outdated site? Need an Existing Website Audit?
                </Link>
                <Link
                  to="/clinic-website-redesign"
                  className="mt-3 inline-flex text-sm font-semibold text-white/72 underline-offset-4 hover:text-white hover:underline"
                >
                  Read the clinic website redesign guide
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <Link
                  to={site.planQuotePath}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-forest transition-transform hover:scale-[1.03] sm:w-auto sm:px-6"
                >
                  Get Clinic Website Plan & Quote
                  <ArrowUpRight className="size-4" strokeWidth={2.5} />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/28 bg-white px-5 py-3 text-center text-sm font-semibold text-forest transition-transform hover:scale-[1.03] hover:bg-[#f4faf0] sm:w-auto sm:px-6"
                >
                  View Pricing
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/22 bg-white/8 px-5 py-3 text-center text-sm font-semibold text-white transition-transform hover:scale-[1.03] hover:bg-white/12 sm:w-auto sm:px-6"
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
