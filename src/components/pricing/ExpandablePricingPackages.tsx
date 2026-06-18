import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  IndianRupee,
  ListChecks,
  MailCheck,
  MinusCircle,
  ShieldCheck,
} from 'lucide-react'

import {
  defaultPricingPackageId,
  pricingPackages,
  pricingScopeNotes,
} from '../../lib/pricing'
import { site } from '../../lib/site'
import { cn } from '../../lib/cn'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

type ExpandablePricingPackagesProps = {
  secondaryCta?: {
    label: string
    href: string
  }
}

function fadeUpProps(reduceMotion = false, delay = 0) {
  return {
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' as const },
  }
}

function itemHasWhatsApp(item: string) {
  return item.toLowerCase().includes('whatsapp')
}

export function ExpandablePricingPackages({
  secondaryCta = { label: 'View Full Pricing', href: '/pricing' },
}: ExpandablePricingPackagesProps) {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const [activePackageId, setActivePackageId] = useState(defaultPricingPackageId)
  const activePackage =
    pricingPackages.find((pricingPackage) => pricingPackage.id === activePackageId) ??
    pricingPackages[1]

  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-3 xl:gap-5">
        {pricingPackages.map((pricingPackage, index) => {
          const isActive = pricingPackage.id === activePackage.id
          const isRecommended = pricingPackage.badge === 'Most relevant'

          return (
            <motion.button
              {...fadeUpProps(shouldReduceMotion, 0.08 + index * 0.06)}
              key={pricingPackage.id}
              type="button"
              aria-expanded={isActive}
              aria-pressed={isActive}
              aria-controls="active-pricing-package"
              data-pricing-package={pricingPackage.id}
              onClick={() => setActivePackageId(pricingPackage.id)}
              className={cn(
                'group relative flex h-full min-h-0 flex-col rounded-[24px] border p-4 text-left shadow-[0_22px_70px_rgb(6_40_31_/_7%)] transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:min-h-[300px] sm:rounded-[28px] sm:p-6',
                isActive
                  ? 'border-[#9be873] bg-[#eef9e8] shadow-[0_26px_82px_rgb(6_40_31_/_12%)]'
                  : 'border-[#dbe5d4] bg-white hover:-translate-y-1 hover:border-[#bfeaa3]',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={cn(
                    'grid size-12 place-items-center rounded-full text-forest',
                    isActive ? 'bg-primary' : 'bg-[#e9f7df]',
                  )}
                >
                  {index === 0 ? (
                    <ListChecks className="size-5" strokeWidth={2.4} />
                  ) : index === 1 ? (
                    <MailCheck className="size-5" strokeWidth={2.4} />
                  ) : (
                    <ShieldCheck className="size-5" strokeWidth={2.4} />
                  )}
                </span>
                {pricingPackage.badge ? (
                  <span className="rounded-full bg-forest px-3 py-1 text-xs font-semibold uppercase text-white">
                    {pricingPackage.badge}
                  </span>
                ) : isRecommended ? null : null}
              </div>

              <p className="mt-5 text-xs font-semibold uppercase text-accent">
                Clinic package
              </p>
              <h3 className="mt-2 text-xl font-semibold leading-tight text-forest sm:text-2xl">
                {pricingPackage.name}
              </h3>
              <p className="mt-3 text-[1.75rem] font-bold leading-none tracking-tight text-forest sm:text-[2rem]">
                {pricingPackage.price}
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                {pricingPackage.shortHook}
              </p>

              <div className="mt-5 grid gap-2">
                {pricingPackage.highlights.map((highlight) => (
                  <span
                    key={`${pricingPackage.id}-highlight-${highlight.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#dbe5d4] bg-white/74 px-3 py-2 text-xs font-semibold text-forest"
                  >
                    <Check className="size-3.5 text-accent" strokeWidth={2.8} />
                    {highlight.label}
                  </span>
                ))}
              </div>

              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-forest">
                {isActive ? 'Selected package' : 'View details'}
                <ArrowRight
                  className={cn(
                    'size-4 transition-transform',
                    !isActive && 'group-hover:translate-x-0.5',
                  )}
                  strokeWidth={2.5}
                />
              </span>
            </motion.button>
          )
        })}
      </div>

      <motion.div
        id="active-pricing-package"
        key={activePackage.id}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.32, ease: 'easeOut' }}
        data-active-pricing-package={activePackage.id}
        className="mt-5 overflow-hidden rounded-[24px] border border-[#dbe5d4] bg-white p-3 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:mt-6 sm:p-4 lg:p-5"
      >
        <div className="grid gap-5 lg:grid-cols-[minmax(280px,0.46fr)_minmax(0,0.88fr)] lg:items-stretch">
          <div className="relative overflow-hidden rounded-[22px] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-5 text-white sm:p-6">
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2">
                {activePackage.badge ? (
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase text-forest">
                    {activePackage.badge}
                  </span>
                ) : null}
                <span className="rounded-full border border-white/14 bg-white/8 px-3 py-1 text-xs font-semibold uppercase text-white/78">
                  Expanded package
                </span>
              </div>

              <p className="mt-5 text-sm font-semibold uppercase text-primary">
                Package price
              </p>
              <p className="mt-2 text-[clamp(3rem,16vw,4rem)] font-bold leading-none tracking-tight sm:text-[clamp(3.2rem,6vw,5.4rem)]">
                {activePackage.price}
              </p>

              <h3 className="mt-4 text-2xl font-semibold leading-tight sm:text-3xl">
                {activePackage.name}
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-6 text-white/78 sm:text-base sm:leading-7">
                {activePackage.shortHook}
              </p>
              <p className="mt-5 max-w-lg text-sm leading-6 text-white/68">
                {activePackage.positioningLine}
              </p>

              <div className="mt-5 rounded-2xl border border-white/12 bg-white/[0.07] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase text-primary">
                  <IndianRupee className="size-4" strokeWidth={2.5} />
                  Best for
                </div>
                <p className="mt-2 text-sm leading-6 text-white/76">
                  {activePackage.bestFor}
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <Link
                  to={site.planFormPath}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6 sm:py-3.5"
                >
                  Get Package Recommendation
                  <ArrowUpRight className="size-4" strokeWidth={2.5} />
                </Link>
                <Link
                  to={secondaryCta.href}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/24 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03] hover:bg-white/12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6 sm:py-3.5"
                >
                  {secondaryCta.label}
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[22px] border border-[#dbe5d4] bg-[#fbfcf8] p-4 sm:rounded-[26px] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase text-accent">
                    Included
                  </p>
                  <h4 className="mt-1 text-xl font-semibold leading-tight text-forest sm:text-2xl">
                    Detailed package contents
                  </h4>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold text-forest shadow-sm">
                  <Clock3 className="size-4 text-accent" strokeWidth={2.4} />
                  Scope based
                </span>
              </div>

              <div className="mt-5 grid max-h-[520px] gap-2 overflow-y-auto pr-1 sm:max-h-none sm:grid-cols-2 sm:overflow-visible sm:pr-0">
                {activePackage.includes.map((item) => (
                  <div
                    key={`${activePackage.id}-include-${item.id}`}
                    className="flex items-start gap-2.5 rounded-2xl border border-[#dbe5d4] bg-white p-3 text-sm leading-5 text-forest"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#e5f5da] text-forest">
                      {itemHasWhatsApp(item.label) ? (
                        <WhatsAppIcon className="size-3.5" />
                      ) : (
                        <Check className="size-3.5" strokeWidth={2.8} />
                      )}
                    </span>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 sm:rounded-[24px] sm:p-5">
                <p className="text-xs font-semibold uppercase text-muted">
                  Scope boundaries
                </p>
                <div className="mt-4 grid max-h-[260px] gap-2 overflow-y-auto pr-1 sm:max-h-none sm:overflow-visible sm:pr-0">
                  {activePackage.notIncluded.map((item) => (
                    <div
                      key={`${activePackage.id}-not-included-${item.id}`}
                      className="flex items-start gap-2.5 text-sm leading-5 text-muted"
                    >
                      <MinusCircle
                        className="mt-0.5 size-4 shrink-0 text-muted/70"
                        strokeWidth={2.3}
                      />
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[22px] border border-[#dbe5d4] bg-[#f4faf0] p-4 sm:rounded-[24px] sm:p-5">
                <p className="text-xs font-semibold uppercase text-accent">
                  Important scope note
                </p>
                <div className="mt-4 grid gap-3">
                  {pricingScopeNotes.map((note) => (
                    <p key={note} className="text-sm leading-6 text-muted">
                      {note}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
