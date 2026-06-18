import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  CircleHelp,
  ExternalLink,
  FileCheck2,
  FileText,
  LayoutDashboard,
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

const pagePath = '/doctor-website-design'

const visuals = {
  hero: {
    src: '/doctor-website-images/doctor-website-design-readyflow.svg',
    alt: 'Doctor website design mockup showing doctor profile, specialty, call button, WhatsApp button, appointment request, and clinic location.',
    width: 960,
    height: 680,
  },
  comparison: {
    src: '/doctor-website-images/doctor-vs-clinic-website-comparison.svg',
    alt: 'Side-by-side comparison of a doctor website focused on personal credibility and a clinic website focused on clinic brand, team, services, and operations.',
    width: 960,
    height: 620,
  },
  homepage: {
    src: '/doctor-website-images/doctor-homepage-wireframe-readyflow.svg',
    alt: 'Wireframe of a doctor website homepage showing doctor name, specialty, profile section, consultation areas, call button, WhatsApp button, and appointment request.',
    width: 820,
    height: 560,
  },
  profile: {
    src: '/doctor-website-images/doctor-profile-page-wireframe-readyflow.svg',
    alt: 'Wireframe of a doctor profile page showing doctor photo, bio, qualifications, consultation focus, locations, timings, and appointment CTA.',
    width: 820,
    height: 560,
  },
  appointmentFlow: {
    src: '/doctor-website-images/doctor-patient-appointment-flow.svg',
    alt: 'Diagram showing patient journey from Google Business Profile, Practo, or Instagram to doctor website, then call, WhatsApp, appointment request, confirmation, and review request.',
    width: 960,
    height: 520,
  },
  localVisibility: {
    src: '/doctor-website-images/doctor-local-visibility-website-gbp.svg',
    alt: 'Diagram showing doctor website connected to Google Business Profile, local search, map listing, service pages, reviews, and appointment enquiry actions.',
    width: 880,
    height: 560,
  },
  contentPrep: {
    src: '/doctor-website-images/doctor-website-content-prep-checklist.svg',
    alt: 'Checklist of content doctors should prepare before website build, including photo, bio, qualifications, services, locations, timings, Google Maps, WhatsApp, and FAQs.',
    width: 880,
    height: 620,
  },
  featureMatrix: {
    src: '/doctor-website-images/doctor-website-feature-matrix.svg',
    alt: 'Feature matrix comparing must-have, growth, and advanced features for a doctor website.',
    width: 960,
    height: 600,
  },
} as const

const audienceItems = [
  'Independent doctors and specialists',
  'Consultants with one or more practice locations',
  'Private-practice owners who need an owned website',
  'Doctors relying too much on Practo, Google Business Profile, Instagram, or hospital pages',
  'Doctors who need call, WhatsApp, directions, and appointment enquiry flow without overbuilt software',
]

const comparisonColumns = [
  {
    title: 'Doctor website',
    text: 'Centered around one doctor or specialist: name, profile, qualifications, consultation areas, timings, locations, and personal authority.',
    icon: UserRoundCheck,
  },
  {
    title: 'Clinic website',
    text: 'Centered around a clinic brand: multiple doctors, departments, services, facilities, staff handoffs, and broader clinic operations.',
    icon: Stethoscope,
  },
  {
    title: 'Directories, GBP, social',
    text: 'Useful for discovery, but limited in content depth, layout control, ownership, service detail, and follow-up journey.',
    icon: SearchCheck,
  },
]

const whyItems = [
  {
    title: 'Personal credibility',
    text: 'A doctor website gives you space for your bio, qualifications, consultation areas, care approach, and real contact details.',
    icon: BadgeCheck,
  },
  {
    title: 'Owned online presence',
    text: 'Profiles on third-party platforms can help discovery, but your website is the stable source that other channels can point to.',
    icon: ShieldCheck,
  },
  {
    title: 'Better patient clarity',
    text: 'Patients can understand services, location, timings, and next steps before calling or sending a WhatsApp message.',
    icon: FileText,
  },
  {
    title: 'Easier appointment enquiries',
    text: 'A mobile-first website can make call, WhatsApp, map, and appointment request actions obvious at the right moment.',
    icon: Phone,
  },
]

const essentialPages = [
  ['Homepage', 'Introduce the doctor quickly with name, specialty, short intro, service overview, location cues, and primary CTA.'],
  ['About / doctor profile', 'Build trust with a real photo, qualifications, consultation focus, bio, approach, and clinic or hospital association.'],
  ['Services or consultation areas', 'Explain what the doctor handles in plain language, with next-step CTAs and FAQs where useful.'],
  ['Location and contact', 'Show address, Google Maps, phone, WhatsApp, timings, directions, and a short enquiry path.'],
  ['Appointment or enquiry page', 'Offer a simple form with preferred date or time, phone alternatives, and a clear confirmation expectation.'],
  ['FAQ and privacy pages', 'Answer common patient questions and add privacy or policy pages when forms collect personal details.'],
]

const homepageChecklist = [
  'doctor name and specialty',
  'short credibility intro',
  'primary CTA',
  'call and WhatsApp buttons',
  'appointment request link',
  'consultation areas',
  'location and timings',
  'real photo or clean professional visual',
  'footer contact details',
]

const profileChecklist = [
  'real doctor name',
  'professional photo',
  'qualifications',
  'specializations',
  'experience context without unsupported claims',
  'hospital or clinic association',
  'consultation approach',
  'languages if useful',
  'appointment or contact CTA',
]

const trustItems = [
  'real doctor identity',
  'real location and timings',
  'qualifications and specializations',
  'public registration details if the doctor wants to show them',
  'genuine reviews only',
  'Google Business Profile link if available',
  'patient-friendly service explanations',
  'privacy note where forms exist',
]

const avoidTrustItems = [
  'fake reviews',
  'stock doctor identity',
  'fake awards or experience claims',
  'guaranteed cure language',
  'unsupported best doctor claims',
  'copied treatment content',
]

const actionGroups = [
  {
    title: 'Basic doctor website',
    text: 'Click-to-call, click-to-WhatsApp, short enquiry form, Google Maps or directions, contact details in header/footer, and clear timings.',
    icon: Phone,
  },
  {
    title: 'Appointment-focused doctor website',
    text: 'Appointment request form, confirmation email, reminder setup, follow-up email flow, Google review request flow, and simple lead tracking.',
    icon: FileCheck2,
  },
  {
    title: 'Advanced system',
    text: 'Dashboard, staff login, appointment status tracking, review tracking, WhatsApp or SMS API integrations, and optional automation when volume justifies it.',
    icon: LayoutDashboard,
  },
]

const seoItems = [
  'doctor name in important places',
  'service or consultation pages',
  'location and clinic address',
  'Google Business Profile alignment',
  'consistent phone, address, and timings',
  'clear titles and meta descriptions',
  'logical H1 and H2 headings',
  'internal links',
  'descriptive image alt text',
  'mobile-friendly layout',
  'fast loading',
  'sitemap, robots.txt, and Search Console setup',
  'accurate structured data if appropriate',
]

const contentPrepItems = [
  'full doctor name',
  'professional photo',
  'short bio',
  'qualifications',
  'specializations',
  'consultation areas',
  'services or treatments list',
  'clinic or hospital locations',
  'consultation timings',
  'phone and WhatsApp number',
  'Google Maps and Google Business Profile links',
  'Practo, directory, or social links if useful',
  'FAQs and appointment process',
  'privacy or policy notes',
]

const featureGroups = [
  {
    title: 'Must-have for most doctors',
    items: ['clear homepage', 'doctor profile', 'services', 'contact page', 'mobile-first design', 'click-to-call', 'WhatsApp button', 'enquiry form', 'Google Maps', 'basic SEO setup'],
  },
  {
    title: 'Useful for growth',
    items: ['appointment request form', 'confirmation email', 'reminder emails', 'follow-up emails', 'Google review request flow', 'simple lead tracking', 'FAQ pages', 'deeper service pages'],
  },
  {
    title: 'Advanced, only when needed',
    items: ['dashboard', 'staff login', 'appointment status tracking', 'WhatsApp or SMS API', 'AI voice/calling', 'analytics dashboard', 'patient portal', 'EMR/EHR', 'billing', 'prescriptions'],
  },
]

const avoidItems = [
  'fake reviews or patient stories',
  'fake doctor photos or stock identity',
  'unsupported medical claims',
  'guaranteed cure, ranking, patient, or enquiry claims',
  'copied treatment content',
  'hidden phone or WhatsApp actions',
  'long forms collecting unnecessary sensitive details',
  'spammy keyword stuffing',
  'thin city or specialty doorway pages',
  'heavy popups and slow scripts',
  'overbuilt dashboards when the doctor only needs enquiries',
]

const packageFits = [
  {
    name: 'Clinic Launch Website',
    price: pricingAmounts.clinicLaunch,
    text: 'Best for independent doctors who need a professional website with profile, services, contact actions, Google Maps, enquiry form, and basic SEO.',
  },
  {
    name: 'Appointment Growth Website',
    price: pricingAmounts.appointmentGrowth,
    text: 'Best for doctors who want appointment request forms, confirmation emails, reminders, Google review request flow, and simple lead tracking.',
  },
  {
    name: 'Clinic Automation System',
    price: pricingAmounts.clinicAutomation,
    text: 'Best for larger practices where staff need dashboards, enquiry status, appointment status, tracking, and optional automation.',
  },
]

const officialReferences = [
  ['Google SEO Starter Guide', referenceLinks.googleSeoStarterGuide],
  ['Google Business Profile Help', referenceLinks.googleBusinessProfileLocalRanking],
  ['Google review guidance', referenceLinks.googleBusinessProfileReviews],
  ['Google structured data docs', referenceLinks.googleStructuredData],
  ['Schema.org Physician type', 'https://schema.org/Physician'],
]

const faqs = [
  ['What should a doctor website include?', "A doctor website should include the doctor's name, specialty, qualifications, profile, consultation areas, clinic location, timings, phone or WhatsApp actions, and an appointment or enquiry path."],
  ['Does an independent doctor need a website?', 'Yes, if the doctor wants an owned place to explain qualifications, services, locations, and consultation process. Google Business Profile, Practo, and Instagram can help discovery, but they do not replace a full owned website.'],
  ['What is the difference between a doctor website and a clinic website?', "A doctor website focuses on one doctor's personal credibility, profile, qualifications, and consultation flow. A clinic website focuses on the clinic brand, multiple services, multiple doctors, and broader clinic operations."],
  ['Should a doctor website have appointment booking?', 'A doctor website should at least have an appointment request or enquiry form. Full real-time booking software is optional and only makes sense if the doctor or staff can manage confirmed slots.'],
  ['Does a doctor website need WhatsApp and call buttons?', 'For many doctors in India, yes. Click-to-call and WhatsApp buttons reduce friction, especially on mobile, and make it easier for patients to ask questions or request appointments.'],
  ['Should a doctor website have separate service pages?', "Yes, if the doctor offers multiple major consultation areas or treatments. Separate service pages help patients understand the doctor's expertise and support better website structure."],
  ['Can one doctor start with a basic website?', 'Yes. Many independent doctors can start with a focused website containing a homepage, profile, services, contact page, map, call/WhatsApp actions, enquiry form, and basic SEO.'],
  ['What should be on a doctor profile page?', 'A doctor profile page should include a real photo, short bio, qualifications, specializations, consultation areas, clinic locations, timings, and a clear appointment or contact CTA.'],
  ['Is a doctor website useful if I already have Practo or hospital profiles?', 'Yes. Third-party profiles help discovery, but your website lets you control your full profile, services, FAQs, contact actions, and patient journey.'],
  ['Does a doctor website help with Google visibility?', "A well-structured doctor website can support Google visibility by giving search engines useful content about the doctor's name, specialty, services, location, and contact details. It does not guarantee rankings."],
  ['What content should doctors prepare before website build?', 'Doctors should prepare their name, photo, bio, qualifications, specializations, services, locations, timings, phone number, WhatsApp number, Google Maps link, FAQs, and appointment process.'],
  ['How much does a doctor website cost?', `At MedSite, a focused doctor website can fit the ${pricingAmounts.clinicLaunch} launch scope, appointment-focused websites fit the ${pricingAmounts.appointmentGrowth} scope, and larger automation systems start from ${pricingAmounts.clinicAutomation}.`],
  ['Can MedSite build websites for specialists?', 'Yes. MedSite can build doctor websites for specialists such as dentists, dermatologists, eye doctors, cardiologists, physiotherapists, gynecologists, pediatricians, and other consultants without creating separate thin specialty pages.'],
  ['Can appointment reminders or review requests be added later?', 'Yes. Appointment reminders, follow-up emails, Google review request flow, and lead tracking can be added through the Appointment Growth scope or a later upgrade.'],
  ['What should doctors avoid on their website?', 'Doctors should avoid fake reviews, stock identities, unsupported medical claims, copied treatment content, keyword stuffing, hidden contact details, and forms that ask for unnecessary sensitive medical information.'],
  ['Do you guarantee patients or rankings?', 'No. MedSite does not guarantee patients, rankings, leads, traffic, appointment volume, or AI recommendations. The goal is to build a clear, trustworthy, mobile-friendly website foundation.'],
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
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-forest shadow-[0_14px_34px_rgb(168_231_127_/_24%)] transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto sm:px-6"
    >
      {children}
      <ArrowUpRight className="size-4" strokeWidth={2.5} />
    </Link>
  )
}

function SecondaryCta({ to = '/pricing', children = 'View Pricing' }: { to?: string; children?: string }) {
  return (
    <Link
      to={to}
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-forest/30 bg-white px-5 py-3 text-center text-sm font-semibold text-forest transition-transform hover:scale-[1.03] hover:bg-[#f4faf0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto sm:px-6"
    >
      {children}
      <ArrowRight className="size-4" strokeWidth={2.5} />
    </Link>
  )
}

function WhatsAppCta() {
  return (
    <a
      href={businessLinks.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#cbd9c2] bg-white px-5 py-3 text-center text-sm font-semibold text-forest transition-transform hover:scale-[1.03] hover:bg-[#f4faf0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto sm:px-6"
    >
      <WhatsAppIcon className="size-4 text-[#11a05b]" />
      Message on WhatsApp
    </a>
  )
}

function SectionIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string
  title: string
  text?: ReactNode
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

function VisualImage({
  image,
  caption,
  className = '',
}: {
  image: (typeof visuals)[keyof typeof visuals]
  caption: string
  className?: string
}) {
  return (
    <figure
      className={`overflow-hidden rounded-[26px] border border-[#dbe5d4] bg-white shadow-[0_18px_54px_rgb(6_40_31_/_7%)] ${className}`}
    >
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className="h-auto w-full bg-[#f6f9f2] object-contain"
        loading="eager"
        decoding="async"
      />
      <figcaption className="border-t border-[#dbe5d4] bg-white px-5 py-4 text-sm font-semibold leading-6 text-forest">
        {caption}
      </figcaption>
    </figure>
  )
}

function Checklist({ items }: { items: string[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item}
          className="flex items-start gap-3 rounded-2xl border border-[#dbe5d4] bg-white p-4 text-sm font-semibold leading-6 text-forest"
        >
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#e5f5da]">
            <Check className="size-3.5" strokeWidth={2.8} />
          </span>
          {item}
        </div>
      ))}
    </div>
  )
}

export function DoctorWebsiteDesignPage() {
  useEffect(() => {
    document.title = 'Doctor Website Design for Independent Doctors | MedSite'
    setMetaTag(
      'description',
      'Doctor website design for independent doctors in India: profile, qualifications, services, call and WhatsApp actions, appointment enquiry flow, SEO basics, packages, and FAQs.',
    )
    setMetaTag('og:title', 'Doctor Website Design for Independent Doctors', 'property')
    setMetaTag(
      'og:description',
      'A practical guide to doctor websites built around personal credibility, service clarity, mobile actions, and appointment enquiry flow.',
      'property',
    )
    setCanonical(pagePath)
    setJsonLd('doctor-website-design-schema', [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Doctor Website Design for Independent Doctors',
        description:
          'A practical MedSite guide to doctor website design, including credibility, essential pages, appointment enquiry flow, SEO basics, pricing direction, and FAQs.',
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
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.siteUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Doctor Website Design',
            item: `${site.siteUrl}${pagePath}`,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Doctor Website Design',
        provider: {
          '@type': 'Organization',
          name: site.siteName,
          url: site.siteUrl,
        },
        areaServed: 'India',
        serviceType: 'Website design and appointment enquiry website setup for doctors',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: answer,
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
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.86fr)_minmax(380px,0.5fr)] lg:items-center">
            <div className="max-w-4xl">
              <p className="text-sm font-semibold uppercase text-accent">
                Doctor website design India
              </p>
              <h1 className="mt-4 text-[clamp(2.35rem,8vw,5rem)] font-bold leading-[0.98]">
                Doctor Website Design for Independent Doctors
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-7 text-muted sm:text-xl sm:leading-8">
                If you are an independent doctor, specialist, or consultant,
                your website should do more than look professional. It should
                explain who you are, what you treat, where patients can consult
                you, and how they can take the next step through call,
                WhatsApp, directions, or an appointment request.
              </p>
              <div className="mt-6 rounded-[26px] border border-[#dbe5d4] bg-white p-5 text-base font-semibold leading-7 shadow-[0_18px_54px_rgb(6_40_31_/_6%)] sm:p-6 sm:text-lg sm:leading-8">
                A doctor website should include the doctor's name, specialty,
                qualifications, profile, consultation areas, clinic location,
                timings, phone or WhatsApp actions, and an appointment or
                enquiry path. The goal is to build personal credibility and make
                it easy for patients to contact the doctor without relying only
                on third-party profiles.
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <PrimaryCta />
                <SecondaryCta />
                <WhatsAppCta />
              </div>
              <p className="mt-5 text-sm font-semibold text-muted">
                Personal credibility - Appointment enquiry flow - No fake
                ranking or patient guarantees
              </p>
            </div>
            <VisualImage
              image={visuals.hero}
              caption="Doctor website mockup built around profile, specialty, location, and easy patient actions."
            />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-7 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.48fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Fit"
                title="Who this doctor website design page is for"
                text="This page is for doctors who want an owned website centered around personal credibility, consultation areas, and patient enquiry flow."
              />
              <div className="mt-6">
                <Checklist items={audienceItems} />
              </div>
            </div>
            <aside className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)] sm:p-6">
              <p className="text-sm font-semibold uppercase text-accent">
                Doctor vs clinic scope
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                If you run a multi-doctor clinic or need a full clinic-brand
                website, see our{' '}
                <Link
                  to="/clinic-website-design"
                  className="font-semibold text-forest underline-offset-4 hover:underline"
                >
                  clinic website design
                </Link>{' '}
                page. This page is specifically for a website for doctors where
                one doctor's profile, services, and appointment path carry the
                page.
              </p>
            </aside>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.52fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Comparison"
                title="Doctor website vs clinic website: what is the difference?"
                text={
                  <>
                    A Google Business Profile, Practo profile, hospital page,
                    or Instagram account can help people discover you. But your
                    own doctor website is the place where you control the full
                    story, service details, contact options, and appointment
                    path. For a wider comparison, see{' '}
                    <Link
                      to="/clinic-website-vs-platforms"
                      className="font-semibold text-forest underline-offset-4 hover:underline"
                    >
                      clinic website vs platforms
                    </Link>
                    .
                  </>
                }
              />
              <div className="mt-6 grid gap-4">
                {comparisonColumns.map(({ title, text, icon: Icon }) => (
                  <article
                    key={title}
                    className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
                  >
                    <div className="flex items-start gap-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e5f5da]">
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
            <VisualImage
              image={visuals.comparison}
              caption="A doctor website is more personal; a clinic website is broader; third-party profiles support discovery."
            />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <SectionIntro
            eyebrow="Why it matters"
            title="Why independent doctors need their own website"
            text="Not every doctor needs a complex system. But a well-structured personal website can become the stable home base behind Google, referrals, directories, social profiles, and patient conversations."
          />
          <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {whyItems.map(({ title, text, icon: Icon }) => (
              <article
                key={title}
                className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
              >
                <span className="grid size-10 place-items-center rounded-full bg-[#e5f5da]">
                  <Icon className="size-5" strokeWidth={2.4} />
                </span>
                <h3 className="mt-4 text-lg font-semibold leading-tight">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.56fr)_minmax(0,0.54fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Page structure"
                title="Essential pages for a doctor website"
                text={
                  <>
                    A simple doctor website does not need a patient portal,
                    EMR, billing system, prescription system, or full clinic
                    dashboard by default. Start with the pages patients actually
                    need. For the broader clinic version, use the{' '}
                    <Link
                      to="/what-should-a-clinic-website-include"
                      className="font-semibold text-forest underline-offset-4 hover:underline"
                    >
                      clinic website checklist
                    </Link>
                    . If the doctor site needs deeper pages for major services,
                    use the{' '}
                    <Link
                      to="/treatment-pages-for-clinic-seo"
                      className="font-semibold text-forest underline-offset-4 hover:underline"
                    >
                      treatment-page SEO guide
                    </Link>
                    .
                  </>
                }
              />
              <div className="mt-6 grid gap-3">
                {essentialPages.map(([title, text]) => (
                  <article
                    key={title}
                    className="rounded-2xl border border-[#dbe5d4] bg-white p-4 shadow-[0_12px_36px_rgb(6_40_31_/_4%)]"
                  >
                    <h3 className="text-base font-semibold leading-tight">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                  </article>
                ))}
              </div>
              <div className="mt-6">
                <PrimaryCta />
              </div>
            </div>
            <div className="grid gap-5">
              <VisualImage
                image={visuals.homepage}
                caption="Homepage structure: doctor name, specialty, action buttons, services, profile preview, and location."
              />
              <VisualImage
                image={visuals.profile}
                caption="Profile structure: real photo area, bio, qualifications, focus areas, locations, and appointment CTA."
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Homepage and profile"
                title="Doctor homepage and profile checklist"
                text="For a doctor website, the homepage and profile page carry most of the trust load. Patients should quickly know who the doctor is, what they specialize in, and how to consult."
              />
              <div className="mt-6 grid gap-5">
                <div>
                  <h3 className="mb-3 text-lg font-semibold">Homepage checklist</h3>
                  <Checklist items={homepageChecklist} />
                </div>
                <div>
                  <h3 className="mb-3 text-lg font-semibold">Profile checklist</h3>
                  <Checklist items={profileChecklist} />
                </div>
              </div>
            </div>
            <aside className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)] sm:p-6">
              <p className="text-sm font-semibold uppercase text-accent">
                Trust and credibility
              </p>
              <h3 className="mt-3 text-2xl font-semibold leading-tight">
                A doctor website should feel real, current, and verifiable.
              </h3>
              <div className="mt-5">
                <Checklist items={trustItems} />
              </div>
              <div className="mt-6 rounded-[22px] border border-[#f0d4c4] bg-[#fff9f3] p-4">
                <p className="text-sm font-semibold uppercase text-[#af4d1d]">
                  What not to fake
                </p>
                <div className="mt-3 grid gap-2">
                  {avoidTrustItems.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-sm font-semibold text-forest">
                      <X className="mt-0.5 size-4 shrink-0 text-[#af4d1d]" strokeWidth={2.6} />
                      {item}
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-6 text-muted">
                  A simple honest doctor website is stronger than a polished
                  website built on fake trust signals.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.52fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Patient action"
                title="Patient action flow: call, WhatsApp, or appointment request"
                text={
                  <>
                    Patients should not have to search for how to contact the
                    doctor. The website should make the next step obvious on
                    every important page. A simple appointment request form is
                    different from full real-time booking software, and many
                    independent doctors can start with a request form and
                    confirm manually. For deeper workflow scope, see{' '}
                    <Link
                      to="/appointment-focused-clinic-websites"
                      className="font-semibold text-forest underline-offset-4 hover:underline"
                    >
                      appointment-focused clinic websites
                    </Link>
                    .
                  </>
                }
              />
              <div className="mt-6 grid gap-4">
                {actionGroups.map(({ title, text, icon: Icon }) => (
                  <article
                    key={title}
                    className="rounded-[22px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
                  >
                    <div className="flex items-start gap-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e5f5da]">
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
            <VisualImage
              image={visuals.appointmentFlow}
              caption="Patient flow from discovery to doctor website, contact action, appointment request, follow-up, and review request."
            />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.56fr)_minmax(0,0.54fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="SEO basics"
                title="Doctor website SEO and local visibility basics"
                text={
                  <>
                    SEO for a doctor website starts with accurate, useful,
                    patient-friendly content. It does not start with stuffing
                    "best doctor" into every heading. For the full clinic SEO
                    foundation, read our{' '}
                    <Link
                      to="/clinic-website-seo"
                      className="font-semibold text-forest underline-offset-4 hover:underline"
                    >
                      clinic website SEO
                    </Link>{' '}
                    guide.
                  </>
                }
              />
              <div className="mt-6">
                <Checklist items={seoItems} />
              </div>
              <div className="mt-6 rounded-[24px] border border-[#dbe5d4] bg-white p-5">
                <p className="text-sm font-semibold uppercase text-accent">
                  Official references
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {officialReferences.map(([label, href]) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold text-forest hover:bg-[#f4faf0]"
                    >
                      {label}
                      <ExternalLink className="size-4 shrink-0" strokeWidth={2.4} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <VisualImage
              image={visuals.localVisibility}
              caption="Local visibility improves when the doctor website, Google Business Profile, service pages, maps, and reviews stay aligned."
            />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.54fr)_minmax(0,0.56fr)] lg:items-start">
            <VisualImage
              image={visuals.contentPrep}
              caption="The website becomes stronger when the doctor provides real inputs, not generic filler."
            />
            <div>
              <SectionIntro
                eyebrow="Before build"
                title="What doctors should prepare before website build"
                text="A designer can structure the page, but the credibility has to come from accurate doctor and practice details."
              />
              <div className="mt-6">
                <Checklist items={contentPrepItems} />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.52fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Feature scope"
                title="Must-have vs nice-to-have vs advanced doctor website features"
                text="Most independent doctors should not start with advanced systems unless they already have enough enquiry volume or staff workflow complexity."
              />
              <div className="mt-6 grid gap-4 lg:grid-cols-3">
                {featureGroups.map((group) => (
                  <article
                    key={group.title}
                    className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
                  >
                    <h3 className="text-lg font-semibold leading-tight">{group.title}</h3>
                    <ul className="mt-4 grid gap-2">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm leading-6 text-muted">
                          <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.6} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
            <VisualImage
              image={visuals.featureMatrix}
              caption="Feature scope should move from essentials to growth tools to advanced systems only when the practice needs them."
            />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.56fr)_minmax(0,0.54fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Boundaries"
                title="What to avoid on a doctor website"
                text="Doctor websites sit close to trust-sensitive healthcare decisions. Honest, clear content matters more than aggressive marketing language."
              />
              <div className="mt-6">
                <Checklist items={avoidItems} />
              </div>
            </div>
            <aside className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)] sm:p-6">
              <p className="text-sm font-semibold uppercase text-accent">
                Package and pricing direction
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-tight text-forest sm:text-4xl">
                Doctor website packages and pricing direction
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted">
                This is a quick fit guide, not a replacement for the full{' '}
                <Link
                  to="/pricing"
                  className="font-semibold text-forest underline-offset-4 hover:underline"
                >
                  pricing
                </Link>{' '}
                page or the deeper{' '}
                <Link
                  to="/clinic-website-cost-india"
                  className="font-semibold text-forest underline-offset-4 hover:underline"
                >
                  doctor website cost
                </Link>{' '}
                planning context.
              </p>
              <div className="mt-5 grid gap-4">
                {packageFits.map((item) => (
                  <article key={item.name} className="rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] p-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-base font-semibold">{item.name}</h3>
                      <p className="text-base font-bold text-forest">{item.price}</p>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-muted">
                Most independent doctors can start with the launch or
                appointment-growth scope. Domain, hosting, SMS, WhatsApp API,
                advanced content, EMR/EHR, billing, prescriptions, and medical
                records are not included by default.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <SecondaryCta />
                <PrimaryCta />
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">FAQ</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Doctor website design FAQs
            </h2>
          </div>
          <div className="grid gap-3">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-[22px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-semibold leading-tight">
                  <span className="flex items-start gap-3">
                    <CircleHelp className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={2.5} />
                    {question}
                  </span>
                  <ArrowRight
                    className="mt-1 size-4 shrink-0 transition-transform group-open:rotate-90"
                    strokeWidth={2.5}
                  />
                </summary>
                <p className="mt-4 max-w-4xl text-sm leading-6 text-muted">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pb-10 pt-6 sm:pb-12 lg:pb-14">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="overflow-hidden rounded-[26px] border border-[#dbe5d4] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-5 text-white shadow-[0_22px_70px_rgb(6_40_31_/_12%)] sm:p-6 lg:p-7">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,0.7fr)_minmax(300px,0.36fr)] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase text-primary">
                  Founder-led scope
                </p>
                <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  Build a doctor website around trust and appointment enquiries
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-white/76 sm:text-base sm:leading-7">
                  Share your specialty, consultation locations, services,
                  current online profiles, and preferred patient contact
                  method. MedSite will help you understand whether you need a
                  focused doctor website, an appointment-focused setup, or a
                  larger automation system. You can also read about the{' '}
                  <Link
                    to="/founder"
                    className="font-semibold text-white underline-offset-4 hover:text-primary hover:underline"
                  >
                    founder-led MedSite approach
                  </Link>
                  .
                </p>
                <Link
                  to={site.auditOptionPath}
                  className="mt-5 inline-flex text-sm font-semibold text-white/72 underline-offset-4 hover:text-primary hover:underline"
                >
                  Already have a weak doctor website? Need an Existing Website Audit?
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <PrimaryCta />
                <SecondaryCta />
                <SecondaryCta to="/contact">Contact MedSite</SecondaryCta>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  )
}
