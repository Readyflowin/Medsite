import type { HTMLAttributes } from 'react'

import { cn } from '../../lib/cn'

type MedSiteLogoMarkProps = HTMLAttributes<HTMLSpanElement>

export function MedSiteLogoMark({ className, ...props }: MedSiteLogoMarkProps) {
  return (
    <span
      role="img"
      aria-label="MedSite logo"
      className={cn('block shrink-0 bg-no-repeat', className)}
      style={{
        backgroundImage: "url('/Logomedsite.png')",
        backgroundPosition: '49% 49%',
        backgroundSize: '167% 358%',
      }}
      {...props}
    />
  )
}
