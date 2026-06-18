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
  FileSearch,
  FileText,
  MapPinned,
  Phone,
  SearchCheck,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Wrench,
} from 'lucide-react'

import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { businessLinks, referenceLinks } from '../lib/businessLinks'
import { pricingAmounts } from '../lib/pricing'
import { site } from '../lib/site'

const pagePath = '/clinic-website-redesign'

const liveImages = {
  planning:
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=75',
  reception:
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=75',
  workflow:
    'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=75',
}

const signs = [
  {
    title: 'Visitors come, but enquiries do not',
    text: 'Traffic alone is not enough. If patients visit but do not call, WhatsApp, or submit a form, the problem may be trust, clarity, or action flow.',
    icon: SearchCheck,
  },
  {
    title: 'The design looks outdated',
    text: 'Old layouts, generic visuals, poor spacing, and weak hierarchy can make a real clinic feel less credible than it is.',
    icon: Wrench,
  },
  {
    title: 'Mobile experience is poor',
    text: 'Tiny text, hard-to-tap buttons, broken layouts, and slow loading matter because patients often compare clinics on phones.',
    icon: Smartphone,
  },
  {
    title: 'Contact actions are hidden',
    text: 'If call, WhatsApp, directions, and appointment options are difficult to find, patients may leave before contacting the clinic.',
    icon: Phone,
  },
  {
    title: 'Service pages are weak or missing',
    text: 'Patients need to understand whether the clinic handles their need. Thin or confusing service pages reduce clarity.',
    icon: FileText,
  },
  {
    title: 'Doctor or clinic trust is unclear',
    text: 'Missing profiles, real photos, qualifications, clinic context, policies, or genuine reviews can create hesitation.',
    icon: ShieldCheck,
  },
  {
    title: 'Forms are broken or too long',
    text: 'A clinic form should be short, clear, and tested. Basic public forms should not ask for unnecessary sensitive medical data.',
    icon: ClipboardList,
  },
  {
    title: 'SEO structure is messy',
    text: 'Missing titles, broken internal links, outdated pages, duplicate pages, and poor URL structure can weaken visibility.',
    icon: SearchCheck,
  },
  {
    title: 'Google details do not match',
    text: 'Name, address, phone, timings, and location details should match the website and Google Business Profile.',
    icon: MapPinned,
  },
  {
    title: 'The site no longer reflects the clinic',
    text: 'If services, doctors, timings, branding, location, or patient actions have changed, the site should catch up.',
    icon: Stethoscope,
  },
]

const redesignOptions = [
  {
    title: 'Small refresh',
    fit: 'Best when the site is mostly working, the platform is usable, and only branding, layout polish, or CTA placement needs improvement.',
  },
  {
    title: 'Content and UX redesign',
    fit: 'Best when the homepage is unclear, services are poorly explained, doctor trust is weak, navigation is confusing, or mobile layout needs work.',
  },
  {
    title: 'SEO-safe rebuild',
    fit: 'Best when URLs and content need restructuring, the site has many thin pages, performance is poor, or the platform is hard to maintain.',
  },
  {
    title: 'Appointment-focused redesign',
    fit: 'Best when the clinic wants appointment request forms, confirmations, reminders, review request flow, or basic enquiry tracking.',
  },
  {
    title: 'Automation/dashboard system',
    fit: 'Best when staff members handle enquiries, appointment status needs tracking, or higher enquiry volume requires workflow visibility.',
  },
]

const seoChecklist = [
  'List all existing important URLs before changing anything.',
  'Decide what to keep, rewrite, merge, redirect, remove, or return as gone.',
  'Use 301 redirects for changed URLs and test them before launch.',
  'Preserve or improve useful service, doctor, location, and FAQ content.',
  'Update titles, descriptions, headings, canonical URLs, and internal links.',
  'Add descriptive image alt text and accurate structured data where appropriate.',
  'Update sitemap, check robots.txt, and monitor Search Console after launch.',
  'Keep Google Business Profile details aligned with the redesigned site.',
]

const enquiryScopes = [
  {
    title: 'Basic redesign',
    items: ['Call button', 'WhatsApp button', 'Short enquiry form', 'Google Maps', 'Clear contact section'],
  },
  {
    title: 'Appointment-focused redesign',
    items: ['Appointment request form', 'Confirmation email', 'Reminder email', 'Follow-up flow', 'Review request flow'],
  },
  {
    title: 'Automation redesign',
    items: ['Dashboard', 'Enquiry status', 'Appointment status', 'Staff login', 'Review tracking'],
  },
]

const mobileUpgrades = [
  'Readable text and clear headings',
  'Large tap targets',
  'Visible call, WhatsApp, and appointment actions',
  'Simplified navigation',
  'Compressed images and fast loading',
  'No intrusive popups',
  'Accessible color contrast',
  'Clear form fields',
  'No horizontal scroll',
  'Service cards that stack cleanly',
  'Footer contact details that are easy to use',
]

const auditItems = [
  'Homepage clarity',
  'Service or treatment page clarity',
  'Doctor profile and trust details',
  'Mobile layout and tap targets',
  'Call, WhatsApp, and appointment visibility',
  'Form behavior and confirmation path',
  'Contact, location, timings, and Google Maps',
  'Google Business Profile consistency',
  'Speed and performance basics',
  'Metadata, internal links, and broken links',
  'Old, thin, duplicate, or indexed pages',
  'Sitemap, robots.txt, canonical state, analytics, and Search Console availability',
]

const packageMapping = [
  {
    name: 'Clinic Launch Website',
    price: pricingAmounts.clinicLaunch,
    text: 'Use when the clinic needs a focused redesign with clear pages, trust details, contact actions, Google Maps, enquiry form, and basic SEO.',
  },
  {
    name: 'Appointment Growth Website',
    price: pricingAmounts.appointmentGrowth,
    text: 'Use when the redesign should add appointment request flow, confirmation emails, reminders, review request flow, and simple lead tracking.',
  },
  {
    name: 'Clinic Automation System',
    price: pricingAmounts.clinicAutomation,
    text: 'Use when the clinic needs dashboards, staff handling, status tracking, higher-volume enquiry management, and optional automation.',
  },
]

const officialReferences = [
  {
    label: 'Google site move and redirects guidance',
    href: referenceLinks.googleSiteMoveWithUrlChanges,
  },
  {
    label: 'Google SEO Starter Guide',
    href: referenceLinks.googleSeoStarterGuide,
  },
  {
    label: 'Search Console sitemaps report',
    href: referenceLinks.googleSearchConsoleSitemaps,
  },
  {
    label: 'Google mobile-first indexing',
    href: referenceLinks.googleMobileFirstIndexing,
  },
]

const faqs = [
  {
    question: 'When should a clinic redesign its website?',
    answer:
      'A clinic should redesign its website when the site looks outdated, performs poorly on mobile, hides contact actions, has weak service pages, lacks doctor trust details, or no longer supports patient enquiries properly.',
  },
  {
    question: 'How do I know if my clinic website is outdated?',
    answer:
      'Common signs include old design, slow loading, broken mobile layout, tiny buttons, outdated timings, missing doctor profiles, unclear services, and poor contact visibility.',
  },
  {
    question: 'Why is my clinic website not getting enquiries?',
    answer:
      'Enquiries may be low if patients do not understand your services, do not trust the site, cannot find the phone or WhatsApp button, face a broken form, or leave because the mobile experience is weak.',
  },
  {
    question: 'Will redesigning my clinic website affect Google ranking?',
    answer:
      'It can if old URLs, content, redirects, metadata, sitemap, and internal links are not handled properly. A SEO-safe redesign reduces avoidable risk, but it does not guarantee rankings.',
  },
  {
    question: 'Should I redesign or rebuild my clinic website?',
    answer:
      'A redesign may be enough if the current site structure and platform are still usable. A rebuild is better when the site has technical debt, poor performance, messy URLs, weak content structure, or major business changes.',
  },
  {
    question: 'What should be checked before redesigning a clinic website?',
    answer:
      'Check homepage clarity, doctor trust, service pages, mobile layout, call/WhatsApp actions, forms, maps, metadata, internal links, old URLs, Search Console data, and Google Business Profile consistency.',
  },
  {
    question: 'How much does clinic website redesign cost in India?',
    answer:
      `At MedSite, a focused clinic website redesign can fit the ${pricingAmounts.clinicLaunch} launch scope, appointment-focused redesigns fit the ${pricingAmounts.appointmentGrowth} scope, and dashboard or automation-heavy redesigns start from ${pricingAmounts.clinicAutomation}.`,
  },
  {
    question: 'Can WhatsApp and call buttons be added during redesign?',
    answer:
      'Yes. Call and WhatsApp actions can be added or improved during redesign so patients can contact the clinic easily, especially on mobile.',
  },
  {
    question: 'Can appointment forms be added during redesign?',
    answer:
      'Yes. A basic enquiry form can be added in a launch redesign, while structured appointment request forms, confirmations, reminders, and follow-ups fit better in the Appointment Growth scope.',
  },
  {
    question: 'Can old pages be removed safely?',
    answer:
      'Yes, but they should be reviewed first. Useful pages should be preserved or improved, changed URLs should redirect properly, and irrelevant thin pages should be removed carefully.',
  },
  {
    question: 'Can redesign improve clinic website SEO?',
    answer:
      'A redesign can improve SEO foundations by fixing structure, mobile usability, headings, internal links, metadata, service pages, and indexing issues. But no redesign can honestly guarantee rankings.',
  },
  {
    question: 'Do I need a redesign if I already have Google Business Profile or Practo?',
    answer:
      'Google Business Profile and platforms can help discovery, but your website is the place where patients can understand services, trust the clinic, and take a clear next step.',
  },
  {
    question: 'How long does a clinic website redesign take?',
    answer:
      'Timeline depends on scope, content readiness, number of pages, and features. A focused redesign is usually faster than a full rebuild with appointment flows or automation.',
  },
  {
    question: 'Do you guarantee more appointments after redesign?',
    answer:
      'No. MedSite does not guarantee appointments, rankings, leads, or patient volume. The goal is to improve clarity, trust, mobile usability, and enquiry flow.',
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

function OutlineCta({
  to,
  children,
  dark = false,
}: {
  to: string
  children: string
  dark?: boolean
}) {
  return (
    <Link
      to={to}
      className={[
        'inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-center text-sm font-semibold transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto sm:px-6',
        dark
          ? 'border border-white/24 bg-white/8 text-white hover:bg-white/12 focus-visible:outline-white'
          : 'border border-forest/30 bg-white text-forest hover:bg-[#f4faf0] focus-visible:outline-forest',
      ].join(' ')}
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

function VisualImage({
  src,
  alt,
  label,
  caption,
  loading = 'lazy',
  compact = false,
  hideCaption = false,
  className = '',
}: {
  src: string
  alt: string
  label: string
  caption: string
  loading?: 'eager' | 'lazy'
  compact?: boolean
  hideCaption?: boolean
  className?: string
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
      {hideCaption ? null : (
        <figcaption className="border-t border-[#e4eadf] bg-white px-4 py-3 sm:px-5">
          <span className="text-xs font-semibold uppercase text-accent">{label}</span>
          <span className="mt-1 block text-sm font-semibold leading-5 text-forest">
            {caption}
          </span>
        </figcaption>
      )}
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

function EyeCareBeforeAfter() {
  const items = [
    {
      label: 'Before',
      src: '/before 2.png',
      alt: 'Older Drishti Eye Care website design before redesign with a basic purple layout, simple service blocks, and gallery thumbnails.',
    },
    {
      label: 'After',
      src: '/after 2.png',
      alt: 'Redesigned Drishti Eye Care website with a clearer eye care hero, appointment action, service cards, trust cues, and location details.',
    },
  ]

  return (
    <figure className="overflow-hidden rounded-[24px] border border-[#dbe5d4] bg-white shadow-[0_18px_54px_rgb(6_40_31_/_7%)]">
      <div className="grid gap-0 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.label} className="relative border-b border-[#e4eadf] sm:border-b-0 sm:border-r sm:last:border-r-0">
            <span className="absolute left-3 top-3 z-10 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold uppercase text-forest shadow-sm">
              {item.label}
            </span>
            <img
              src={item.src}
              alt={item.alt}
              width="1228"
              height="1280"
              loading="eager"
              decoding="async"
              className="aspect-[4/5] w-full bg-white object-contain object-top"
            />
          </div>
        ))}
      </div>
      <figcaption className="border-t border-[#e4eadf] bg-white px-4 py-3 sm:px-5">
        <span className="text-xs font-semibold uppercase text-accent">Real redesign example</span>
        <span className="mt-1 block text-sm font-semibold leading-5 text-forest">
          Same eye clinic context, clearer hierarchy, stronger appointment action, and better patient trust cues.
        </span>
      </figcaption>
    </figure>
  )
}

export function ClinicWebsiteRedesignPage() {
  useEffect(() => {
    document.title = 'Clinic Website Redesign for Doctors & Clinics | MedSite'
    setMetaTag(
      'description',
      'Redesign an outdated clinic website around patient trust, mobile UX, WhatsApp/call actions, appointment enquiries, and SEO-safe structure. Get a MedSite clinic website audit, plan, and quote.',
    )
    setMetaTag('og:title', 'Clinic Website Redesign for Doctors and Clinics', 'property')
    setMetaTag(
      'og:description',
      'Fix outdated clinic websites with better trust, mobile usability, service clarity, enquiry flow, and SEO-safe redesign planning.',
      'property',
    )
    setCanonical(pagePath)
    setJsonLd('clinic-website-redesign-schema', [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Clinic Website Redesign for Doctors and Clinics',
        description:
          'Diagnostic guide and service page for clinic website redesign, mobile UX, enquiry flow, audit, SEO-safe rebuilds, and package mapping.',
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
            name: 'Clinic Website Redesign',
            item: `${site.siteUrl}${pagePath}`,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Clinic Website Redesign',
        provider: {
          '@type': 'Organization',
          name: site.siteName,
          url: site.siteUrl,
        },
        areaServed: 'India',
        serviceType: 'Clinic website redesign and audit',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ])
  }, [])

  return (
    <div className="overflow-hidden bg-[#f6f9f2] text-forest">
      <Section className="relative border-t border-border pb-12 pt-14 sm:pb-16 lg:pb-20 lg:pt-24">
        <div className="pointer-events-none absolute inset-0 opacity-[0.34] [background-image:radial-gradient(circle_at_14%_18%,rgb(255_255_255_/_0.72),transparent_24%),linear-gradient(120deg,transparent_0%,rgb(6_40_31_/_0.035)_30%,transparent_54%),linear-gradient(72deg,transparent_0%,rgb(255_255_255_/_0.48)_42%,transparent_68%)] [background-size:760px_520px,620px_500px,560px_420px]" />
        <Container className="relative max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(460px,0.62fr)] lg:items-center">
            <div className="max-w-4xl">
              <p className="text-sm font-semibold uppercase text-accent">
                Clinic website redesign
              </p>
              <h1 className="mt-4 text-[clamp(2.35rem,8vw,5rem)] font-bold leading-[0.98]">
                Clinic Website Redesign for Doctors and Clinics
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                Already have a clinic website, but it looks outdated, loads slowly,
                hides contact actions, or does not bring enough enquiries? A redesign
                should not only make the site look better. It should fix the patient
                journey: trust, service clarity, mobile actions, appointment requests,
                and SEO-safe structure.
              </p>
              <div className="mt-6 rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
                <p className="text-sm font-semibold uppercase text-accent">
                  Direct answer
                </p>
                <p className="mt-3 text-base font-semibold leading-7 text-forest sm:text-lg">
                  A clinic should redesign its website when the current site feels
                  outdated, performs poorly on mobile, hides contact or appointment
                  actions, lacks trust details, has weak service pages, or is no longer
                  supporting enquiries. A good redesign improves clarity, patient
                  trust, mobile usability, and SEO structure without making unsupported
                  promises about rankings or appointments.
                </p>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <PrimaryCta />
                <OutlineCta to={site.auditOptionPath}>Need an Existing Website Audit?</OutlineCta>
                <OutlineCta to="/pricing">View Pricing</OutlineCta>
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
                Audit-first approach - SEO-safe planning - No fake ranking or appointment guarantees
              </p>
            </div>
            <EyeCareBeforeAfter />
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.7fr)_minmax(320px,0.44fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Fit"
                title="Who this clinic website redesign page is for"
                text="This page is for doctors and clinics that already have a website and want to diagnose what is holding it back."
              />
              <div className="mt-6 grid gap-4 text-base leading-7 text-muted">
                <p>
                  It fits clinics with an old website, poor mobile layout, hidden
                  call or WhatsApp buttons, weak doctor profile pages, confusing
                  service pages, broken forms, or anxiety about SEO during redesign.
                </p>
                <p>
                  If your clinic does not have a website yet, start with the{' '}
                  <Link
                    to="/clinic-website-design"
                    className="font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    clinic website design
                  </Link>{' '}
                  page. If you already have a website and want to audit what is
                  wrong, this redesign page is for you.
                </p>
              </div>
            </div>
            <div className="grid gap-4">
              <PhotoPanel
                src={liveImages.reception}
                alt="Bright clinic reception area used as a practical visual reference for a real, trustworthy clinic website redesign."
                label="Real clinic context"
                caption="A redesign should make the clinic feel current, clear, and easy to contact."
              />
              <div className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]">
                <p className="text-sm font-semibold uppercase text-accent">
                  Good redesign question
                </p>
                <h2 className="mt-3 text-2xl font-semibold leading-tight">
                  What is stopping a patient from trusting and contacting this clinic?
                </h2>
                <p className="mt-4 text-sm leading-6 text-muted">
                  That question keeps the work practical and keeps the focus on
                  clarity, trust, mobile actions, and follow-up scope.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro
              eyebrow="Diagnosis"
              title="Signs your clinic website needs a redesign"
              text="A redesign should begin with symptoms, not taste. These are the practical signs MedSite looks for first."
            />
            <OutlineCta to={site.auditOptionPath}>Need an Existing Website Audit?</OutlineCta>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {signs.map(({ title, text, icon: Icon }) => (
              <article key={title} className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]">
                <span className="grid size-11 place-items-center rounded-full bg-[#e5f5da] text-forest">
                  <Icon className="size-5" strokeWidth={2.4} />
                </span>
                <h3 className="mt-4 text-xl font-semibold leading-tight">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.62fr)_minmax(320px,0.5fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Enquiry gap"
                title="Why old clinic websites stop getting enquiries"
                text="Most clinic redesign problems are not only design problems. They are clarity, trust, mobile, and action-path problems."
              />
              <div className="mt-6 grid gap-4 text-base leading-7 text-muted">
                <p>
                  Old clinic websites usually fail because the enquiry path breaks.
                  Patients do not immediately understand the clinic, the homepage does
                  not answer useful questions, service pages are too thin or too
                  technical, and doctor trust is missing before the site asks for an
                  appointment.
                </p>
                <p>
                  Even when people find the website, hidden call or WhatsApp buttons,
                  a buried appointment form, incomplete location details, or no follow-up
                  workflow can stop action. If the site is also inconsistent with Google
                  Business Profile details, patients may hesitate further. For channel
                  boundaries, see the{' '}
                  <Link
                    to="/clinic-website-vs-platforms"
                    className="font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    clinic website vs platforms
                  </Link>{' '}
                  guide.
                </p>
                <p>
                  Use the{' '}
                  <Link
                    to="/what-should-a-clinic-website-include"
                    className="font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    clinic website checklist
                  </Link>{' '}
                  to spot missing essentials, and the{' '}
                  <Link
                    to="/appointment-focused-clinic-websites"
                    className="font-semibold text-forest underline-offset-4 hover:underline"
                  >
                    appointment-focused clinic websites
                  </Link>{' '}
                  page when the redesign needs forms, reminders, and follow-up.
                </p>
              </div>
            </div>
            <div className="grid gap-4">
              <div className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_7%)]">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase text-accent">
                      Patient enquiry flow
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold leading-tight">
                      Service page to follow-up should feel obvious.
                    </h3>
                  </div>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
                    <ArrowRight className="size-5" strokeWidth={2.6} />
                  </span>
                </div>
                <VisualImage
                  src="/redesign-images/redesign-enquiry-flow.svg"
                  alt="Flow diagram showing clinic website redesign improving patient enquiry from service page to WhatsApp, call, appointment form, follow-up, and review request."
                  label="Patient enquiry flow"
                  caption="A redesign should make the next step obvious from service page to follow-up."
                  compact
                  hideCaption
                  className="mt-4 shadow-none"
                />
              </div>
              <PhotoPanel
                src={liveImages.workflow}
                alt="Website planning table with a laptop and notes, representing clinic enquiry workflow redesign planning."
                label="Workflow planning"
                caption="The redesign should connect pages, buttons, forms, and staff follow-up."
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <SectionIntro
            eyebrow="Scope"
            title="Redesign vs rebuild: what does your clinic actually need?"
            text="Some sites only need focused improvements. Others need a deeper rebuild because structure, content, technology, or SEO foundations are too weak."
          />
          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.68fr)_minmax(320px,0.48fr)] lg:items-start">
            <div>
              <div className="grid gap-3">
                {redesignOptions.map((option) => (
                  <article key={option.title} className="rounded-2xl border border-[#dbe5d4] bg-white p-4">
                    <h3 className="text-lg font-semibold leading-tight">{option.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{option.fit}</p>
                  </article>
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-muted">
                Scope affects budget. See the{' '}
                <Link to="/clinic-website-cost-india" className="font-semibold text-forest underline-offset-4 hover:underline">
                  clinic website cost guide
                </Link>{' '}
                or{' '}
                <Link to="/pricing" className="font-semibold text-forest underline-offset-4 hover:underline">
                  MedSite pricing
                </Link>{' '}
                for package direction.
              </p>
            </div>
            <VisualImage
              src="/redesign-images/redesign-vs-rebuild-tree.svg"
              alt="Decision tree showing when a clinic website needs a small refresh, content redesign, SEO-safe rebuild, appointment-focused redesign, or automation system."
              label="Decision tree"
              caption="Not every clinic needs a full rebuild. The audit decides the scope."
              compact
            />
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.68fr)_minmax(320px,0.48fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="SEO-safe redesign"
                title="SEO-safe clinic website redesign checklist"
                text="Redesigning without planning old pages and URLs can create avoidable SEO problems. SEO-safe redesign reduces risk. It does not guarantee rankings."
              />
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {seoChecklist.map((item) => (
                  <p key={item} className="flex gap-3 rounded-2xl border border-[#dbe5d4] bg-white p-3 text-sm leading-6 text-muted">
                    <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.8} />
                    {item}
                  </p>
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-muted">
                For deeper build-time SEO planning, read the{' '}
                <Link to="/clinic-website-seo" className="font-semibold text-forest underline-offset-4 hover:underline">
                  clinic website SEO foundation
                </Link>
                .
              </p>
            </div>
            <div className="grid gap-5">
              <div className="rounded-[24px] border border-[#dbe5d4] bg-white p-4 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]">
                <div className="mb-3">
                  <p className="text-sm font-semibold uppercase text-accent">SEO migration</p>
                  <p className="mt-1 text-sm font-semibold leading-5 text-forest">
                    Useful URLs, redirects, sitemap, and Search Console should be planned before launch.
                  </p>
                </div>
                <VisualImage
                  src="/redesign-images/seo-safe-redesign-checklist.svg"
                  alt="SEO-safe clinic website redesign checklist showing redirects, sitemap update, Search Console, canonical URLs, and internal links."
                  label="SEO migration"
                  caption="Useful URLs, redirects, sitemap, and Search Console should be planned before launch."
                  compact
                  hideCaption
                  className="shadow-none"
                />
              </div>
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
          <div className="mb-7">
            <SectionIntro
              eyebrow="Patient action"
              title="Improving patient enquiry flow during redesign"
              text="A redesign should make the next step obvious. Patients should not have to search for the phone number, WhatsApp button, location, or appointment form."
            />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {enquiryScopes.map((scope) => (
              <article key={scope.title} className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]">
                <h3 className="text-xl font-semibold leading-tight">{scope.title}</h3>
                <div className="mt-4 grid gap-2">
                  {scope.items.map((item) => (
                    <p key={item} className="flex gap-3 text-sm leading-6 text-muted">
                      <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.8} />
                      {item}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <SectionIntro
            eyebrow="Mobile UX"
            title="Mobile and UX upgrades that matter"
            text="Most patients will judge the clinic website on mobile first. Good clinic website UX is simple: patients should know what you do, why they can trust you, and how to contact you without confusion."
          />
          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.68fr)_minmax(320px,0.48fr)] lg:items-start">
            <div className="grid gap-2 sm:grid-cols-2">
              {mobileUpgrades.map((item) => (
                <p key={item} className="flex gap-3 rounded-2xl border border-[#dbe5d4] bg-white p-3 text-sm leading-6 text-muted">
                  <Smartphone className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.4} />
                  {item}
                </p>
              ))}
            </div>
            <PhotoPanel
              src={liveImages.planning}
              alt="Laptop and clinic website planning workspace used to review mobile usability and patient actions."
              label="Mobile planning"
              caption="Mobile changes should make contact and appointment actions easier to use."
            />
          </div>
        </Container>
      </Section>

      <Section className="py-6 sm:py-8 lg:py-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.5fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="MedSite audit"
                title="What MedSite audits before redesigning a clinic website"
                text="MedSite should not recommend a redesign blindly. The first step is to understand what is actually broken."
              />
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {auditItems.map((item) => (
                  <p key={item} className="flex gap-3 rounded-2xl border border-[#dbe5d4] bg-white p-3 text-sm leading-6 text-muted">
                    <FileSearch className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.4} />
                    {item}
                  </p>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta>Get Redesign Plan & Quote</PrimaryCta>
                <OutlineCta to={site.auditOptionPath}>Need an Existing Website Audit?</OutlineCta>
              </div>
            </div>
            <VisualImage
              src="/redesign-images/audit-checklist-readyflow.svg"
              alt="Clinic website audit checklist covering homepage clarity, service pages, mobile actions, SEO basics, forms, maps, and enquiry flow."
              label="Audit checklist"
              caption="The audit separates useful fixes from unnecessary rebuild work."
              compact
            />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro
              eyebrow="Cost and scope"
              title="How much does clinic website redesign cost?"
              text="Clinic website redesign cost depends on what needs to change: page count, content quality, mobile issues, SEO migration, appointment flow, follow-ups, dashboards, and third-party tools."
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <OutlineCta to="/pricing">View Pricing</OutlineCta>
              <PrimaryCta />
            </div>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {packageMapping.map((item) => (
              <article key={item.name} className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
                <p className="text-sm font-semibold uppercase text-accent">{item.price}</p>
                <h3 className="mt-2 text-2xl font-semibold leading-tight">{item.name}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 rounded-[24px] border border-[#dbe5d4] bg-[#fbfcf8] p-5 text-sm leading-6 text-muted">
            Domain, hosting, SMS, WhatsApp API tools, content writing beyond agreed
            scope, and automation providers may cost extra. EMR/EHR, billing,
            prescriptions, and medical records systems are not included by default.
            MedSite does not guarantee rankings or appointments.
          </p>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Clinic website redesign FAQs
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Questions before redesigning an existing clinic website.
            </h2>
          </div>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_12px_34px_rgb(6_40_31_/_5%)] open:bg-[#fbfcf8] sm:p-5">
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
            <div className="relative grid gap-5 lg:grid-cols-[minmax(0,0.7fr)_minmax(340px,0.44fr)] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-3 py-1 text-xs font-semibold uppercase text-primary">
                  <BadgeCheck className="size-3.5" strokeWidth={2.4} />
                  Redesign around enquiries
                </div>
                <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  Redesign your clinic website around patient enquiries
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/74 sm:text-base sm:leading-7">
                  Share your current website link, clinic type, services, current
                  issues, and preferred enquiry method. MedSite will review whether
                  you need a focused redesign, appointment-focused upgrade, or a larger
                  automation system.
                </p>
                <Link to="/founder" className="mt-4 inline-flex text-sm font-semibold text-white/72 underline-offset-4 hover:text-white hover:underline">
                  See the founder-led MedSite process
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <Link to={site.planQuotePath} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-forest transition-transform hover:scale-[1.03] sm:w-auto sm:px-6">
                  Get Clinic Website Plan & Quote
                  <ArrowUpRight className="size-4" strokeWidth={2.5} />
                </Link>
                <OutlineCta to={site.auditOptionPath} dark>
                  Need an Existing Website Audit?
                </OutlineCta>
                <OutlineCta to="/pricing" dark>
                  View Pricing
                </OutlineCta>
                <OutlineCta to="/contact" dark>
                  Contact MedSite
                </OutlineCta>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  )
}
