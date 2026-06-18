import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, FolderOpen } from 'lucide-react'

import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'
import { site } from '../lib/site'

function setMetaDescription(content: string) {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')

  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.append(meta)
  }

  meta.content = content
}

export function WorkPage() {
  useEffect(() => {
    document.title = 'MedSite Work | Clinic Website Studio'
    setMetaDescription(
      'MedSite work and project examples page for clinic website design, appointment-focused websites, and clinic website planning. Selected examples will be added when ready.',
    )
  }, [])

  return (
    <div className="overflow-hidden bg-[#f6f9f2] text-[#06281f]">
      <Section className="border-t border-border py-12 sm:py-16 lg:py-20">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.76fr)_minmax(320px,0.44fr)] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase text-accent">
                MedSite work
              </p>
              <h1 className="mt-4 max-w-4xl text-[clamp(2.35rem,8vw,5rem)] font-bold leading-[0.98]">
                Selected clinic website work will be added here.
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                This page is reserved for honest project examples. MedSite
                will add selected work only when it can be shown clearly without
                fake clinic results, fake rankings, fake appointment claims, or
                invented case studies.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={site.planQuotePath}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-[#06281f] shadow-[0_14px_34px_rgb(168_231_127_/_24%)] transition-transform hover:scale-[1.03] sm:px-6"
                >
                  Get Clinic Website Plan & Quote
                  <ArrowUpRight className="size-4" strokeWidth={2.5} />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#cbd9c2] bg-white px-5 py-3 text-sm font-semibold text-[#06281f] shadow-sm transition-transform hover:scale-[1.03] hover:bg-[#f4faf0] sm:px-6"
                >
                  View clinic website pricing
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </Link>
              </div>
            </div>

            <aside className="rounded-[28px] border border-[#dbe5d4] bg-white p-5 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-6">
              <span className="grid size-12 place-items-center rounded-full bg-[#e5f5da] text-[#06281f]">
                <FolderOpen className="size-5" strokeWidth={2.4} />
              </span>
              <h2 className="mt-5 text-2xl font-semibold leading-tight">
                Useful pages meanwhile
              </h2>
              <div className="mt-5 grid gap-3">
                {[
                  ['clinic website design', '/clinic-website-design'],
                  ['Meet the founder', '/founder'],
                ].map(([label, href]) => (
                  <Link
                    key={href}
                    to={href}
                    className="inline-flex items-center justify-between gap-3 rounded-2xl border border-[#dbe5d4] bg-[#fbfcf8] p-4 text-sm font-semibold text-[#06281f] hover:bg-[#f4faf0]"
                  >
                    {label}
                    <ArrowRight className="size-4" strokeWidth={2.5} />
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </div>
  )
}
