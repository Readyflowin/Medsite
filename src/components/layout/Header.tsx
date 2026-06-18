import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Menu, X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

import { cn } from '../../lib/cn'
import { site } from '../../lib/site'
import { MedSiteLogoMark } from '../ui/MedSiteLogoMark'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Clinic Websites', href: '/clinic-website-design' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Past Work', href: '/work' },
  { label: 'Contact', href: '/contact' },
]

function ReadyflowLogo() {
  return (
    <Link to="/" className="inline-flex items-center" aria-label="MedSite home">
      <MedSiteLogoMark className="h-11 w-36 sm:h-14 sm:w-44" />
    </Link>
  )
}

export function Header() {
  const location = useLocation()
  const shouldReduceMotion = useReducedMotion()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  return (
    <motion.header
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative z-20 bg-background xl:bg-[linear-gradient(90deg,#fbfbf7_0%,#fbfbf7_65.45%,#00271f_65.45%,#00271f_100%)]"
    >
      <div className="mx-auto flex min-h-16 w-full max-w-[1536px] items-center justify-between gap-3 px-4 py-3 sm:min-h-20 sm:px-8 lg:px-10 xl:min-h-[96px] xl:px-12">
        <ReadyflowLogo />

        <nav
          className="hidden items-center gap-x-5 gap-y-3 text-sm font-medium text-foreground/78 xl:flex xl:gap-x-8"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <Link
              key={`${item.label}-${item.href}`}
              to={item.href}
              className={cn(
                'group inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-forest',
                item.label === 'Home' &&
                  location.pathname === '/' &&
                  'font-semibold text-forest',
              )}
            >
              {item.label === 'Home' && location.pathname === '/' ? (
                <ChevronRight className="size-5 text-primary" strokeWidth={3} />
              ) : null}
              <span className="nav-link-underline">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3 xl:min-w-[380px] xl:justify-end">
          <Link
            to={site.planQuotePath}
            aria-label="Get clinic website quote"
            title="Get clinic website quote"
            className="inline-flex h-10 items-center justify-center rounded-full border border-primary bg-primary px-3 text-xs font-semibold text-forest shadow-[0_14px_34px_rgb(168_231_127_/_20%)] transition-transform duration-200 hover:scale-105 sm:px-5 sm:text-sm xl:h-12 xl:px-8 xl:text-base"
          >
            Get Quote
          </Link>
          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="mobile-navigation-drawer"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="grid size-10 place-items-center rounded-full border border-forest/20 bg-white text-forest shadow-sm xl:hidden"
          >
            {isMenuOpen ? (
              <X className="size-5" strokeWidth={2.4} />
            ) : (
              <Menu className="size-5" strokeWidth={2.4} />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <div className="fixed inset-0 z-40 xl:hidden">
          <button
            type="button"
            aria-label="Close navigation menu backdrop"
            className="absolute inset-0 bg-black/35"
            onClick={() => setIsMenuOpen(false)}
          />
          <motion.aside
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: shouldReduceMotion ? 0 : 28 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="absolute right-0 top-0 flex h-full w-[min(320px,86vw)] flex-col border-l border-border bg-background p-5 shadow-[0_30px_90px_rgb(0_0_0_/_22%)]"
          >
            <div className="flex items-center justify-between gap-4">
              <ReadyflowLogo />
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setIsMenuOpen(false)}
                className="grid size-10 place-items-center rounded-full border border-border bg-white text-forest"
              >
                <X className="size-5" strokeWidth={2.4} />
              </button>
            </div>

            <nav
              className="mt-8 grid gap-2 text-base font-semibold text-forest"
              aria-label="Mobile navigation"
            >
              {navItems.map((item) => (
                <Link
                  key={`mobile-${item.label}-${item.href}`}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    'flex items-center justify-between rounded-2xl border border-border bg-white px-4 py-3.5',
                    item.href === location.pathname && 'border-[#bfeaa3] bg-[#f4faf0]',
                  )}
                >
                  {item.label}
                  <ChevronRight className="size-4 text-accent" strokeWidth={2.7} />
                </Link>
              ))}
            </nav>

            <Link
              to={site.planQuotePath}
              onClick={() => setIsMenuOpen(false)}
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-forest"
            >
              Get Clinic Website Plan & Quote
              <ChevronRight className="size-4" strokeWidth={2.7} />
            </Link>
            <Link
              to={site.auditOptionPath}
              onClick={() => setIsMenuOpen(false)}
              className="mt-3 text-center text-sm font-semibold text-muted underline-offset-4 hover:text-forest hover:underline"
            >
              Need an Existing Website Audit?
            </Link>
          </motion.aside>
        </div>
      ) : null}
    </motion.header>
  )
}
