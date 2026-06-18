import { useEffect, useId } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  ExternalLink,
  FileText,
  MessageSquareText,
  SearchCheck,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'

import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'
import { businessLinks } from '../lib/businessLinks'
import { site } from '../lib/site'

const founder = {
  name: 'Aditya Bajpai',
  role: 'Founder of MedSite',
  linkedin: businessLinks.linkedin,
  instagram: businessLinks.instagram,
  whatsapp: businessLinks.whatsapp,
  google: businessLinks.googleBusinessProfile,
}

const processSteps = [
  {
    title: 'Understand the clinic',
    text: 'MedSite first understands your clinic type, services, current website status, preferred enquiry method, budget range, and timeline.',
  },
  {
    title: 'Recommend the right scope',
    text: 'Aditya recommends the simplest package that fits the requirement instead of pushing the biggest package by default.',
  },
  {
    title: 'Build around patient actions',
    text: 'The website is planned around service clarity, mobile actions, WhatsApp/call buttons, appointment forms, Google Maps, and trust sections.',
  },
  {
    title: 'Launch with clear next steps',
    text: 'After launch, MedSite guides you on what is included, what can be upgraded later, and what requires separate tools or scope.',
  },
]

const principles = [
  {
    title: 'Clarity beats decoration',
    text: 'Patients should understand your services before they admire your design.',
    icon: FileText,
  },
  {
    title: 'Trust should be real',
    text: 'Doctor profiles, clinic details, location, FAQs, and genuine reviews matter more than fake claims.',
    icon: ShieldCheck,
  },
  {
    title: 'Mobile actions should be obvious',
    text: 'Call, WhatsApp, appointment request, and map actions should be easy to find on mobile.',
    icon: Smartphone,
  },
  {
    title: 'SEO starts with structure',
    text: 'Service pages, clean headings, local details, and crawlable content create a better visibility foundation.',
    icon: SearchCheck,
  },
  {
    title: 'Build only what is useful',
    text: 'Not every clinic needs automation on day one. MedSite recommends what fits now and what can wait.',
    icon: Check,
  },
]

const noPromises = [
  'MedSite does not guarantee Google rankings, traffic, leads, or appointment volume.',
  'MedSite does not use fake case studies, fake testimonials, or fake growth claims.',
  'Founder-led does not mean unlimited availability or instant turnaround for every request.',
  'Scope, timeline, and final recommendation depend on real clinic requirements.',
  'WhatsApp API, SMS, email tools, booking tools, hosting, domains, AI voice/calling tools, and other third-party services may cost extra.',
  'MedSite websites are not hospital management systems by default. EMR/EHR, billing, prescriptions, medical records, and sensitive patient-data workflows are not included unless separately scoped.',
]

const platformLinks = [
  {
    title: 'Aditya on LinkedIn',
    text: 'See the founder profile behind MedSite.',
    href: founder.linkedin,
    ariaLabel: 'Visit Aditya Bajpai on LinkedIn',
    platform: 'linkedin',
  },
  {
    title: 'MedSite on Instagram',
    text: 'Follow MedSite updates and project direction.',
    href: founder.instagram,
    ariaLabel: 'Visit MedSite on Instagram',
    platform: 'instagram',
  },
  {
    title: 'Message MedSite',
    text: 'Discuss your clinic website or website project directly.',
    href: founder.whatsapp,
    ariaLabel: 'Message MedSite on WhatsApp',
    platform: 'whatsapp',
  },
  {
    title: 'MedSite on Google',
    text: "View MedSite's Google Business Profile.",
    href: founder.google,
    ariaLabel: 'View MedSite on Google Business Profile',
    platform: 'google',
  },
] as const

type Platform = (typeof platformLinks)[number]['platform']

const nextSteps = [
  { title: 'Understand clinic website design', href: '/clinic-website-design' },
  { title: 'See appointment-focused website systems', href: '/appointment-focused-clinic-websites' },
  { title: 'Learn about clinic website SEO', href: '/clinic-website-seo' },
  { title: 'Compare website vs platforms', href: '/clinic-website-vs-platforms' },
  { title: 'View clinic website pricing', href: '/pricing' },
  { title: 'Request your plan and quote', href: site.planQuotePath },
]

const faqs = [
  {
    question: 'Who runs MedSite?',
    answer:
      'MedSite is led by Aditya Bajpai, the founder behind the studio. He is directly involved in clinic website planning, package recommendations, and communication.',
  },
  {
    question: 'Is MedSite an agency or a freelancer?',
    answer:
      'MedSite is best described as a founder-led studio. It is smaller and more direct than a large agency, but more structured than a casual one-off freelancer setup.',
  },
  {
    question: 'Will I work directly with the founder?',
    answer:
      'Yes. Founder-led means you communicate directly with Aditya during planning and scope discussions instead of only dealing with a sales or account layer.',
  },
  {
    question: 'Why does MedSite focus on clinic websites?',
    answer:
      'Clinic websites need more than good visuals. They need service clarity, doctor and clinic trust, mobile-friendly actions, Google Maps, enquiry forms, and appointment flow.',
  },
  {
    question: 'Do you guarantee Google rankings or more appointments?',
    answer:
      'No. MedSite does not guarantee rankings, traffic, or appointment volume. The goal is to build a clearer website foundation and stronger enquiry path.',
  },
  {
    question: 'How do you recommend the right package?',
    answer:
      'MedSite looks at your clinic type, current website status, services, doctors, enquiry method, budget range, timeline, and whether you need follow-ups or automation.',
  },
  {
    question: 'Can I start small and upgrade later?',
    answer:
      'Yes. Many clinics can start with a focused website and add appointment flows, review requests, dashboards, or automation later when the need is real.',
  },
  {
    question: 'How do I contact MedSite?',
    answer:
      'You can request a plan and quote, message MedSite on WhatsApp, visit Instagram, connect with Aditya on LinkedIn, or use the Contact page.',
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
      className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-[#06281f] transition-transform duration-300 hover:scale-[1.03] hover:bg-[#b7ef92] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-6"
    >
      {children}
      <ArrowUpRight className="size-4" strokeWidth={2.5} />
    </Link>
  )
}

function PricingCta() {
  return (
    <Link
      to="/pricing"
      className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#bfd0c8] bg-white px-5 py-3 text-center text-sm font-semibold text-[#06281f] shadow-sm transition-transform duration-300 hover:scale-[1.03] hover:bg-[#f4faf0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-6"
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
      <h2 className="mt-3 text-2xl font-bold leading-tight text-forest sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{text}</p> : null}
    </div>
  )
}

function PlatformLogo({
  platform,
  className = 'size-6',
}: {
  platform: Platform
  className?: string
}) {
  const gradientId = useId()

  if (platform === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        <defs>
          <radialGradient id={gradientId} cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#FEDA75" />
            <stop offset="25%" stopColor="#FA7E1E" />
            <stop offset="50%" stopColor="#D62976" />
            <stop offset="75%" stopColor="#962FBF" />
            <stop offset="100%" stopColor="#4F5BD5" />
          </radialGradient>
        </defs>
        <rect width="24" height="24" rx="6" fill={`url(#${gradientId})`} />
        <path
          fill="#fff"
          d="M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4Zm0 7.55a2.95 2.95 0 1 1 0-5.9 2.95 2.95 0 0 1 0 5.9Zm4.82-7.72a1.08 1.08 0 1 1-2.16 0 1.08 1.08 0 0 1 2.16 0Z"
        />
        <path
          fill="#fff"
          d="M12 3.85c2.2 0 2.46.01 3.34.05.8.04 1.23.17 1.52.28.38.15.66.33.95.62.29.29.47.57.62.95.11.29.24.72.28 1.52.04.88.05 1.14.05 3.34s-.01 2.46-.05 3.34c-.04.8-.17 1.23-.28 1.52-.15.38-.33.66-.62.95-.29.29-.57.47-.95.62-.29.11-.72.24-1.52.28-.88.04-1.14.05-3.34.05s-2.46-.01-3.34-.05c-.8-.04-1.23-.17-1.52-.28a2.55 2.55 0 0 1-.95-.62 2.55 2.55 0 0 1-.62-.95c-.11-.29-.24-.72-.28-1.52-.04-.88-.05-1.14-.05-3.34s.01-2.46.05-3.34c.04-.8.17-1.23.28-1.52.15-.38.33-.66.62-.95.29-.29.57-.47.95-.62.29-.11.72-.24 1.52-.28.88-.04 1.14-.05 3.34-.05Zm0-1.6c-2.24 0-2.53.01-3.41.05-.89.04-1.51.18-2.04.39a4.24 4.24 0 0 0-1.5.98 4.24 4.24 0 0 0-.98 1.5c-.21.53-.35 1.15-.39 2.04-.04.88-.05 1.17-.05 3.41s.01 2.53.05 3.41c.04.89.18 1.51.39 2.04.22.55.51 1.02.98 1.5.48.47.95.76 1.5.98.53.21 1.15.35 2.04.39.88.04 1.17.05 3.41.05s2.53-.01 3.41-.05c.89-.04 1.51-.18 2.04-.39a4.24 4.24 0 0 0 1.5-.98c.47-.48.76-.95.98-1.5.21-.53.35-1.15.39-2.04.04-.88.05-1.17.05-3.41s-.01-2.53-.05-3.41c-.04-.89-.18-1.51-.39-2.04a4.24 4.24 0 0 0-.98-1.5 4.24 4.24 0 0 0-1.5-.98c-.53-.21-1.15-.35-2.04-.39-.88-.04-1.17-.05-3.41-.05Z"
        />
      </svg>
    )
  }

  if (platform === 'whatsapp') {
    return (
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        <path
          fill="#25D366"
          d="M16.02 3.2A12.7 12.7 0 0 0 5.1 22.37L3.7 28.8l6.55-1.55A12.7 12.7 0 1 0 16.02 3.2Z"
        />
        <path
          fill="#fff"
          d="M16.02 5.45a10.45 10.45 0 0 1 8.88 15.95 10.48 10.48 0 0 1-13.96 3.74l-.4-.22-3.8.9.8-3.73-.24-.4A10.45 10.45 0 0 1 16.02 5.45Zm-4.38 4.64c-.23 0-.6.08-.92.44-.32.35-1.2 1.17-1.2 2.86s1.23 3.32 1.4 3.55c.17.23 2.38 3.82 5.86 5.2 2.9 1.14 3.49.92 4.12.86.63-.06 2.03-.83 2.32-1.63.29-.8.29-1.49.2-1.63-.08-.14-.31-.23-.65-.4-.34-.17-2.03-1-2.34-1.12-.32-.12-.55-.17-.78.17-.23.34-.9 1.12-1.1 1.35-.2.23-.4.26-.74.09-.34-.17-1.45-.53-2.76-1.7-1.02-.9-1.7-2.02-1.9-2.36-.2-.34-.02-.53.15-.7.16-.16.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.08-.17-.75-1.84-1.04-2.52-.27-.65-.55-.56-.78-.57h-.66Z"
        />
      </svg>
    )
  }

  if (platform === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
        <path
          fill="#0A66C2"
          d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.54V9H7.1v11.45ZM22.23 0H1.76C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.76 24h20.47c.97 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0Z"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <path fill="#34A853" d="M12 22s7-6.4 7-13A7 7 0 0 0 5 9c0 6.6 7 13 7 13Z" />
      <path fill="#4285F4" d="M12 22s7-6.4 7-13c0-2.16-.98-4.1-2.52-5.38L12 22Z" />
      <path fill="#FBBC05" d="M5 9c0-2.12.94-4.02 2.42-5.3L12 22S5 15.6 5 9Z" />
      <path fill="#EA4335" d="M7.42 3.7A7 7 0 0 1 16.48 3.62L12 8.1 7.42 3.7Z" />
      <circle cx="12" cy="9" r="2.45" fill="#fff" />
      <circle cx="12" cy="9" r="1.35" fill="#4285F4" />
    </svg>
  )
}

function FounderCard() {
  return (
    <figure
      className="w-full max-w-xl justify-self-center rounded-[28px] border border-[#dbe5d4] bg-white p-3 shadow-[0_28px_90px_rgb(6_40_31_/_12%)] lg:max-w-none"
    >
      <div className="rounded-[24px] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-5 text-white">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase text-primary">aditya-MedSite-founder</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight">{founder.name}</h2>
            <p className="mt-2 text-base font-semibold text-white/78">{founder.role}</p>
          </div>
          <img
            src="/aditya.jpeg"
            alt="Aditya Bajpai, founder of MedSite, a clinic website studio in India."
            className="size-20 shrink-0 rounded-3xl border-4 border-white object-cover object-[50%_28%] shadow-[0_16px_38px_rgb(0_0_0_/_24%)]"
            loading="eager"
            decoding="async"
          />
        </div>
        <p className="mt-6 text-base leading-7 text-white/78">
          Clinic website planning, direct communication, and honest scope for
          doctors and clinics in India.
        </p>
        <div className="mt-6 grid grid-cols-4 gap-2">
          {platformLinks.map(({ title, href, ariaLabel, platform }) => (
            <a
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ariaLabel}
              className="grid min-h-12 place-items-center rounded-2xl border border-white/50 bg-white text-[#06281f] shadow-sm transition-transform hover:scale-[1.04] hover:bg-[#f4faf0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              style={{ color: '#06281f' }}
            >
              <PlatformLogo platform={platform} className="size-7" />
            </a>
          ))}
        </div>
      </div>
    </figure>
  )
}

function ProcessDiagram() {
  return (
    <figure
      role="img"
      aria-label="MedSite founder-led process from clinic understanding to scope recommendation, website build, and launch."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-accent">
        MedSite-founder-led-process
      </p>
      <div className="mt-5 grid gap-3 md:grid-cols-4">
        {processSteps.map((step, index) => (
          <div key={step.title} className="rounded-2xl bg-[#f4faf0] p-4">
            <span className="grid size-9 place-items-center rounded-full bg-white text-forest">
              {index + 1}
            </span>
            <h3 className="mt-3 text-base font-semibold leading-tight">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
          </div>
        ))}
      </div>
    </figure>
  )
}

export function FounderPage() {
  useEffect(() => {
    document.title = 'Meet the Founder Behind MedSite | Clinic Website Studio in India'
    setMetaTag(
      'description',
      'Meet Aditya Bajpai, the founder behind MedSite, a founder-led clinic website studio in India focused on clear scope, patient trust, direct communication, and appointment-focused website planning.',
    )
    setMetaTag('og:title', 'Meet the Founder Behind MedSite', 'property')
    setMetaTag(
      'og:description',
      'MedSite is a founder-led clinic website studio in India focused on direct communication, honest scope, patient trust, and practical clinic website planning.',
      'property',
    )
    setCanonical('/founder')
  }, [])

  return (
    <div className="overflow-hidden bg-[#f6f9f2] text-forest">
      <Section className="relative border-t border-border pb-12 pt-14 sm:pb-16 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 opacity-[0.34] [background-image:radial-gradient(circle_at_14%_18%,rgb(255_255_255_/_0.72),transparent_24%),linear-gradient(120deg,transparent_0%,rgb(6_40_31_/_0.035)_30%,transparent_54%)] [background-size:760px_520px,620px_500px]" />
        <Container className="relative max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.5fr)] lg:items-center">
            <div className="max-w-4xl min-w-0">
              <p className="text-sm font-semibold uppercase text-accent">
                Founder-led clinic website studio
              </p>
              <h1 className="mt-4 text-[clamp(2.25rem,7vw,4.8rem)] font-bold leading-[0.98]">
                Meet the Founder Behind MedSite
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                MedSite is a founder-led clinic website studio in India. The
                studio is built around direct communication, clear scope, and
                practical clinic websites that help patients understand
                services, trust the clinic, and take the next step.
              </p>
              <div className="mt-5 rounded-[24px] border border-[#dbe5d4] bg-white/84 p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
                <p className="text-sm font-semibold uppercase text-accent">
                  Direct answer
                </p>
                <p className="mt-3 text-base leading-7 text-muted">
                  MedSite is led by {founder.name}, the founder behind the
                  studio. MedSite builds clinic websites and
                  appointment-focused website systems for doctors and clinics in
                  India, with a focus on service clarity, patient trust,
                  mobile-first actions, honest scope, and direct founder-led
                  planning.
                </p>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta />
                <PricingCta />
              </div>
              <p className="mt-4 text-sm font-semibold text-forest">
                Founder-led - Clinic-focused - No fake ranking or appointment
                promises
              </p>
            </div>
            <FounderCard />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.72fr)] lg:items-start">
            <SectionIntro
              eyebrow="Who is behind MedSite?"
              title="A small studio led by Aditya Bajpai"
              text="MedSite is small and founder-led by design. Clinic owners are not handed through a large sales or account layer. Founder involvement means planning, package direction, and scope are handled with context."
            />
            <div className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 text-base leading-7 text-muted shadow-[0_18px_54px_rgb(6_40_31_/_6%)] sm:p-6">
              <p>
                Aditya is the person behind MedSite's planning direction. The
                page, package, and feature recommendation starts with what your
                clinic actually needs: new website, redesign, appointment flow,
                stronger Google visibility foundation, or a simple starting
                point.
              </p>
              <a
                href={founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Aditya Bajpai on LinkedIn"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest underline-offset-4 hover:underline"
              >
                Aditya on LinkedIn
                <ExternalLink className="size-4" strokeWidth={2.4} />
              </a>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,0.65fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Clinic focus"
                title="Why MedSite focuses on clinic websites"
                text="Clinics do not need only pretty pages. They need clear treatment explanation, doctor and clinic trust, mobile-friendly design, call and WhatsApp actions, appointment request forms, Google Maps clarity, basic SEO foundation, and follow-up flow when needed."
              />
              <p className="mt-5 text-base leading-7 text-muted">
                A good clinic website should help patients answer four
                questions quickly: what do you offer, can I trust you, where
                are you, and how do I contact or book?
              </p>
            </div>
            <div className="grid gap-3">
              {[
                ['clinic website design', '/clinic-website-design'],
                ['appointment-focused clinic websites', '/appointment-focused-clinic-websites'],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  to={href}
                  className="flex items-center justify-between gap-4 rounded-[22px] border border-[#dbe5d4] bg-white p-5 text-base font-semibold text-forest shadow-[0_14px_42px_rgb(6_40_31_/_5%)] hover:border-[#bfeaa3]"
                >
                  {label}
                  <ArrowRight className="size-4" strokeWidth={2.6} />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro
              eyebrow="Founder-led process"
              title="How founder-led work at MedSite works"
              text="The process starts with clinic context before visual design. That keeps the recommendation practical and helps avoid building features the clinic does not need yet."
            />
            <PrimaryCta />
          </div>
          <ProcessDiagram />
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6">
            <SectionIntro
              eyebrow="MedSite principles"
              title="What MedSite believes about clinic websites"
              text="MedSite's point of view is practical: the website should help patients understand, trust, and act. It should not be built around decoration, fake claims, or automation that does not fit the clinic."
            />
          </div>
          <div
            role="img"
            aria-label="MedSite principles for clinic websites: clarity, trust, mobile actions, SEO structure, and honest scope."
            className="grid gap-4 md:grid-cols-2 xl:grid-cols-5"
          >
            {principles.map(({ title, text, icon: Icon }) => (
              <article
                key={title}
                className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
              >
                <span className="grid size-10 place-items-center rounded-full bg-[#e5f5da]">
                  <Icon className="size-5" strokeWidth={2.4} />
                </span>
                <h3 className="mt-4 text-lg font-semibold leading-tight">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm leading-6 text-muted">
            This connects to the{' '}
            <Link to="/clinic-website-seo" className="font-semibold text-forest underline-offset-4 hover:underline">
              clinic website SEO foundation
            </Link>{' '}
            and the role of a{' '}
            <Link to="/clinic-website-vs-platforms" className="font-semibold text-forest underline-offset-4 hover:underline">
              clinic website vs platforms
            </Link>
            .
          </p>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-7 lg:p-8">
            <SectionIntro
              eyebrow="Scope boundaries"
              title="What MedSite does not promise"
              text="This is not a negative section. It is here because honest scope protects both the clinic and the studio."
            />
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {noPromises.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl bg-[#f4faf0] p-4 text-sm leading-6 text-muted">
                  <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.6} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6">
            <SectionIntro
              eyebrow="Verified links"
              title="Connect with MedSite"
              text="If you want to verify the studio or start a conversation directly, these are the official MedSite links."
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {platformLinks.map(({ title, text, href, ariaLabel, platform }) => (
              <a
                key={title}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ariaLabel}
                className="group rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)] transition-transform hover:scale-[1.02]"
              >
                <span className="grid size-11 place-items-center rounded-full bg-[#e5f5da] text-forest">
                  <PlatformLogo platform={platform} className="size-6" />
                </span>
                <h3 className="mt-4 text-xl font-semibold leading-tight text-forest">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest">
                  Open official link
                  <ExternalLink className="size-4" strokeWidth={2.4} />
                </span>
              </a>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6">
            <SectionIntro
              eyebrow="Useful next steps"
              title="Choose the next page based on what you need"
              text="This page explains who is behind MedSite. These pages explain the work, pricing, and planning path in more detail."
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {nextSteps.map((step) => (
              <Link
                key={step.href}
                to={step.href}
                className="flex items-center justify-between gap-4 rounded-[22px] border border-[#dbe5d4] bg-white p-4 text-sm font-semibold text-forest shadow-[0_14px_42px_rgb(6_40_31_/_5%)] hover:border-[#bfeaa3]"
              >
                {step.title}
                <ArrowRight className="size-4 shrink-0" strokeWidth={2.6} />
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">FAQ</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Common questions about MedSite
            </h2>
          </div>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-[22px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-[#e5f5da]">
                    <CircleHelp className="size-4" strokeWidth={2.5} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-tight">{faq.question}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{faq.answer}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pb-10 pt-6 sm:pb-12 lg:pb-14">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="overflow-hidden rounded-[26px] border border-[#dbe5d4] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-5 text-white shadow-[0_22px_70px_rgb(6_40_31_/_12%)] sm:p-6 lg:p-7">
            <div className="relative grid gap-5 lg:grid-cols-[minmax(0,0.7fr)_minmax(300px,0.36fr)] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase text-primary">
                  Founder-led guidance
                </p>
                <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  Plan your clinic website with direct founder-led guidance
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-white/76 sm:text-base sm:leading-7">
                  Tell MedSite your clinic type, current website status,
                  services, preferred enquiry method, and budget range. Aditya
                  will help you understand the right website path before you
                  spend on design, appointment systems, or automation.
                </p>
                <Link
                  to={site.auditOptionPath}
                  className="mt-5 inline-flex text-sm font-semibold text-white/72 underline-offset-4 hover:text-primary hover:underline"
                >
                  Already have a website? Need an Existing Website Audit?
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <PrimaryCta />
                <PricingCta />
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/30 bg-white/10 px-5 py-3 text-center text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto sm:px-6"
                >
                  Contact MedSite
                  <MessageSquareText className="size-4" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  )
}
