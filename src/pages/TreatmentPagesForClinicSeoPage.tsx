import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  ExternalLink,
  FileText,
  ListChecks,
  SearchCheck,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react'

import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'
import { pricingAmounts } from '../lib/pricing'
import { referenceLinks } from '../lib/businessLinks'
import { site } from '../lib/site'

const pagePath = '/treatment-pages-for-clinic-seo'

const visuals = {
  hero: {
    src: '/treatment-page-images/treatment-pages-clinic-seo-hero.svg',
    alt: 'Illustration of clinic treatment pages connected to service content, patient questions, local search, and appointment enquiry actions.',
    width: 960,
    height: 680,
  },
  anatomy: {
    src: '/treatment-page-images/treatment-page-anatomy-diagram.svg',
    alt: 'Diagram showing the structure of a strong clinic treatment page with summary, patient questions, doctor trust, FAQs, internal links, and appointment CTA.',
    width: 900,
    height: 680,
  },
  journey: {
    src: '/treatment-page-images/treatment-page-patient-journey-flow.svg',
    alt: 'Flowchart showing patient journey from search to treatment page, understanding, trust, call, WhatsApp, appointment request, follow-up, and review request.',
    width: 960,
    height: 520,
  },
  gbp: {
    src: '/treatment-page-images/clinic-service-pages-gbp-alignment.svg',
    alt: 'Diagram showing clinic website service pages aligned with Google Business Profile services, local search, map listing, and appointment enquiry actions.',
    width: 880,
    height: 560,
  },
  doorway: {
    src: '/treatment-page-images/service-page-vs-doorway-page-comparison.svg',
    alt: 'Comparison of a helpful clinic service page with detailed patient information versus a thin doorway page created only for keywords.',
    width: 960,
    height: 600,
  },
  hierarchy: {
    src: '/treatment-page-images/service-hierarchy-internal-links.svg',
    alt: 'Internal linking hierarchy connecting homepage, service overview, treatment pages, doctor profile, FAQs, and contact page.',
    width: 900,
    height: 560,
  },
} as const

const pageTypes = [
  ['Treatment or service page', 'A dedicated page about a real treatment or service the clinic offers.'],
  ['Services overview page', 'A broader page that lists several services briefly.'],
  ['Condition page', 'An educational page about a condition, not always a clinic service page.'],
  ['Specialty page', 'A broader department page, such as dermatology or eye care.'],
  ['Location page', 'A page for a real clinic branch or physical location.'],
  ['Blog or resource page', 'Educational content that can support and link to service pages.'],
]

const matterItems = [
  {
    title: 'Patients understand services',
    text: 'A clinic treatment page explains what the service is, who it may help, and what the clinic provides.',
    icon: FileText,
  },
  {
    title: 'Expertise is easier to explain',
    text: 'Important services no longer have to compete for space on the homepage or one short services list.',
    icon: ShieldCheck,
  },
  {
    title: 'Search engines see structure',
    text: 'Clear service pages help search engines understand the clinic website and its actual service depth.',
    icon: SearchCheck,
  },
  {
    title: 'Appointment enquiries feel natural',
    text: 'A service-specific CTA can guide patients toward call, WhatsApp, directions, or an appointment request.',
    icon: Workflow,
  },
]

const separatePageSignals = [
  'it is a core clinic service',
  'patients search for it by name',
  'patients need explanation before contacting',
  'the service has distinct questions',
  'the clinic offers it regularly',
  'the page can provide useful detail',
  'the service has its own appointment or contact intent',
  'it deserves links from homepage, doctor profile, and related pages',
]

const overviewSignals = [
  'the clinic has only a few services',
  'services are minor variations',
  'there is not enough useful detail yet',
  'search intent overlaps heavily',
  'the page would be short or repetitive',
  'the treatment is not offered regularly',
  'the page would exist only for keywords',
  'there is no unique patient question to answer',
]

const anatomyItems = [
  ['Clear H1', 'Use the treatment name plainly so patients and search engines know the page topic.'],
  ['Plain-language summary', 'Explain what the service is and who it may help without making diagnosis promises.'],
  ['Who the service is for', 'Describe the usual patient situation in careful, non-diagnostic language.'],
  ['What the clinic provides', 'Explain what the clinic actually offers for this service.'],
  ['What patients can expect', 'Use high-level before, during, and after context when safe and relevant.'],
  ['Doctor or clinic trust', 'Link to doctor profiles, clinic context, genuine reviews, or relevant trust details.'],
  ['Location and contact clarity', 'Show where the service is available and how patients can contact the clinic.'],
  ['Call, WhatsApp, or appointment CTA', 'Make the next step visible near the top and again after useful detail.'],
  ['Related services and FAQs', 'Use internal links and real patient questions to support understanding.'],
  ['Disclaimer', 'Clarify that the page is educational and not personal medical advice.'],
]

const journeySteps = [
  ['Search or discovery', 'Patient finds the treatment page through Google, Maps, a directory, referral, or internal link.'],
  ['Understanding', 'The page explains the service clearly and answers basic patient questions.'],
  ['Trust', 'Doctor profile, clinic context, genuine reviews, and FAQs reduce hesitation.'],
  ['Fit', 'The page helps the patient understand whether the service seems relevant enough to enquire.'],
  ['Action', 'Call, WhatsApp, directions, or an appointment request becomes easy.'],
  ['Follow-up', 'Appointment-focused systems can support confirmation, reminders, and review requests.'],
]

const seoItems = [
  'unique service-specific content',
  'descriptive URLs',
  'clear H1 and H2 structure',
  'natural service keyword use',
  'meta titles and descriptions',
  'internal links',
  'descriptive image alt text',
  'FAQ content',
  'schema when appropriate',
  'Google Business Profile service alignment',
  'consistent clinic name, address, phone, and timings',
  'Search Console monitoring',
  'no duplicate or thin pages',
]

const avoidItems = [
  'city pages without a real clinic location',
  'service + city pages copied across locations',
  'thin pages with only 100 to 200 words',
  'duplicated treatment pages with small keyword changes',
  'AI-generated pages with no clinic-specific review',
  'pages for services the clinic does not offer',
  'every symptom turned into a landing page',
  'exaggerated medical claims or fake patient stories',
  'hidden keyword stuffing',
  'guaranteed ranking, lead, or appointment claims',
]

const planningSteps = [
  'List real services',
  'Group similar services',
  'Choose core pages first',
  'Write patient-friendly summaries',
  'Add trust and doctor context',
  'Connect pages to call, WhatsApp, or appointment flow',
  'Add internal links',
  'Avoid thin and city pages',
  'Expand later with real needs and Search Console data',
]

const packageFits = [
  {
    name: 'Clinic Launch Website',
    price: pricingAmounts.clinicLaunch,
    text: 'Best when the clinic needs core service pages, enquiry actions, Google Maps, and basic SEO.',
  },
  {
    name: 'Appointment Growth Website',
    price: pricingAmounts.appointmentGrowth,
    text: 'Best when the clinic needs more treatment pages plus appointment request forms, follow-ups, reminders, review request flow, and lead tracking.',
  },
  {
    name: 'Clinic Automation System',
    price: pricingAmounts.clinicAutomation,
    text: 'Best when the clinic needs larger site structure, more service content, dashboards, staff workflows, appointment status tracking, and optional automation.',
  },
]

const officialReferences = [
  ['Google SEO Starter Guide', referenceLinks.googleSeoStarterGuide],
  ['Google people-first content guidance', referenceLinks.googleHelpfulContent],
  ['Google spam policies and doorway abuse', referenceLinks.googleSpamPolicies],
  ['Google Business Profile local ranking guidance', referenceLinks.googleBusinessProfileLocalRanking],
  ['Schema.org Service type', referenceLinks.schemaService],
  ['Schema.org MedicalClinic type', referenceLinks.schemaMedicalClinic],
]

const faqs = [
  ['Do clinics need separate treatment pages for SEO?', 'Clinics should create separate pages for important services they actually offer, especially when patients search for those services and need clear information before contacting the clinic. One helpful page per core service is better than many thin pages.'],
  ['What is a clinic treatment page?', 'A clinic treatment page is a dedicated webpage that explains one real service or treatment offered by the clinic, such as root canal treatment, LASIK, acne treatment, or physiotherapy for back pain.'],
  ['What is the difference between a service page and a treatment page?', 'The terms are often used similarly. A service page may describe a broader clinic offering, while a treatment page usually focuses on a specific procedure, treatment, or care area.'],
  ['How many treatment pages should a clinic website have?', "Start with pages for the clinic's core services. A small clinic may need only 3 to 5 strong pages, while a larger clinic may need more. The number should depend on real services, not keyword volume alone."],
  ['Should every treatment have its own page?', 'No. Every major service may deserve a page, but minor variations or highly similar treatments can often be grouped into one useful overview page.'],
  ['What should a clinic treatment page include?', 'A strong treatment page should include a clear summary, who the service is for, what the clinic provides, what patients can expect, trust context, FAQs, related links, and clear call, WhatsApp, or appointment actions.'],
  ['Do treatment pages help local SEO?', 'Yes, treatment pages can support local SEO by giving each real service a clear place on the website and connecting it with location, contact, Google Business Profile alignment, and internal links. They do not guarantee rankings.'],
  ['How do treatment pages support appointment enquiries?', 'They answer patient questions and reduce hesitation, then guide interested visitors toward call, WhatsApp, directions, or an appointment request form.'],
  ['Can treatment pages be added after launch?', 'Yes. Many clinics launch with core service pages first and add more treatment pages later based on real services, patient questions, Search Console data, and business priorities.'],
  ['Should clinics create city pages for each treatment?', 'Not unless the clinic has real location-specific value. Copying the same treatment page across cities just to target keywords can become doorway-style content.'],
  ['What makes a treatment page thin or risky?', 'A treatment page is thin when it has very little unique value, repeats content from other pages, exists only for keywords, or does not help patients understand the service.'],
  ['Can AI write clinic treatment pages?', 'AI can help draft structure, but medical content should be reviewed and edited by humans. Pages should be accurate, patient-friendly, clinic-specific, and not mass-generated filler.'],
  ['Should treatment pages include medical advice?', 'They can provide general educational information, but they should not replace personal medical advice. Clinics should avoid diagnosis promises and encourage patients to consult qualified professionals.'],
  ['Can treatment pages mention pricing?', 'Yes, if the clinic wants to show pricing or ranges. Pricing should be clear, accurate, and include context that final cost may depend on case complexity or consultation.'],
  ['Do you guarantee rankings from treatment pages?', 'No. MedSite does not guarantee rankings, traffic, appointments, leads, or patient volume. Treatment pages create a stronger SEO and patient clarity foundation, but results depend on many factors.'],
  ['Can MedSite plan treatment pages for my clinic?', "Yes. MedSite can help plan core treatment pages, service structure, internal links, CTAs, and SEO-ready layout based on your clinic's actual services and scope."],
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

function SectionIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text?: ReactNode }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-bold leading-tight text-forest sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">{text}</p> : null}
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
    <figure className={`overflow-hidden rounded-[26px] border border-[#dbe5d4] bg-white shadow-[0_18px_54px_rgb(6_40_31_/_7%)] ${className}`}>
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
        <div key={item} className="flex items-start gap-3 rounded-2xl border border-[#dbe5d4] bg-white p-4 text-sm font-semibold leading-6 text-forest">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#e5f5da]">
            <Check className="size-3.5" strokeWidth={2.8} />
          </span>
          {item}
        </div>
      ))}
    </div>
  )
}

export function TreatmentPagesForClinicSeoPage() {
  useEffect(() => {
    document.title = 'Treatment Pages for Clinic SEO | Service Page Guide | MedSite'
    setMetaTag(
      'description',
      'Learn how clinics should plan treatment and service pages for patient clarity, appointment enquiries, local SEO, internal linking, and Google-safe content without thin doorway pages.',
    )
    setMetaTag('og:title', 'Treatment Pages for Clinic SEO', 'property')
    setMetaTag(
      'og:description',
      'A practical guide to planning clinic treatment pages around real services, patient questions, local visibility, and appointment actions without doorway SEO shortcuts.',
      'property',
    )
    setCanonical(pagePath)
    setJsonLd('treatment-pages-for-clinic-seo-schema', [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Treatment Pages for Clinic SEO',
        description:
          'A MedSite guide to clinic treatment pages, service-page structure, internal linking, local SEO, doorway prevention, packages, and FAQs.',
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
            name: 'Treatment Pages for Clinic SEO',
            item: `${site.siteUrl}${pagePath}`,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Treatment Page Planning for Clinic SEO',
        provider: {
          '@type': 'Organization',
          name: site.siteName,
          url: site.siteUrl,
        },
        serviceType: 'Clinic website service page planning and SEO-ready page structure',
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
                Clinic service page SEO
              </p>
              <h1 className="mt-4 text-[clamp(2.35rem,8vw,5rem)] font-bold leading-[0.98]">
                Treatment Pages for Clinic SEO
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-7 text-muted sm:text-xl sm:leading-8">
                Clinic service pages should do more than target keywords. A good
                treatment page explains a real service your clinic offers,
                answers patient questions, builds trust, and gives patients a
                clear next step through call, WhatsApp, directions, or an
                appointment request.
              </p>
              <div className="mt-6 rounded-[26px] border border-[#dbe5d4] bg-white p-5 text-base font-semibold leading-7 shadow-[0_18px_54px_rgb(6_40_31_/_6%)] sm:p-6 sm:text-lg sm:leading-8">
                Clinics should create separate treatment pages for important
                services they actually offer, especially when patients search
                for those services and need clear information before contacting
                the clinic. One helpful page per core service is better than
                many thin, duplicate, city-stuffed, or AI-generated pages
                created only for SEO.
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <PrimaryCta />
                <SecondaryCta />
              </div>
              <p className="mt-5 text-sm font-semibold text-muted">
                Patient-first content - SEO-safe structure - No doorway page shortcuts
              </p>
            </div>
            <VisualImage
              image={visuals.hero}
              caption="Treatment-page planning connects service detail, patient questions, local visibility, and appointment actions."
            />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.52fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Definition"
                title="What are treatment and service pages on a clinic website?"
                text={
                  <>
                    A treatment page should not be a copied medical article. It
                    should explain what the clinic actually offers and how a
                    patient can take the next step. For the broader site
                    checklist, see{' '}
                    <Link to="/what-should-a-clinic-website-include" className="font-semibold text-forest underline-offset-4 hover:underline">
                      what should a clinic website include
                    </Link>
                    .
                  </>
                }
              />
              <div className="mt-6 grid gap-3">
                {pageTypes.map(([title, text]) => (
                  <article key={title} className="rounded-2xl border border-[#dbe5d4] bg-white p-4 shadow-[0_12px_36px_rgb(6_40_31_/_4%)]">
                    <h3 className="text-base font-semibold leading-tight">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                  </article>
                ))}
              </div>
            </div>
            <VisualImage
              image={visuals.hierarchy}
              caption="Service pages work best when they sit inside a clear hierarchy with homepage, overview, doctor profile, FAQ, and contact links."
            />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <SectionIntro
            eyebrow="Why it matters"
            title="Why treatment pages matter for clinics"
            text={
              <>
                Treatment pages sit between SEO and conversion. They bring
                structure to the website and help patients decide whether to
                contact the clinic. They also support overall{' '}
                <Link to="/clinic-website-design" className="font-semibold text-forest underline-offset-4 hover:underline">
                  clinic website design
                </Link>{' '}
                and the enquiry paths covered on our{' '}
                <Link to="/appointment-focused-clinic-websites" className="font-semibold text-forest underline-offset-4 hover:underline">
                  appointment-focused clinic websites
                </Link>{' '}
                page.
              </>
            }
          />
          <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {matterItems.map(({ title, text, icon: Icon }) => (
              <article key={title} className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]">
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
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Separate pages"
                title="When should clinics create separate treatment pages?"
                text="Create separate pages for services that are real, important, searched, and useful enough to deserve their own explanation."
              />
              <div className="mt-6">
                <Checklist items={separatePageSignals} />
              </div>
              <div className="mt-6 rounded-[24px] border border-[#dbe5d4] bg-white p-5">
                <p className="text-sm font-semibold uppercase text-accent">
                  Compact examples only
                </p>
                <p className="mt-3 text-sm leading-6 text-muted">
                  A dental clinic might split root canal treatment, braces, and
                  teeth whitening. An eye clinic might split cataract surgery,
                  LASIK, and eye checkup. Dermatology and physiotherapy clinics
                  may also need separate pages for major services. These are
                  examples, not new pages to mass-produce.
                </p>
              </div>
            </div>
            <div>
              <SectionIntro
                eyebrow="Overview page"
                title="When one services overview page is enough"
                text="Not every clinic needs a separate page for every small service. If two pages would say almost the same thing, they probably should not be two pages yet."
              />
              <div className="mt-6">
                <Checklist items={overviewSignals} />
              </div>
              <div className="mt-6 rounded-[24px] border border-[#f0d4c4] bg-[#fff9f3] p-5">
                <p className="text-sm font-semibold uppercase text-[#af4d1d]">
                  Bad patterns to avoid
                </p>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Avoid 20 near-identical 150-word pages, same pages copied
                  with city names changed, every symptom turned into a landing
                  page, and AI-generated medical pages with no clinic-specific
                  value.
                </p>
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
                eyebrow="Anatomy"
                title="Anatomy of a strong clinic treatment page"
                text={
                  <>
                    This is the practical core. A strong page explains the
                    service, answers real questions, adds trust, links to the
                    right next pages, and makes appointment action visible
                    without turning into a keyword dump.
                  </>
                }
              />
              <div className="mt-6 grid gap-3">
                {anatomyItems.map(([title, text]) => (
                  <article key={title} className="rounded-2xl border border-[#dbe5d4] bg-white p-4 shadow-[0_12px_36px_rgb(6_40_31_/_4%)]">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-[#e5f5da]">
                        <ListChecks className="size-4" strokeWidth={2.5} />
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
            <VisualImage
              image={visuals.anatomy}
              caption="A strong treatment page combines service clarity, patient questions, trust, FAQs, internal links, and clear CTAs."
            />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.52fr)_minmax(0,0.58fr)] lg:items-start">
            <VisualImage
              image={visuals.journey}
              caption="Treatment pages guide patients from discovery to understanding, trust, action, and follow-up."
            />
            <div>
              <SectionIntro
                eyebrow="Patient journey"
                title="How treatment pages support the patient journey"
                text="A treatment page is not just a search page. It should help a patient move from a question to a confident next step."
              />
              <div className="mt-6 grid gap-3">
                {journeySteps.map(([title, text]) => (
                  <article key={title} className="rounded-2xl border border-[#dbe5d4] bg-white p-4 shadow-[0_12px_36px_rgb(6_40_31_/_4%)]">
                    <h3 className="text-base font-semibold leading-tight">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                  </article>
                ))}
              </div>
              <p className="mt-5 rounded-[22px] border border-[#dbe5d4] bg-[#fbfcf8] p-5 text-sm leading-6 text-muted">
                CTAs can include a call button near the top, WhatsApp button,
                appointment request form, map or directions link, final CTA
                after FAQs, and links to relevant doctor or service pages. A
                specialist-led service can also connect to a{' '}
                <Link to="/doctor-website-design" className="font-semibold text-forest underline-offset-4 hover:underline">
                  doctor website design
                </Link>{' '}
                or doctor profile page.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.52fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Local visibility"
                title="How treatment pages support clinic SEO and local visibility"
                text={
                  <>
                    SEO-friendly service pages are not keyword dumps. They are
                    clear, useful pages about real services the clinic offers.
                    For broader fundamentals, read the{' '}
                    <Link to="/clinic-website-seo" className="font-semibold text-forest underline-offset-4 hover:underline">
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
              image={visuals.gbp}
              caption="Service-page content should align with Google Business Profile services, location details, local search, and enquiry actions."
            />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.52fr)_minmax(0,0.58fr)] lg:items-start">
            <VisualImage
              image={visuals.doorway}
              caption="A helpful service page has real patient value. A doorway page exists mostly to capture similar keywords."
            />
            <div>
              <SectionIntro
                eyebrow="Avoid"
                title="What to avoid: thin pages, city pages, and doorway SEO"
                text={
                  <>
                    Treatment pages become risky when they are created only to
                    capture keywords and funnel users to the same contact page
                    without real value. MedSite does not recommend publishing
                    treatment pages just because a keyword exists.
                  </>
                }
              />
              <div className="mt-6 grid gap-3">
                {avoidItems.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-[#f0d4c4] bg-[#fff9f3] p-4 text-sm font-semibold leading-6 text-forest">
                    <X className="mt-1 size-4 shrink-0 text-[#af4d1d]" strokeWidth={2.6} />
                    {item}
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-muted">
                If existing service pages feel thin, outdated, or copied across
                topics, the issue may belong in a{' '}
                <Link to="/clinic-website-redesign" className="font-semibold text-forest underline-offset-4 hover:underline">
                  clinic website redesign
                </Link>{' '}
                plan rather than more page creation.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.52fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="MedSite planning"
                title="How MedSite plans clinic treatment pages"
                text={
                  <>
                    MedSite does not create treatment pages blindly. We first
                    check the clinic's actual services, patient questions,
                    content depth, appointment flow, and website scope. Page
                    count and content depth can affect cost, so the{' '}
                    <Link to="/clinic-website-cost-india" className="font-semibold text-forest underline-offset-4 hover:underline">
                      clinic website cost in India
                    </Link>{' '}
                    guide is useful when planning scope.
                  </>
                }
              />
              <div className="mt-6">
                <Checklist items={planningSteps} />
              </div>
              <p className="mt-5 text-sm leading-6 text-muted">
                Medical content should be reviewed by the clinic or doctor. Not
                every clinic needs 20 treatment pages, and more pages are not a
                ranking guarantee. MedSite's{' '}
                <Link to="/founder" className="font-semibold text-forest underline-offset-4 hover:underline">
                  founder-led planning
                </Link>{' '}
                keeps the structure practical.
              </p>
            </div>
            <aside className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)] sm:p-6">
              <p className="text-sm font-semibold uppercase text-accent">
                Package fit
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
                EMR/EHR, billing, prescriptions, medical records, and guaranteed
                rankings or appointment volume are not included by default.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <PrimaryCta />
                <SecondaryCta />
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
              Treatment pages for clinic SEO FAQs
            </h2>
          </div>
          <div className="grid gap-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-[22px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-semibold leading-tight">
                  <span className="flex items-start gap-3">
                    <CircleHelp className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={2.5} />
                    {question}
                  </span>
                  <ArrowRight className="mt-1 size-4 shrink-0 transition-transform group-open:rotate-90" strokeWidth={2.5} />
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
                  Plan the first useful pages
                </p>
                <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  Plan treatment pages around real services, not SEO shortcuts
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-white/76 sm:text-base sm:leading-7">
                  Share your clinic type, core services, current website
                  status, and appointment flow. MedSite will help you decide
                  which treatment pages should be built first, which can wait,
                  and how they should connect to patient enquiries.
                </p>
                <Link to="/clinic-website-vs-platforms" className="mt-5 inline-flex text-sm font-semibold text-white/72 underline-offset-4 hover:text-primary hover:underline">
                  See how clinic websites work with Google Business Profile, Practo, and social profiles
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
