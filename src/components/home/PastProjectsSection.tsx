import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MousePointerClick,
  Palette,
  ShoppingBag,
} from 'lucide-react'

import { site } from '../../lib/site'

type Project = {
  category: string
  title: string
  proof: string
  tags: string[]
  accent: 'storefront' | 'fashion' | 'service'
  desktopImage?: string
}

const projects: Project[] = [
  {
    category: 'Shopify / Product-led website',
    title: 'Ecommerce storefront build',
    proof: 'Product structure, mobile-first shopping flow, and clear purchase actions.',
    tags: ['Product clarity', 'Mobile-first', 'Checkout flow'],
    accent: 'storefront',
    desktopImage: '/work/project-1-desktop.png',
  },
  {
    category: 'Visual ecommerce experience',
    title: 'Clothing E-commerce Website',
    proof: 'Premium layouts, collection structure, brand storytelling, and conversion-focused product sections.',
    tags: ['Brand layout', 'Collections', 'Visual direction'],
    accent: 'fashion',
    desktopImage: '/work/project-2-desktop.png',
  },
  {
    category: 'Built for conversion',
    title: 'Instagram Fashion Store',
    proof: 'Clear offer positioning, trust sections, CTAs, and enquiry-focused page flow.',
    tags: ['Lead flow', 'Trust blocks', 'CTA clarity'],
    accent: 'service',
    desktopImage: '/work/project-3-desktop.png',
  },
]

const accentStyles = {
  storefront: {
    icon: ShoppingBag,
    wash: 'from-[#eff9e8] via-white to-[#f7f2e8]',
    button: 'bg-forest',
  },
  fashion: {
    icon: Palette,
    wash: 'from-[#f8f3ea] via-white to-[#eef7e7]',
    button: 'bg-[#8ecb5e]',
  },
  service: {
    icon: MousePointerClick,
    wash: 'from-[#eef8ea] via-white to-[#edf2eb]',
    button: 'bg-forest',
  },
}

function fadeUpProps(reduceMotion = false, delay = 0) {
  return {
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' as const },
  }
}

function ProjectPreview({ project }: { project: Project }) {
  const style = accentStyles[project.accent]

  return (
    <div className="relative overflow-hidden rounded-[22px] border border-[#dce7d5] bg-[#f8faf5] p-2 shadow-[0_22px_70px_rgb(6_40_31_/_10%)]">
      <div className="flex items-center gap-1.5 rounded-t-[16px] border border-b-0 border-[#e0e8d9] bg-[#f4f4ef] px-3 py-2">
        <span className="size-2.5 rounded-full bg-[#ff7a45]" />
        <span className="size-2.5 rounded-full bg-[#f6b84f]" />
        <span className="size-2.5 rounded-full bg-[#57be85]" />
        <span className="ml-auto h-2 w-20 rounded-full bg-white shadow-inner" />
      </div>

      {project.desktopImage ? (
        <div className="max-h-[220px] overflow-hidden rounded-b-[16px] border border-[#e0e8d9] bg-white sm:max-h-[260px] lg:max-h-none">
          <img
            src={project.desktopImage}
            alt={`${project.title} desktop preview`}
            width={1536}
            height={863}
            className="aspect-[1536/863] max-h-[220px] w-full object-contain sm:max-h-[260px] lg:max-h-none"
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : (
        <div
          className={`relative aspect-[1536/863] overflow-hidden rounded-b-[16px] border border-[#e0e8d9] bg-gradient-to-br ${style.wash} p-4`}
        >
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full bg-white text-forest shadow-sm">
              <style.icon className="size-4" strokeWidth={2.4} />
            </span>
            <span className="h-2.5 w-24 rounded-full bg-forest/80" />
            <span className="ml-auto hidden h-7 w-20 rounded-full border border-[#cbd9c2] bg-white sm:block" />
          </div>

          <div className="mt-5 grid grid-cols-[1fr_0.82fr] gap-4">
            <div>
              <span className="block h-3 w-28 rounded-full bg-forest/85" />
              <span className="mt-2 block h-3 w-20 rounded-full bg-forest/55" />
              <span className="mt-4 block h-2 w-full max-w-44 rounded-full bg-muted/20" />
              <span className="mt-2 block h-2 w-4/5 rounded-full bg-muted/20" />
              <span
                className={`mt-5 block h-8 w-28 rounded-full ${style.button}`}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="rounded-2xl bg-white/85 shadow-sm" />
              <span className="rounded-2xl bg-[#dfe8d8] shadow-sm" />
              <span className="rounded-2xl bg-[#f1e5d7] shadow-sm" />
              <span className="rounded-2xl bg-white/85 shadow-sm" />
            </div>
          </div>

          <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2">
            <span className="h-10 rounded-2xl bg-white/80 shadow-sm" />
            <span className="h-10 rounded-2xl bg-white/80 shadow-sm" />
            <span className="h-10 rounded-2xl bg-white/80 shadow-sm" />
          </div>
        </div>
      )}
    </div>
  )
}

export function PastProjectsSection() {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <section className="relative overflow-hidden border-t border-border bg-background py-14 sm:py-16 lg:py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-white" />
      <div className="pointer-events-none absolute left-0 top-0 hidden h-full w-[28%] bg-[linear-gradient(145deg,rgb(168_231_127_/_10%),transparent_64%)] lg:block" />
      <div className="pointer-events-none absolute right-0 top-10 hidden h-80 w-80 rounded-full bg-[#e5f5da]/55 blur-3xl lg:block" />

      <div className="relative mx-auto w-full max-w-[1536px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(360px,0.45fr)] lg:items-end">
          <div>
            <motion.p
              {...fadeUpProps(shouldReduceMotion)}
              className="text-sm font-semibold uppercase text-accent"
            >
              Past web work
            </motion.p>
            <motion.h2
              {...fadeUpProps(shouldReduceMotion, 0.08)}
              className="mt-4 max-w-4xl text-[clamp(2rem,9vw,2.45rem)] font-bold leading-[1] text-forest sm:text-[clamp(2.15rem,3.7vw,3.75rem)]"
            >
              Past website builds before MedSite's clinic focus
            </motion.h2>
            <motion.p
              {...fadeUpProps(shouldReduceMotion, 0.16)}
              className="mt-4 max-w-3xl text-base leading-7 text-muted sm:mt-5 sm:text-lg sm:leading-8"
            >
              These are not clinic case studies yet. They show the design,
              structure, mobile experience, and conversion thinking behind
              MedSite's work. Clinic-specific case studies will be added as
              projects are completed.
            </motion.p>
          </div>

          <motion.div
            {...fadeUpProps(shouldReduceMotion, 0.2)}
            className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_20px_64px_rgb(6_40_31_/_8%)] sm:rounded-[24px] sm:p-5"
          >
            <p className="text-sm leading-6 text-muted">
              A clear look at web execution before the clinic-focused offer:
              layout systems, mobile previews, product clarity, and action-led
              pages.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                to="/work"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                Past Work
                <ArrowRight className="size-4" strokeWidth={2.5} />
              </Link>
              <Link
                to={site.planQuotePath}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/35 bg-white px-5 py-3 text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                Get Plan & Quote
                <ArrowUpRight className="size-4" strokeWidth={2.5} />
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="mt-7 grid gap-5 sm:mt-9 lg:grid-cols-3 xl:gap-6">
          {projects.map((project, index) => (
            <motion.article
              {...fadeUpProps(shouldReduceMotion, 0.22 + index * 0.08)}
              key={project.title}
              className="group rounded-[24px] border border-[#dbe5d4] bg-white p-2.5 shadow-[0_22px_76px_rgb(6_40_31_/_8%)] sm:rounded-[28px] sm:p-3"
            >
              <ProjectPreview project={project} />

              <div className="p-4 sm:p-5">
                <p className="inline-flex rounded-full border border-[#dce8d4] bg-[#f4faf0] px-3 py-1 text-xs font-semibold uppercase text-accent">
                  {project.category}
                </p>
                <h3 className="mt-4 text-xl font-semibold leading-tight text-forest sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {project.proof}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-[#fbfcf8] px-3 py-1.5 text-xs font-semibold text-forest"
                    >
                      <Check className="size-3.5 text-accent" strokeWidth={2.7} />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
