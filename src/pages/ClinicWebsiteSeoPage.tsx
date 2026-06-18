import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  ExternalLink,
  FileText,
  Globe2,
  MapPinned,
  SearchCheck,
  Smartphone,
  Sparkles,
  Star,
} from 'lucide-react'

import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'
import { referenceLinks } from '../lib/businessLinks'
import { pricingAmounts } from '../lib/pricing'
import { site } from '../lib/site'

const seoReadyItems = [
  'Page structure',
  'Titles and headings',
  'Service pages',
  'Doctor and clinic trust content',
  'Internal links',
  'Mobile-first layout',
  'Indexable pages',
  'Basic metadata',
  'Schema-ready structure',
]

const monthlySeoItems = [
  'Ongoing content',
  'Page improvements',
  'Query analysis',
  'Search Console monitoring',
  'Review and reputation operations',
  'Local content expansion',
  'Reporting',
]

const visibilityPages = [
  {
    title: 'Home page',
    text: 'Explains the clinic, core services, location, trust signals, and primary action path.',
  },
  {
    title: 'About clinic page',
    text: 'Gives context about the clinic, care approach, facilities, and who the clinic is built to help.',
  },
  {
    title: 'Doctor profile pages',
    text: 'Support doctor website SEO with doctor name, qualifications, experience context, services handled, and clinic affiliation.',
  },
  {
    title: 'Core service pages',
    text: 'Give Google and patients clear indexable pages for major services with distinct patient intent.',
  },
  {
    title: 'Treatment pages',
    text: 'Useful when the topic deserves more explanation than a short service list. Thin keyword pages are not useful.',
  },
  {
    title: 'Contact and location page',
    text: 'Shows address, hours, phone, Google Maps, nearby context, and clear enquiry actions.',
  },
]

const specialtyExamples = [
  {
    title: 'Dental clinic SEO',
    text: 'May need separate useful pages for implants, braces, root canal treatment, cleaning, and emergency dental care.',
  },
  {
    title: 'Eye care clinic SEO',
    text: 'Often benefits from doctor profile clarity, service pages for cataract or retina care, and strong location information.',
  },
  {
    title: 'Physiotherapy clinic SEO',
    text: 'Can organize pages around pain areas, rehabilitation goals, sports injury, and repeat-visit expectations.',
  },
  {
    title: 'Dermatology clinic SEO',
    text: 'Needs careful treatment explanations, trust content, FAQs, and no unrealistic treatment promises.',
  },
  {
    title: 'Multi-speciality clinic SEO',
    text: 'Usually needs department, doctor, and service organization so patients and Google can understand the structure.',
  },
]

const packageFits = [
  {
    name: 'Clinic Launch Website',
    price: pricingAmounts.clinicLaunch,
    bestFor:
      'Clinics that need a clean website with basic SEO setup, service pages, contact clarity, WhatsApp/call actions, Google Maps, and mobile-first structure.',
  },
  {
    name: 'Appointment Growth Website',
    price: pricingAmounts.appointmentGrowth,
    bestFor:
      'Clinics that want stronger service-page structure, appointment request flow, follow-up emails, review request flow, and basic local SEO structure.',
  },
  {
    name: 'Clinic Automation System',
    price: pricingAmounts.clinicAutomation,
    bestFor:
      'Clinics with more pages, more enquiries, staff handoffs, review tracking, dashboard needs, or optional automation.',
  },
]

const notIncluded = [
  'Guaranteed rankings',
  'Guaranteed traffic',
  'Guaranteed appointments',
  'Ongoing monthly SEO',
  'Recurring content production',
  'Link building',
  'Advanced Google Business Profile management',
  'Paid ads',
  'Large reputation campaigns',
  'Medical records, billing, or prescriptions',
]

const officialReferences = [
  {
    label: 'Google SEO Starter Guide',
    href: referenceLinks.googleSeoStarterGuide,
  },
  {
    label: 'Google Business Profile local ranking guidance',
    href: referenceLinks.googleBusinessProfileLocalRanking,
  },
  {
    label: 'Google Business Profile review guidance',
    href: referenceLinks.googleBusinessProfileReviews,
  },
  {
    label: 'Google structured data introduction',
    href: referenceLinks.googleStructuredData,
  },
]

const faqs = [
  {
    question: 'What is clinic website SEO?',
    answer:
      'Clinic website SEO is the process of making a clinic website easier for search engines and patients to understand through clear site structure, useful service pages, local business alignment, trust content, and technical basics.',
  },
  {
    question: 'Is Google Business Profile enough for a clinic?',
    answer:
      'Not usually. Google Business Profile is important for Maps and local discovery, but the website is where the clinic can explain services, doctors, FAQs, treatment context, and enquiry flow in more detail.',
  },
  {
    question: 'How does a clinic website help Google visibility?',
    answer:
      'It gives Google a crawlable source of information about the clinic, services, doctors, location, and patient action paths. This supports organic search, local relevance, and clearer understanding across Search and Maps.',
  },
  {
    question: 'What pages should a clinic website have for SEO?',
    answer:
      'A practical starting structure includes a home page, about or clinic page, doctor profile page, core service pages, contact/location page, and FAQs. More pages should be added only when they answer distinct patient intent.',
  },
  {
    question: 'What should a treatment page include?',
    answer:
      'A treatment page should explain what the treatment is, who it may help, what the clinic offers, doctor or clinic context, common questions, location/contact details, and a clear next action.',
  },
  {
    question: 'Do Google reviews help clinics?',
    answer:
      'They can support trust and local prominence, but they must be genuine. Do not use fake reviews, incentives, review gating, or selective positive-only requests.',
  },
  {
    question: 'Can MedSite guarantee rankings?',
    answer:
      'No. MedSite does not guarantee rankings, traffic, appointments, or AI recommendations. The goal is to build a stronger visibility foundation and clearer website structure.',
  },
  {
    question: 'What is included in basic SEO setup?',
    answer:
      'Build-time basics include page structure, headings, titles and descriptions, service-page setup, doctor and clinic trust content, local contact clarity, mobile-first layout, indexable pages, and schema-ready structure.',
  },
  {
    question: 'What is not included in basic SEO setup?',
    answer:
      'Ongoing monthly content, link building, advanced Google Business Profile management, large reputation campaigns, paid ads, and guaranteed growth outcomes are not included by default.',
  },
  {
    question: 'What is the difference between an SEO-ready website and monthly SEO?',
    answer:
      'An SEO-ready website is the foundation built into the site during launch. Monthly SEO is ongoing work after launch, such as content expansion, page refinement, query analysis, reporting, and review operations.',
  },
  {
    question: 'Can schema help clinic websites?',
    answer:
      'Yes, structured data can help search engines understand visible page content and site hierarchy. It does not guarantee rankings, rich results, or AI visibility.',
  },
  {
    question: 'Can AI tools or AI search recommend a clinic website?',
    answer:
      'AI systems can use indexed pages and business information, but there are no magic AEO or GEO hacks. Clear, useful, indexable content remains the foundation.',
  },
  {
    question: 'Should clinics create city pages?',
    answer:
      'Not unless each page has real location-specific value. Thin city pages created only to target keywords can create doorway-page risk and do not help users.',
  },
  {
    question: 'How long does clinic SEO take?',
    answer:
      'There is no fixed timeline. Pages can take time to be crawled and indexed, and broader visibility depends on competition, page quality, local signals, reviews, and ongoing work.',
  },
]

const visualPanels = {
  seoPlanning: {
    src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=75',
    alt: 'Desk with planning notes and laptop representing clinic website SEO structure planning.',
    eyebrow: 'Website structure',
    title: 'SEO starts with how the clinic website is organized.',
  },
  localVisibility: {
    src: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=75',
    alt: 'Medical desk setup representing clinic trust details and local visibility information.',
    eyebrow: 'Local trust signals',
    title: 'Website, profile, reviews, and location details should support each other.',
  },
  technicalChecks: {
    src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=75',
    alt: 'Analytics dashboard on a screen representing technical SEO checks and website visibility review.',
    eyebrow: 'Launch checks',
    title: 'Technical SEO basics should be part of the website build, not an afterthought.',
  },
}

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

function VisualPanel({
  image,
}: {
  image: {
    src: string
    alt: string
    eyebrow: string
    title: string
  }
}) {
  return (
    <figure className="overflow-hidden rounded-[28px] border border-[#dbe5d4] bg-white shadow-[0_22px_70px_rgb(6_40_31_/_8%)]">
      <div className="relative aspect-[4/3] min-h-[220px] sm:aspect-[16/10]">
        <img
          src={image.src}
          alt={image.alt}
          loading="eager"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,31,24,0.06)_0%,rgba(0,31,24,0.74)_100%)]" />
        <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {image.eyebrow}
          </p>
          <p className="mt-2 max-w-lg text-lg font-semibold leading-tight sm:text-xl">
            {image.title}
          </p>
        </figcaption>
      </div>
    </figure>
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

function VisibilityFoundationDiagram() {
  const nodes = [
    { title: 'Clinic website', icon: Globe2 },
    { title: 'Service pages', icon: FileText },
    { title: 'Google Business Profile', icon: MapPinned },
    { title: 'Reviews', icon: Star },
    { title: 'Mobile-first structure', icon: Smartphone },
    { title: 'Schema-ready content', icon: Sparkles },
  ]

  return (
    <figure
      role="img"
      aria-label="Diagram showing how a clinic website, Google Business Profile, reviews, and service pages support Google visibility."
      className="w-full max-w-xl justify-self-center rounded-[28px] border border-[#dbe5d4] bg-white p-3 shadow-[0_28px_90px_rgb(6_40_31_/_12%)] lg:max-w-none"
    >
      <div className="rounded-[24px] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-4 text-white sm:p-5">
        <p className="text-sm font-semibold uppercase text-primary">
          clinic-google-visibility-foundation-diagram
        </p>
        <h3 className="mt-3 text-2xl font-bold leading-tight">
          Visibility starts with clear clinic information.
        </h3>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {nodes.map(({ title, icon: Icon }) => (
            <div key={title} className="rounded-2xl bg-white p-3 text-forest">
              <span className="grid size-9 place-items-center rounded-full bg-[#e5f5da]">
                <Icon className="size-4" strokeWidth={2.5} />
              </span>
              <p className="mt-3 text-sm font-semibold leading-tight">{title}</p>
            </div>
          ))}
        </div>
      </div>
    </figure>
  )
}

function GbpAlignmentDiagram() {
  return (
    <figure
      role="img"
      aria-label="Visual showing how clinic website details align with Google Business Profile and Google Maps visibility."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        clinic-website-gbp-maps-diagram
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          ['Profile', 'Name, hours, address, category, reviews'],
          ['Website', 'Services, doctor trust, FAQs, enquiry flow'],
          ['Maps', 'Location clarity, directions, phone, open status'],
        ].map(([title, text]) => (
          <div key={title} className="rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] p-4">
            <p className="text-sm font-semibold text-forest">{title}</p>
            <p className="mt-2 text-xs leading-5 text-muted">{text}</p>
          </div>
        ))}
      </div>
    </figure>
  )
}

function ServicePageStructureDiagram() {
  return (
    <figure
      role="img"
      aria-label="Wireframe of a clinic service page with title, trust signals, FAQs, internal links, and contact CTA."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        clinic-service-page-structure
      </p>
      <div className="mt-5 grid gap-3">
        {[
          ['Page title', 'Service name written for patients'],
          ['Trust', 'Doctor, clinic, location, qualifications context'],
          ['FAQs', 'Questions patients ask before contacting'],
          ['Internal links', 'Related services, doctor profile, contact page'],
          ['CTA', 'Call, WhatsApp, appointment request, map'],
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

function ReviewWorkflowDiagram() {
  return (
    <figure
      role="img"
      aria-label="Workflow showing appointment completion, review request, patient review, and clinic response."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        clinic-review-request-workflow
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {['Appointment complete', 'Genuine request', 'Patient review', 'Clinic response'].map(
          (step, index) => (
            <div key={step} className="flex items-center gap-2">
              <span className="rounded-full border border-[#dbe5d4] bg-[#f4faf0] px-3 py-2 text-xs font-semibold text-forest">
                {step}
              </span>
              {index < 3 ? <ArrowRight className="size-4 text-accent" /> : null}
            </div>
          ),
        )}
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-muted">
        Review requests should reflect real visits and real patient experience.
        They should never be fake, incentivized, or filtered only toward happy
        patients.
      </figcaption>
    </figure>
  )
}

function TechnicalChecklistDiagram() {
  const items = [
    'Mobile-first layout',
    'Crawlable links',
    'Indexable pages',
    'Sitemap',
    'robots.txt basics',
    'Search Console check',
    'Metadata',
    'Alt text',
    'Page speed basics',
  ]

  return (
    <figure
      role="img"
      aria-label="Checklist showing mobile-first layout, crawlable links, sitemap, Search Console, metadata, and alt text."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        clinic-seo-technical-foundation-checklist
      </p>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item} className="flex items-center gap-2 rounded-2xl bg-[#f4faf0] p-3 text-sm font-semibold text-forest">
            <Check className="size-4 text-accent" strokeWidth={2.6} />
            {item}
          </div>
        ))}
      </div>
    </figure>
  )
}

function SchemaAiDiagram() {
  return (
    <figure
      role="img"
      aria-label="Diagram showing page content, structured data, and indexed pages supporting search and AI visibility."
      className="rounded-[28px] border border-[#dbe5d4] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-4 text-white shadow-[0_22px_70px_rgb(6_40_31_/_10%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-primary">
        clinic-schema-ai-visibility-diagram
      </p>
      <div className="mt-5 grid gap-3">
        {[
          ['Visible content', 'Services, doctor trust, FAQs, location'],
          ['Structured clues', 'Schema-ready hierarchy and page context'],
          ['Indexed pages', 'Search and AI systems can only use what they can access'],
        ].map(([title, text]) => (
          <div key={title} className="rounded-2xl bg-white p-4 text-forest">
            <p className="text-sm font-semibold">{title}</p>
            <p className="mt-1 text-xs leading-5 text-muted">{text}</p>
          </div>
        ))}
      </div>
    </figure>
  )
}

export function ClinicWebsiteSeoPage() {
  useEffect(() => {
    document.title = 'Clinic Website SEO & Google Visibility Foundation | MedSite'
    setMetaTag(
      'description',
      'MedSite builds SEO-ready clinic websites with service pages, doctor trust content, Google Business Profile alignment, reviews, mobile-first structure, and schema-ready content without ranking guarantees.',
    )
    setMetaTag('og:title', 'Clinic Website SEO and Google Visibility Foundation', 'property')
    setMetaTag(
      'og:description',
      'Clinic websites built to help Google and patients understand your services, doctors, location, reviews, and enquiry flow.',
      'property',
    )
    setCanonical('/clinic-website-seo')
  }, [])

  return (
    <div className="overflow-hidden bg-[#f6f9f2] text-forest">
      <Section className="relative border-t border-border pb-12 pt-14 sm:pb-16 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 opacity-[0.34] [background-image:radial-gradient(circle_at_14%_18%,rgb(255_255_255_/_0.72),transparent_24%),linear-gradient(120deg,transparent_0%,rgb(6_40_31_/_0.035)_30%,transparent_54%)] [background-size:760px_520px,620px_500px]" />
        <Container className="relative max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.5fr)] lg:items-center">
            <div className="max-w-4xl min-w-0">
              <p className="text-sm font-semibold uppercase text-accent">
                Clinic website SEO
              </p>
              <h1 className="mt-4 text-[clamp(2.25rem,7vw,4.8rem)] font-bold leading-[0.98]">
                Clinic Website SEO and Google Visibility Foundation
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                MedSite builds clinic websites with the right visibility
                foundation: clear service pages, doctor and clinic trust
                content, Google Business Profile alignment, mobile-first
                structure, review flows, and schema-ready content.
              </p>
              <div className="mt-5 rounded-[24px] border border-[#dbe5d4] bg-white/84 p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
                <p className="text-sm font-semibold uppercase text-accent">
                  Direct answer
                </p>
                <p className="mt-3 text-base leading-7 text-muted">
                  Clinic website SEO is the work of making a clinic website
                  easier for Google and patients to understand through clear
                  service pages, doctor and clinic trust content, accurate
                  local-business details, mobile-friendly structure, internal
                  linking, and structured data where useful. It builds a
                  visibility foundation for Search, Maps, and AI search, but it
                  does not guarantee rankings.
                </p>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta />
                <PricingCta />
              </div>
              <p className="mt-4 text-sm font-semibold text-forest">
                Google visibility foundation - No ranking guarantees - Built
                for Indian clinics
              </p>
            </div>
            <VisibilityFoundationDiagram />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,0.65fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Plain English SEO"
                title="What clinic website SEO means"
                text="For a clinic owner, SEO should not start with jargon. It starts with whether Google and patients can understand what your clinic does, who provides the care, where the clinic is, and what page answers each important service question."
              />
              <div className="mt-6 grid gap-4 text-base leading-7 text-muted">
                <p>
                  An SEO-ready website is the foundation built during launch.
                  It includes useful page architecture, titles, headings,
                  metadata, service pages, doctor or clinic trust content,
                  internal links, mobile-first layout, indexable pages, and a
                  schema-ready structure.
                </p>
                <p>
                  Monthly SEO is different. It is ongoing work after launch:
                  content expansion, page improvements, query analysis, Search
                  Console monitoring, review and reputation operations, local
                  content expansion, and reporting. MedSite packages include
                  build-time SEO foundations, not ranking promises or an
                  unlimited monthly SEO campaign.
                </p>
                <p>
                  This page sits beside the broader{' '}
                  <Link to="/clinic-website-design" className="font-semibold text-forest underline-offset-4 hover:underline">
                    clinic website design
                  </Link>{' '}
                  pillar. The focus here is specifically Google visibility,
                  local relevance, and search-ready structure.
                </p>
              </div>
            </div>
            <div className="grid gap-4">
              <VisualPanel image={visualPanels.seoPlanning} />
              <div className="grid gap-4 md:grid-cols-2">
                <article className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
                  <h3 className="text-xl font-semibold leading-tight">
                    SEO-ready website
                  </h3>
                  <ul className="mt-4 grid gap-2">
                    {seoReadyItems.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm leading-6 text-muted">
                        <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.5} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
                <article className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
                  <h3 className="text-xl font-semibold leading-tight">
                    Monthly SEO
                  </h3>
                  <ul className="mt-4 grid gap-2">
                    {monthlySeoItems.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm leading-6 text-muted">
                        <ArrowRight className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.5} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)] sm:p-6">
            <p className="text-sm font-semibold uppercase text-accent">
              Official SEO references
            </p>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-muted">
              These external references are included for clinic owners who want
              to understand Google visibility basics from official sources.
              They are not ranking promises or shortcuts.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {officialReferences.map((reference) => (
                <a
                  key={reference.href}
                  href={reference.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold text-[#06281f] hover:bg-[#f4faf0]"
                >
                  {reference.label}
                  <ExternalLink className="size-4 shrink-0" strokeWidth={2.5} />
                </a>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,0.7fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="GBP and website"
                title="Why Google Business Profile alone is not enough"
                text="Google Business Profile is important for Maps, reviews, hours, address, and local discovery. But the profile card cannot fully explain every service, treatment, doctor profile, FAQ, trust detail, or appointment flow."
              />
              <div className="mt-6 grid gap-5 text-base leading-7 text-muted">
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    What Google Business Profile does well
                  </h3>
                  <p className="mt-2">
                    It helps patients discover the clinic locally, check hours,
                    see reviews, call, open directions, and confirm that the
                    clinic appears real and active.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    What only the website can explain clearly
                  </h3>
                  <p className="mt-2">
                    The website is the owned, crawlable place where the clinic
                    explains services, treatment pages, doctor trust, detailed
                    FAQs, location context, and enquiry actions without being
                    limited to a profile format.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    How clinic and doctor profiles should be handled
                  </h3>
                  <p className="mt-2">
                    Keep clinic details consistent, avoid confusing duplicate
                    information, and make doctor or practitioner pages accurate
                    and useful. This is practical local SEO for clinics, not a
                    trick for forcing Google Maps rankings. For channel roles,
                    see the{' '}
                    <Link to="/clinic-website-vs-platforms" className="font-semibold text-forest underline-offset-4 hover:underline">
                      clinic website vs platforms
                    </Link>{' '}
                    comparison.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid gap-4">
              <VisualPanel image={visualPanels.localVisibility} />
              <GbpAlignmentDiagram />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6">
            <SectionIntro
              eyebrow="Page architecture"
              title="The website pages that support Google visibility"
              text="Clinic SEO starts with useful page architecture, not keyword stuffing. Pages should exist because they help patients understand a real service, doctor, location, or question."
            />
          </div>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,0.5fr)] lg:items-start">
            <div className="grid gap-4 md:grid-cols-2">
              {visibilityPages.map((page) => (
                <article
                  key={page.title}
                  className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
                >
                  <h3 className="text-lg font-semibold leading-tight">
                    {page.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{page.text}</p>
                </article>
              ))}
            </div>
            <ServicePageStructureDiagram />
          </div>
          <div className="mt-6 grid gap-5 text-base leading-7 text-muted lg:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold leading-tight text-forest">
                Core service pages
              </h3>
              <p className="mt-2">
                Major clinic services should have clear, indexable pages when
                they answer distinct patient intent. A service page should not
                be a thin phrase repeated for SEO. It should explain the
                service, the clinic context, and the next action. For deeper
                planning, see our guide to{' '}
                <Link
                  to="/treatment-pages-for-clinic-seo"
                  className="font-semibold text-forest underline-offset-4 hover:underline"
                >
                  treatment pages for clinic SEO
                </Link>
                .
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold leading-tight text-forest">
                Treatment pages and when they make sense
              </h3>
              <p className="mt-2">
                Treatment pages make sense when patients need more explanation:
                what the treatment is, who it may be for, what the clinic
                offers, doctor context, common questions, location details, and
                a clear call, WhatsApp, or appointment CTA.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold leading-tight text-forest">
                Doctor profile pages and trust signals
              </h3>
              <p className="mt-2">
                Doctor profile SEO is not about stuffing a doctor name into
                every sentence. It is about accurate doctor name, qualifications,
                experience context, services handled, clinic affiliation,
                location clarity, and useful FAQs where appropriate.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold leading-tight text-forest">
                FAQ content that matches patient search intent
              </h3>
              <p className="mt-2">
                FAQs help patients and answer-style clarity. They should be
                visible on the page and genuinely useful, not hidden text or a
                rich-result trick.
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {specialtyExamples.map((item) => (
              <article key={item.title} className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]">
                <h3 className="text-lg font-semibold leading-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,0.65fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Trust and reviews"
                title="Reviews, trust, and local relevance"
                text="Google reviews can support trust and local relevance, but review work must be honest. Fake reviews, paid reviews, incentives, and selective positive-only requests should not be part of a clinic visibility strategy."
              />
              <div className="mt-6 grid gap-5 text-base leading-7 text-muted">
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    How reviews support patient trust
                  </h3>
                  <p className="mt-2">
                    Patients often compare clinics before contacting. Reviews,
                    replies, doctor trust content, clinic photos, clear service
                    pages, and location clarity all help reduce uncertainty.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    Policy-compliant review request flow
                  </h3>
                  <p className="mt-2">
                    Review requests can connect with post-appointment flows if
                    scoped. They should ask for genuine experiences, not
                    incentivized reviews or only positive feedback.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    What trust signals belong on the website
                  </h3>
                  <p className="mt-2">
                    Doctor details, clinic context, services handled, location,
                    timings, FAQs, real photos where available, and clear
                    appointment actions belong on the website. Learn how this
                    connects to enquiry flow on the{' '}
                    <Link to="/appointment-focused-clinic-websites" className="font-semibold text-forest underline-offset-4 hover:underline">
                      appointment-focused clinic websites
                    </Link>{' '}
                    page.
                  </p>
                </div>
              </div>
            </div>
            <ReviewWorkflowDiagram />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,0.65fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Technical foundation"
                title="Technical SEO foundation built into the website"
                text="Technical SEO should be explained in practical terms. The site should work well on phones, use crawlable links, expose indexable pages, and include the basics needed for launch checks."
              />
              <div className="mt-6 grid gap-5 text-base leading-7 text-muted">
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    Mobile-first structure
                  </h3>
                  <p className="mt-2">
                    The mobile version must contain the important content,
                    readable text, usable buttons, service pages, doctor trust,
                    and contact paths patients need.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    Crawlability, indexability, sitemap, and Search Console
                  </h3>
                  <p className="mt-2">
                    Pages should be reachable through links, not hidden behind
                    scripts or dead ends. Sitemap and robots.txt basics help
                    search engines discover the site, while Search Console helps
                    review crawl and indexing status after launch.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    Titles, headings, metadata, and image alt text
                  </h3>
                  <p className="mt-2">
                    Page titles, headings, descriptions, image filenames, and
                    alt text should describe the page honestly. They should help
                    users and search engines, not repeat keywords mechanically.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    Page speed and Core Web Vitals
                  </h3>
                  <p className="mt-2">
                    Fast, stable pages matter because patients often browse on
                    mobile. MedSite treats performance as part of a good
                    clinic website foundation, not as a magic ranking lever.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid gap-4">
              <VisualPanel image={visualPanels.technicalChecks} />
              <TechnicalChecklistDiagram />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,0.65fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Schema and AI"
                title="Schema-ready content and AI visibility without hype"
                text="Structured data can help search engines understand visible page content. It does not guarantee rankings, rich results, traffic, or AI recommendations."
              />
              <div className="mt-6 grid gap-5 text-base leading-7 text-muted">
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    What structured data can help with
                  </h3>
                  <p className="mt-2">
                    Schema-ready content can clarify organization, service,
                    page hierarchy, breadcrumbs, doctor or clinic entities, and
                    FAQs when those details are visible and accurate.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    What schema does not guarantee
                  </h3>
                  <p className="mt-2">
                    Schema does not force Google to show rich results, rank a
                    page, or recommend a clinic. It is a structured clue, not a
                    growth hack.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    AI, AEO, and GEO in plain English
                  </h3>
                  <p className="mt-2">
                    AI answer systems can use clear, useful, indexed web
                    content. AEO for clinics and GEO for clinic websites should
                    be treated as foundational SEO: visible answers, useful
                    structure, accurate business details, and no AI gimmicks.
                  </p>
                </div>
              </div>
            </div>
            <SchemaAiDiagram />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro
              eyebrow="MedSite scope"
              title="What MedSite includes and where each package fits"
              text="This is a fit summary only. The detailed package comparison stays on the pricing page so this SEO page can stay focused on visibility foundations."
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <PrimaryCta />
              <PricingCta />
            </div>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {packageFits.map((item) => (
              <article key={item.name} className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)]">
                <p className="text-sm font-semibold uppercase text-accent">
                  MedSite package
                </p>
                <h3 className="mt-3 text-2xl font-semibold leading-tight">
                  {item.name}
                </h3>
                <p className="mt-3 text-4xl font-bold leading-none">
                  {item.price}
                </p>
                <p className="mt-4 text-sm leading-6 text-muted">{item.bestFor}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
            <h3 className="text-xl font-semibold leading-tight">
              Not included by default
            </h3>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {notIncluded.map((item, index) => (
                <div
                  key={`seo-not-included-${index}-${item}`}
                  className="rounded-2xl bg-[#f4faf0] p-3 text-sm font-semibold leading-6 text-forest"
                >
                  {item}
                </div>
              ))}
            </div>
            <Link
              to="/clinic-website-redesign"
              className="mt-5 inline-flex text-sm font-semibold text-forest underline-offset-4 hover:underline"
            >
              Redesigning an existing site? Read the SEO-safe clinic website redesign guide
            </Link>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-7">
            <SectionIntro
              eyebrow="Doorway prevention"
              title="Should clinics create city or specialty pages?"
              text="Not in Phase 1 unless there is real distinct value. A clinic should not create thin city pages or one copied page for every specialty just to target keywords."
            />
            <div className="mt-6 grid gap-5 text-base leading-7 text-muted lg:grid-cols-2">
              <p>
                Search Console can guide future expansion after launch. Create
                dedicated pages later only when there is real query demand,
                distinct usefulness, and enough substance that the page is not a
                clone leading to the same quote form.
              </p>
              <p>
                For now, dental, eye care, physiotherapy, dermatology, and
                multi-speciality examples belong inside one helpful page. This
                avoids doorway-style content and keeps the clinic website SEO
                structure cleaner. The treatment-page guide explains when a
                service deserves its own page and when a broader overview is
                enough.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Clinic SEO questions
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-4xl">
              Questions clinics ask about website SEO
            </h2>
            <p className="mt-4 text-base leading-7 text-muted">
              These answers clarify Google Business Profile, treatment pages,
              schema, monthly SEO, city pages, AI visibility, and ranking
              expectations.
            </p>
          </div>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <article key={faq.question} className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_12px_34px_rgb(6_40_31_/_5%)] sm:p-5">
                <h3 className="flex items-start gap-3 text-base font-semibold leading-6">
                  <CircleHelp className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={2.4} />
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
                  <SearchCheck className="size-3.5" strokeWidth={2.4} />
                  Visibility foundation
                </div>
                <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  Build the visibility foundation before spending on traffic
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/74 sm:text-base sm:leading-7">
                  Tell MedSite your clinic type, current website status,
                  services, location, and growth goals. We will suggest the
                  right website structure, package, and next step for a clinic
                  website that supports Google visibility, patient trust, and
                  enquiry flow.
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
