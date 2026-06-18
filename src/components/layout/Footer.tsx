import { ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'

import { businessLinks } from '../../lib/businessLinks'
import { site } from '../../lib/site'
import { Container } from '../ui/Container'
import { MedSiteLogoMark } from '../ui/MedSiteLogoMark'

const mainPages = [
  { label: 'Home', href: '/' },
  { label: 'Clinic Website Design', href: '/clinic-website-design' },
  { label: 'Doctor Website Design', href: '/doctor-website-design' },
  { label: 'Clinic Website Redesign', href: '/clinic-website-redesign' },
  { label: 'Appointment-Focused Websites', href: '/appointment-focused-clinic-websites' },
  { label: 'Clinic Website SEO', href: '/clinic-website-seo' },
  { label: 'Treatment Pages for Clinic SEO', href: '/treatment-pages-for-clinic-seo' },
  { label: 'Website vs Platforms', href: '/clinic-website-vs-platforms' },
  {
    label: 'What Should a Clinic Website Include?',
    href: '/what-should-a-clinic-website-include',
  },
  { label: 'Clinic Website Cost India', href: '/clinic-website-cost-india' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Founder', href: '/founder' },
  { label: 'Work', href: '/work' },
  { label: 'Contact', href: '/contact' },
]

const conversionLinks = [
  { label: 'Get Clinic Website Plan & Quote', href: site.planQuotePath },
  { label: 'Need an Existing Website Audit?', href: site.auditOptionPath },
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

export function Footer() {
  return (
    <footer className="border-t border-[#dbe5d4] bg-[#f6f9f2]">
      <Container className="max-w-[1536px] py-10 sm:px-8 sm:py-12 lg:px-10 xl:px-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(260px,0.8fr)_minmax(0,1fr)_minmax(240px,0.55fr)]">
          <div>
            <Link
              to="/"
              className="inline-flex items-center text-[#06281f]"
              aria-label="MedSite home"
            >
              <MedSiteLogoMark className="h-14 w-44" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[#5f615f]">
              Founder-led clinic website studio built around service clarity,
              patient trust, and appointment-focused actions.
            </p>
            <p className="mt-3 text-sm font-semibold text-[#06281f]">
              No fake ranking or appointment guarantees.
            </p>
          </div>

          <nav aria-label="Footer main pages">
            <p className="text-sm font-semibold uppercase text-[#6fc84d]">
              Main pages
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {mainPages.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="rounded-xl px-0 py-1.5 text-sm font-medium leading-5 text-[#06281f] underline-offset-4 hover:text-[#2f7d23] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06281f]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div>
            <nav aria-label="Footer conversion links">
              <p className="text-sm font-semibold uppercase text-[#6fc84d]">
                Start here
              </p>
              <div className="mt-4 grid gap-3">
                {conversionLinks.map((item, index) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={[
                      'inline-flex min-h-11 items-center justify-center rounded-full px-4 py-3 text-center text-sm font-semibold transition hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                      index === 0
                        ? 'bg-primary text-[#06281f] shadow-[0_14px_34px_rgb(168_231_127_/_22%)] focus-visible:outline-[#06281f]'
                        : 'border border-[#cbd9c2] bg-white text-[#06281f] hover:bg-[#f4faf0] focus-visible:outline-[#06281f]',
                    ].join(' ')}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        </div>

        <div className="mt-9 border-t border-[#dbe5d4] pt-7">
          <p className="text-sm font-semibold uppercase text-[#6fc84d]">
            Official links
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {platformLinks.map(({ label, href, ariaLabel, logoSrc, logoAlt }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ariaLabel}
                className="group inline-flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-[#dbe5d4] bg-white px-4 py-3 text-sm font-semibold text-[#06281f] shadow-[0_10px_30px_rgb(6_40_31_/_5%)] transition hover:-translate-y-0.5 hover:border-[#bfeaa3] hover:bg-[#f4faf0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06281f]"
              >
                <span className="inline-flex min-w-0 items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-[#06281f]">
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
                <ExternalLink className="size-4 shrink-0 text-[#06281f]" strokeWidth={2.4} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#dbe5d4] pt-6 text-sm text-[#5f615f] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright {new Date().getFullYear()} {site.siteName}. All rights
            reserved.
          </p>
          <p>Built for clinic websites, appointment flow, and practical scope.</p>
        </div>
      </Container>
    </footer>
  )
}
