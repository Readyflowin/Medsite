import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  ClipboardList,
  FileText,
  LayoutDashboard,
  MailCheck,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

import { ExpandablePricingPackages } from '../components/pricing/ExpandablePricingPackages'
import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { pricingPackages, pricingScopeNotes } from '../lib/pricing'
import { site } from '../lib/site'

const comparisonRows = [
  ['Starting price', '₹25,000', '₹40,000', '₹75,000+'],
  ['Page count', 'Up to 10 pages', 'Up to 15 pages', 'Up to 20 pages'],
  ['Enquiry form', 'Included', 'Included', 'Included'],
  ['WhatsApp/call actions', 'Included', 'Included', 'Included'],
  ['Google Maps', 'Included', 'Included', 'Included'],
  ['Basic SEO', 'Included', 'Included', 'Included'],
  ['Follow-up emails', 'Not included', 'Included', 'Included'],
  ['Appointment reminders', 'Not included', 'Included', 'Included'],
  ['Google review flow', 'Not included', 'Included', 'Included'],
  ['Lead tracking', 'Not included', 'Included', 'Included'],
  ['Dashboard', 'Not included', 'Not included', 'Included'],
  ['Patient/enquiry tabs', 'Not included', 'Not included', 'Included'],
  ['Voice assistant support', 'Not included', 'Separately scoped', 'Optional'],
  ['Post-launch support', '15 days', '20 days', '30 days'],
]

const costFactors = [
  {
    title: 'Number of pages',
    text: 'More services, doctors, locations, or treatment pages increase planning, design, and build scope.',
    icon: FileText,
  },
  {
    title: 'Service/treatment content depth',
    text: 'Detailed treatment pages, FAQs, local SEO structure, and copy improvement take more work than short brochure pages.',
    icon: ClipboardList,
  },
  {
    title: 'Appointment and enquiry flow',
    text: 'Forms, email notifications, WhatsApp CTA, call button placement, and Google Maps integration shape the user journey.',
    icon: WhatsAppIcon,
  },
  {
    title: 'Follow-up and review automation',
    text: 'Follow-up emails, appointment reminders, and Google review collection flows add workflow setup beyond page design.',
    icon: MailCheck,
  },
  {
    title: 'Dashboard or staff access',
    text: 'Clinic dashboard, patient lead tabs, status tracking, and staff login need a clearer system scope.',
    icon: LayoutDashboard,
  },
  {
    title: 'Third-party tools and usage costs',
    text: 'SMS, WhatsApp API, email tools, hosting, backend services, and voice calling are priced by providers.',
    icon: ShieldCheck,
  },
]

const addOns = [
  'Extra service page',
  'Google Business Profile optimization',
  'Copywriting/content improvement',
  'Appointment form setup',
  'WhatsApp API integration',
  'SMS reminder setup',
  'Email tool setup',
  'AI voice/calling assistant usage',
  'Hosting/backend provider costs',
  'Monthly website updates/support',
  'Monthly SEO support',
]

const recommendations = [
  {
    name: 'Clinic Launch Website',
    points: [
      'you need a complete online presence',
      'you want a professional clinic website quickly',
      'you need enquiry form, WhatsApp, call, Maps, and basic SEO',
    ],
  },
  {
    name: 'Appointment Growth Website',
    points: [
      'you want follow-ups, reminders, and review requests',
      'you want a stronger enquiry flow',
      'your clinic already gets referrals, Google visitors, or ad traffic',
    ],
  },
  {
    name: 'Clinic Automation System',
    points: [
      'you have staff or multiple doctors',
      'you need to track enquiries and appointments',
      'you want dashboard, patient tabs, reminders, and optional voice assistant support',
    ],
  },
]

const boundaries = [
  'We do not guarantee rankings, traffic, or bookings.',
  'We do not include unlimited AI voice calls.',
  'WhatsApp API, SMS, email tools, hosting, and backend costs may be separate.',
  'The automation package is not a hospital management system.',
  'Medical records, billing, prescriptions, and sensitive patient health-data workflows are not included unless separately scoped.',
  'Final scope is confirmed after plan request or discovery.',
]

const faqs = [
  {
    question: 'Why does the clinic website start at ₹25,000?',
    answer:
      'Because the launch package includes more than a basic homepage. It includes up to 10 pages, enquiry form email notification, WhatsApp and call actions, Google Maps, basic on-page SEO, mobile-first design, 10-day delivery, and 15 days post-launch support.',
  },
  {
    question: 'Why is the Appointment Growth package ₹40,000?',
    answer:
      'It includes the website plus follow-up emails, appointment reminders, Google review request flow, a stronger service-page structure, and basic lead tracking. It is designed for clinics that want more than an online brochure.',
  },
  {
    question: 'What does ₹75,000+ mean?',
    answer:
      'The Clinic Automation System depends on dashboard requirements, staff access, appointment tracking, reminder workflows, analytics, and optional voice assistant support. Final pricing is confirmed after scope is clear.',
  },
  {
    question: 'Are SMS, WhatsApp API, hosting, or voice calling costs included?',
    answer:
      'No. Third-party tools and usage-based services may be billed separately depending on the provider and clinic requirements.',
  },
  {
    question: 'Do you guarantee more appointments?',
    answer:
      'No. MedSite does not guarantee bookings, rankings, or traffic. The goal is to build a stronger website and enquiry system foundation.',
  },
  {
    question: 'Can I start with ₹25,000 and upgrade later?',
    answer:
      'Yes. A clinic can start with the Launch Website and later add follow-ups, review flows, dashboards, or automation when needed.',
  },
  {
    question: 'How long does delivery take?',
    answer:
      'The Clinic Launch Website targets 10-day delivery when content and approvals are provided on time. Larger packages may take longer depending on pages, automation, and integrations.',
  },
  {
    question: 'Do you write the content?',
    answer:
      'Basic content structuring is included. Full copywriting, detailed service-page writing, or SEO content expansion may be quoted separately based on scope.',
  },
  {
    question: 'What if I am not sure which package fits my clinic?',
    answer:
      'You can request a package recommendation. Share whether you need a new website, redesign, appointment follow-up flow, or automation system, and MedSite will suggest the most relevant starting point.',
  },
  {
    question: 'Can I request an audit if I already have a website?',
    answer:
      'Yes. If you already have a clinic website, choose the existing website audit option in the Plan & Quote form.',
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

function PricingCta({
  variant = 'primary',
  children,
  href = site.planFormPath,
}: {
  variant?: 'primary' | 'secondary'
  children: string
  href?: string
}) {
  const className =
    variant === 'primary'
      ? 'bg-primary text-forest hover:scale-[1.03] focus-visible:outline-forest'
      : 'border border-forest/30 bg-white text-forest hover:scale-[1.03] focus-visible:outline-forest'

  return (
    <Link
      to={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-6 ${className}`}
    >
      {children}
      {variant === 'primary' ? (
        <ArrowUpRight className="size-4" strokeWidth={2.5} />
      ) : (
        <ArrowRight className="size-4" strokeWidth={2.5} />
      )}
    </Link>
  )
}

export function PricingPage() {
  useEffect(() => {
    document.title = 'Clinic Website Pricing & Packages | MedSite'
    setMetaDescription(
      'See MedSite clinic website pricing: ₹25,000 launch website, ₹40,000 appointment growth website, and ₹75,000+ clinic automation system with forms, follow-ups, reviews, dashboards, and more.',
    )
  }, [])

  return (
    <div className="overflow-hidden bg-[#f6f9f2] text-forest">
      <Section className="relative border-t border-border pb-12 pt-14 sm:pb-16 sm:pt-18 lg:pb-20 lg:pt-24">
        <div className="pointer-events-none absolute inset-0 opacity-[0.34] [background-image:radial-gradient(circle_at_14%_18%,rgb(255_255_255_/_0.72),transparent_24%),linear-gradient(120deg,transparent_0%,rgb(6_40_31_/_0.035)_30%,transparent_54%),linear-gradient(72deg,transparent_0%,rgb(255_255_255_/_0.48)_42%,transparent_68%)] [background-size:760px_520px,620px_500px,560px_420px]" />
        <Container className="relative max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,0.42fr)] lg:items-end">
            <div className="max-w-4xl">
              <p className="text-sm font-semibold uppercase text-accent">
                Clinic website pricing
              </p>
              <h1 className="mt-4 text-[clamp(2.35rem,8vw,5rem)] font-bold leading-[0.98] text-forest">
                Clinic website pricing built around enquiry flow, not just
                pages.
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                MedSite packages are designed around what happens after a
                patient lands on your website - enquiry actions, follow-ups,
                reviews, Google visibility foundation, and automation when the
                clinic is ready.
              </p>
              <p className="mt-4 max-w-2xl text-sm font-semibold leading-6 text-forest sm:text-base sm:leading-7">
                Start simple. Add follow-ups, review flows, dashboards, and
                automation only when they make sense.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <PricingCta>Get Package Recommendation</PricingCta>
                <a
                  href="#packages"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-forest/30 bg-white px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-6"
                >
                  Compare Packages
                  <ArrowDown className="size-4" strokeWidth={2.5} />
                </a>
              </div>
            </div>

            <aside className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
                  <Search className="size-5" strokeWidth={2.4} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase text-accent">
                    Built for fit
                  </p>
                  <h2 className="mt-2 text-xl font-semibold leading-tight">
                    Transparent packages before you spend on redesign or
                    automation.
                  </h2>
                </div>
              </div>
              <div className="mt-5 grid gap-3 text-sm leading-6 text-muted">
                <p>
                  Each website package for clinics shows what is included, what
                  is not included, and which clinic it is best suited for.
                </p>
                <p>
                  Use the package details below to understand what fits your
                  clinic. If you are unsure, request a package recommendation
                  and MedSite will suggest the right starting point based on
                  your clinic type, budget, timeline, and automation needs.
                </p>
                <div className="flex flex-col gap-3 pt-1">
                  <PricingCta href={site.planFormPath}>
                    Get Package Recommendation
                  </PricingCta>
                  <Link
                    to={site.auditOptionPath}
                    className="inline-flex text-sm font-semibold text-muted underline-offset-4 hover:text-forest hover:underline"
                  >
                    Need an Existing Website Audit?
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section id="packages" className="pt-6 sm:pt-8 lg:pt-10">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Package selector
            </p>
            <h2 className="mt-3 text-[clamp(2rem,7vw,3.5rem)] font-bold leading-[1]">
              Compare MedSite clinic website packages.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Pick a card to view the full included list, not-included items,
              best-fit guidance, and scope notes. Appointment Growth Website is
              selected by default because it is the most relevant for clinics
              that want enquiry flow, follow-up emails, appointment reminders,
              and Google review collection.
            </p>
          </div>
          <ExpandablePricingPackages
            secondaryCta={{ label: 'Contact MedSite', href: '/contact' }}
          />
        </Container>
      </Section>

      <Section className="py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Package comparison
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              What each clinic website package includes.
            </h2>
          </div>
          <div className="overflow-hidden rounded-[24px] border border-[#dbe5d4] bg-white shadow-[0_22px_70px_rgb(6_40_31_/_8%)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                <thead className="bg-[#eef8e8] text-forest">
                  <tr>
                    <th className="w-[23%] px-4 py-4 font-semibold sm:px-5">
                      Feature
                    </th>
                    {pricingPackages.map((pricingPackage) => (
                      <th
                        key={pricingPackage.id}
                        className="px-4 py-4 font-semibold sm:px-5"
                      >
                        {pricingPackage.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row[0]} className="border-t border-[#e4eadf]">
                      {row.map((cell, index) => (
                        <td
                          key={`${row[0]}-${index === 0 ? 'feature' : pricingPackages[index - 1]?.id}-${cell}`}
                          className={`px-4 py-4 align-top sm:px-5 ${
                            index === 0
                              ? 'font-semibold text-forest'
                              : 'text-muted'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Cost factors
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              What affects clinic website cost?
            </h2>
            <p className="mt-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Clinic website cost depends on more than page count. The real
              scope depends on how much the website needs to handle after a
              patient lands on it.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {costFactors.map(({ title, text, icon: Icon }) => (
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
                Optional costs
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                Common add-ons and separately billed costs
              </h2>
              <p className="mt-4 text-base leading-7 text-muted">
                These are quoted based on scope for now. No fake discounts, no
                hidden urgency, and no made-up add-on prices.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {addOns.map((addOn) => (
                <div
                  key={addOn}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#dbe5d4] bg-white p-4 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
                >
                  <span className="text-sm font-semibold leading-5">
                    {addOn}
                  </span>
                  <span className="shrink-0 rounded-full bg-[#eef8e8] px-3 py-1 text-xs font-semibold text-accent">
                    Quoted based on scope
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">
              Recommendation
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Which package fits your clinic?
            </h2>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {recommendations.map((recommendation) => (
              <article
                key={recommendation.name}
                className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)] sm:p-6"
              >
                <h3 className="text-xl font-semibold leading-tight">
                  Choose {recommendation.name} if:
                </h3>
                <div className="mt-5 grid gap-3">
                  {recommendation.points.map((point, index) => (
                    <div
                      key={`${recommendation.name}-${index}-${point}`}
                      className="flex items-start gap-3 text-sm leading-6 text-muted"
                    >
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
                        <Check className="size-3.5" strokeWidth={2.8} />
                      </span>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-[24px] border border-[#dbe5d4] bg-[#eef8e8] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
            <p className="text-lg font-semibold leading-7">
              Still unsure? Get a package recommendation before choosing.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:mt-0 sm:items-end">
              <PricingCta>Get Package Recommendation</PricingCta>
              <Link
                to={site.auditOptionPath}
                className="text-sm font-semibold text-muted underline-offset-4 hover:text-forest hover:underline"
              >
                Already have a website? Request an existing website audit.
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-10 sm:py-14 lg:py-16">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-7 lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.46fr)_minmax(0,0.74fr)]">
              <div>
                <p className="text-sm font-semibold uppercase text-accent">
                  Scope boundaries
                </p>
                <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                  What these packages do not promise
                </h2>
                <div className="mt-5 grid gap-3 rounded-[22px] border border-[#dbe5d4] bg-[#f4faf0] p-4">
                  {pricingScopeNotes.map((note) => (
                    <p key={note} className="text-sm leading-6 text-muted">
                      {note}
                    </p>
                  ))}
                </div>
              </div>
              <div className="grid gap-3">
                {boundaries.map((boundary) => (
                  <div
                    key={boundary}
                    className="flex items-start gap-3 rounded-2xl border border-[#e4eadf] bg-[#fbfcf8] p-4 text-sm leading-6 text-muted"
                  >
                    <ShieldCheck
                      className="mt-0.5 size-5 shrink-0 text-accent"
                      strokeWidth={2.4}
                    />
                    <span>{boundary}</span>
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
              Pricing FAQ
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Questions clinics ask before choosing a package.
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

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)] sm:p-6">
            <p className="text-sm font-semibold uppercase text-accent">
              Related planning pages
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ['what should a clinic website include?', '/what-should-a-clinic-website-include'],
                ['doctor website design', '/doctor-website-design'],
                ['treatment pages for clinic SEO', '/treatment-pages-for-clinic-seo'],
                ['clinic website design', '/clinic-website-design'],
                ['clinic website redesign', '/clinic-website-redesign'],
                ['appointment-focused clinic websites', '/appointment-focused-clinic-websites'],
                ['clinic website SEO foundation', '/clinic-website-seo'],
                ['clinic website cost in India', '/clinic-website-cost-india'],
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

      <Section className="pb-10 pt-6 sm:pb-12 lg:pb-14">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="relative overflow-hidden rounded-[26px] border border-[#dbe5d4] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-5 text-white shadow-[0_22px_70px_rgb(6_40_31_/_12%)] sm:p-6 lg:p-7">
            <div className="relative grid gap-5 lg:grid-cols-[minmax(0,0.7fr)_minmax(320px,0.42fr)] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-3 py-1 text-xs font-semibold uppercase text-primary">
                  <Sparkles className="size-3.5" strokeWidth={2.4} />
                  Package recommendation
                </div>
                <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  Not sure which clinic website package fits?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/74 sm:text-base sm:leading-7">
                  Share your clinic requirement and get a clear package
                  recommendation before spending on design, follow-ups,
                  automation, or SEO.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <Link
                  to={site.planFormPath}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6"
                >
                  Get Package Recommendation
                  <ArrowUpRight className="size-4" strokeWidth={2.5} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/24 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03] hover:bg-white/12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6"
                >
                  Contact MedSite
                  <Phone className="size-4" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
            <Link
              to={site.auditOptionPath}
              className="relative mt-5 inline-flex text-sm font-semibold text-white/68 underline-offset-4 hover:text-white hover:underline"
            >
              Already have a website? Request an existing website audit.
            </Link>
          </div>
        </Container>
      </Section>
    </div>
  )
}
