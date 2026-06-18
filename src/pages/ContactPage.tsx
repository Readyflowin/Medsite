import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardList,
  ExternalLink,
  FileSearch,
  HelpCircle,
  Send,
} from 'lucide-react'

import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'
import { businessLinks } from '../lib/businessLinks'
import { site } from '../lib/site'

const contactOptions = [
  {
    title: 'Get a clinic website plan and quote',
    text: 'Best if you want a clear recommendation for the Rs. 25,000, Rs. 40,000, or Rs. 75,000+ package.',
    cta: 'Get Clinic Website Plan & Quote',
    href: site.planQuotePath,
    icon: ClipboardList,
  },
  {
    title: 'Message on WhatsApp',
    text: 'Best for quick project questions, clinic website enquiries, or discussing your current website.',
    cta: 'Message MedSite on WhatsApp',
    href: businessLinks.whatsapp,
    logoSrc: '/platform-logos/whatsapp.svg',
    logoAlt: 'WhatsApp logo',
    external: true,
  },
  {
    title: 'View pricing first',
    text: "Best if you want to understand MedSite's clinic website packages before contacting.",
    cta: 'View Pricing',
    href: '/pricing',
    icon: FileSearch,
  },
  {
    title: 'Existing website audit',
    text: 'Best if your clinic already has a website and you want to know what should be fixed before redesigning.',
    cta: 'Need an Existing Website Audit?',
    href: site.auditOptionPath,
    icon: HelpCircle,
  },
]

const briefItems = [
  'clinic name',
  'city/location',
  'current website link, if any',
  'clinic type or specialty',
  'number of doctors/services',
  'whether you need a new website or redesign',
  'whether you need only enquiry forms or appointment flow',
  'whether you need WhatsApp/call buttons',
  'whether you need reminders, review requests, or dashboard',
  'approximate budget range',
  'ideal launch timeline',
]

const pathOptions = [
  { label: 'You need a new clinic website', href: '/clinic-website-design' },
  {
    label: 'You need appointment forms, reminders, or follow-ups',
    href: '/appointment-focused-clinic-websites',
  },
  { label: 'You want Google visibility basics', href: '/clinic-website-seo' },
  {
    label:
      'You are comparing website vs Google Business Profile, Practo, Instagram, or WhatsApp',
    href: '/clinic-website-vs-platforms',
  },
  { label: 'You want to understand website cost', href: '/clinic-website-cost-india' },
  { label: 'You want to verify who is behind MedSite', href: '/founder' },
]

const platformLinks = [
  {
    label: 'Aditya on LinkedIn',
    href: businessLinks.linkedin,
    ariaLabel: 'Visit Aditya Bajpai on LinkedIn',
    logoSrc: '/platform-logos/linkedin.svg',
    logoAlt: 'LinkedIn logo',
  },
  {
    label: 'MedSite on Instagram',
    href: businessLinks.instagram,
    ariaLabel: 'Visit MedSite on Instagram',
    logoSrc: '/platform-logos/instagram.svg',
    logoAlt: 'Instagram logo',
  },
  {
    label: 'Message MedSite on WhatsApp',
    href: businessLinks.whatsapp,
    ariaLabel: 'Message MedSite on WhatsApp',
    logoSrc: '/platform-logos/whatsapp.svg',
    logoAlt: 'WhatsApp logo',
  },
  {
    label: 'MedSite on Google',
    href: businessLinks.googleBusinessProfile,
    ariaLabel: 'View MedSite on Google Business Profile',
    logoSrc: '/platform-logos/google-maps.svg',
    logoAlt: 'Google Maps logo',
  },
]

const faqs = [
  {
    question: 'What is the best way to contact MedSite?',
    answer:
      'The best way is to use the Plan & Quote page if you want a project recommendation. For quick questions, WhatsApp is the fastest option.',
  },
  {
    question: 'Can I message directly on WhatsApp?',
    answer: 'Yes. You can message MedSite on WhatsApp using the contact button on this page.',
  },
  {
    question: 'Do I need a full brief before contacting?',
    answer:
      'No. Share your clinic type, current website status, basic requirement, and budget range. MedSite can help define the right scope.',
  },
  {
    question: 'Can I ask about pricing before booking?',
    answer:
      'Yes. You can view the Pricing page first or send your requirement for a package recommendation.',
  },
  {
    question: 'Can MedSite audit my existing clinic website?',
    answer:
      'Yes. Use the existing website audit option if you already have a website and want to understand what should be fixed before redesign.',
  },
  {
    question: 'Do you guarantee rankings or appointments?',
    answer:
      'No. MedSite does not guarantee rankings, leads, or appointment volume. The focus is on clear website structure, patient trust, and enquiry flow.',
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

function InternalCta({
  to,
  children,
  variant = 'primary',
}: {
  to: string
  children: string
  variant?: 'primary' | 'secondary' | 'tertiary'
}) {
  const styles = {
    primary:
      'bg-primary text-[#06281f] shadow-[0_14px_34px_rgb(168_231_127_/_24%)] hover:bg-[#b7ef92]',
    secondary: 'border border-[#cbd9c2] bg-white text-[#06281f] shadow-sm hover:bg-[#f4faf0]',
    tertiary: 'text-[#06281f] underline-offset-4 hover:text-[#2f7d23] hover:underline',
  }

  return (
    <Link
      to={to}
      className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-center text-sm font-semibold transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06281f] sm:w-auto sm:px-6 ${styles[variant]}`}
    >
      {children}
      {variant === 'tertiary' ? (
        <ArrowRight className="size-4" strokeWidth={2.5} />
      ) : (
        <ArrowUpRight className="size-4" strokeWidth={2.5} />
      )}
    </Link>
  )
}

function WhatsAppCta({ children = 'Message on WhatsApp' }: { children?: string }) {
  return (
    <a
      href={businessLinks.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message MedSite on WhatsApp with a prefilled clinic website project message"
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#cbd9c2] bg-white px-5 py-3 text-center text-sm font-semibold text-[#06281f] shadow-sm transition-transform hover:scale-[1.03] hover:bg-[#f4faf0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06281f] sm:w-auto sm:px-6"
    >
      <img
        src="/platform-logos/whatsapp.svg"
        alt=""
        width={24}
        height={24}
        className="size-4 object-contain"
        decoding="async"
      />
      {children}
    </a>
  )
}

export function ContactPage() {
  useEffect(() => {
    document.title = 'Contact MedSite | Clinic Website Studio in India'
    setMetaTag(
      'description',
      'Contact MedSite for clinic website design, appointment-focused website systems, pricing questions, existing website audits, or direct WhatsApp project discussion.',
    )
    setCanonical('/contact')
    setMetaTag('og:title', 'Contact MedSite', 'property')
    setMetaTag(
      'og:description',
      'Discuss your clinic website, redesign, appointment flow, pricing, or website project directly with MedSite.',
      'property',
    )
  }, [])

  return (
    <div className="overflow-hidden bg-[#f6f9f2] text-[#06281f]">
      <Section className="border-t border-border pb-12 pt-14 sm:pb-16 sm:pt-18 lg:pb-20 lg:pt-24">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.84fr)_minmax(320px,0.42fr)] lg:items-end">
            <div className="max-w-4xl">
              <p className="text-sm font-semibold uppercase text-accent">
                Founder-led contact
              </p>
              <h1 className="mt-4 text-[clamp(2.35rem,8vw,5rem)] font-bold leading-[0.98] text-forest">
                Contact MedSite
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                Have a clinic website, redesign, pricing, or appointment-flow
                requirement? Contact MedSite and share what you want to build.
                MedSite is founder-led, so your project direction and package
                recommendation are handled with clear scope instead of generic
                agency replies.
              </p>
              <p className="mt-4 max-w-3xl text-sm font-semibold leading-6 text-[#06281f] sm:text-base">
                Founder-led . Clinic websites . Direct WhatsApp conversation .
                Clear package guidance
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <InternalCta to={site.planQuotePath}>
                  Get Clinic Website Plan & Quote
                </InternalCta>
                <WhatsAppCta />
              </div>
              <p className="mt-4 text-sm leading-6 text-muted">
                For the fastest project discussion, use the Plan & Quote page or
                WhatsApp.
              </p>
            </div>

            <aside className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-6">
              <span className="grid size-12 place-items-center rounded-full bg-[#e5f5da] text-[#06281f]">
                <Send className="size-5" aria-hidden="true" strokeWidth={2.4} />
              </span>
              <h2 className="mt-5 text-2xl font-semibold leading-tight">
                Direct project routes
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Choose a quote request, WhatsApp conversation, pricing review, or
                existing-site audit depending on how clear your requirement feels
                today.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <InternalCta to="/pricing" variant="secondary">
                  View Pricing
                </InternalCta>
                <InternalCta to={site.auditOptionPath} variant="tertiary">
                  Need an Existing Website Audit?
                </InternalCta>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section className="py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Contact options
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Choose how you want to contact MedSite
            </h2>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {contactOptions.map(({ title, text, cta, href, icon: Icon, logoSrc, logoAlt, external }) => (
              <article
                key={title}
                className="flex min-h-full flex-col rounded-[24px] border border-[#dbe5d4] bg-[#fbfcf8] p-5 shadow-[0_18px_55px_rgb(6_40_31_/_7%)]"
              >
                <span className="grid size-11 place-items-center rounded-full bg-[#e5f5da] text-[#06281f]">
                  {logoSrc ? (
                    <img
                      src={logoSrc}
                      alt={logoAlt}
                      width={24}
                      height={24}
                      className="size-5 object-contain"
                      decoding="async"
                    />
                  ) : Icon ? (
                    <Icon className="size-5" aria-hidden="true" strokeWidth={2.4} />
                  ) : null}
                </span>
                <h3 className="mt-5 text-xl font-semibold leading-tight">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted">{text}</p>
                {external ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-center text-sm font-semibold text-[#06281f] ring-1 ring-[#cbd9c2] transition hover:bg-[#f4faf0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06281f]"
                  >
                    {cta}
                    <ArrowUpRight className="size-4" aria-hidden="true" strokeWidth={2.5} />
                  </a>
                ) : (
                  <Link
                    to={href}
                    className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-center text-sm font-semibold text-[#06281f] ring-1 ring-[#cbd9c2] transition hover:bg-[#f4faf0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06281f]"
                  >
                    {cta}
                    <ArrowRight className="size-4" aria-hidden="true" strokeWidth={2.5} />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-7 lg:grid-cols-[0.52fr_1fr] lg:p-8">
            <div>
              <p className="text-sm font-semibold uppercase text-accent">
                Helpful details
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                What to share before contacting
              </h2>
              <p className="mt-4 text-base leading-7 text-muted">
                You do not need a perfect brief. Even a rough idea is enough.
                MedSite can help you turn it into the right package direction.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {briefItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#06281f]">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-[#06281f]">
                    <Check className="size-3.5" aria-hidden="true" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section className="py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Starting point
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Not sure where to start?
            </h2>
          </div>
          <div className="mt-7 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {pathOptions.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="group flex min-h-20 items-center justify-between gap-4 rounded-2xl border border-[#dbe5d4] bg-white px-4 py-4 text-sm font-semibold leading-6 text-[#06281f] shadow-[0_10px_30px_rgb(6_40_31_/_5%)] transition hover:border-[#bfeaa3] hover:bg-[#f4faf0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06281f]"
              >
                <span>{item.label}</span>
                <ArrowRight
                  className="size-4 shrink-0 text-[#06281f] transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                  strokeWidth={2.5}
                />
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-7">
            <p className="text-sm font-semibold uppercase text-accent">
              External verification
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Official MedSite links
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {platformLinks.map(({ label, href, ariaLabel, logoSrc, logoAlt }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={ariaLabel}
                  className="group inline-flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] px-4 py-3 text-sm font-semibold text-[#06281f] transition hover:border-[#bfeaa3] hover:bg-[#f4faf0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06281f]"
                >
                  <span className="inline-flex min-w-0 items-center gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e5f5da]">
                      <img
                        src={logoSrc}
                        alt={logoAlt}
                        width={24}
                        height={24}
                        className="size-4 object-contain"
                        decoding="async"
                      />
                    </span>
                    <span className="min-w-0">{label}</span>
                  </span>
                  <ExternalLink
                    className="size-4 shrink-0 text-[#06281f]"
                    aria-hidden="true"
                    strokeWidth={2.4}
                  />
                </a>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase text-accent">FAQ</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Contact questions
            </h2>
          </div>
          <div className="mt-7 grid gap-3 lg:grid-cols-2">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-[22px] border border-[#dbe5d4] bg-white p-5 shadow-[0_10px_30px_rgb(6_40_31_/_5%)]"
              >
                <h3 className="text-base font-semibold leading-6">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{faq.answer}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pb-14 pt-10 sm:pb-18 sm:pt-14 lg:pb-24 lg:pt-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="rounded-[28px] border border-[#dbe5d4] bg-[linear-gradient(135deg,#07372c_0%,#001f18_100%)] p-5 text-white shadow-[0_28px_90px_rgb(6_40_31_/_15%)] sm:p-8 lg:p-10">
            <h2 className="max-w-4xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Ready to discuss your clinic website?
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-white/78 sm:text-lg sm:leading-8">
              Share your clinic type, website status, services, preferred
              enquiry method, and rough budget. MedSite will help you
              understand whether a Rs. 25,000 launch website, Rs. 40,000
              appointment-focused website, or Rs. 75,000+ automation system fits
              best.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <InternalCta to={site.planQuotePath}>
                Get Clinic Website Plan & Quote
              </InternalCta>
              <WhatsAppCta />
              <InternalCta to="/pricing" variant="secondary">
                View Pricing
              </InternalCta>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  )
}
