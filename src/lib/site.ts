import { pricingAmounts } from './pricing'
import { businessLinks } from './businessLinks'

export const site = {
  siteName: 'MedSite',
  siteDescription:
    'Appointment-focused clinic websites for doctors, clinics, and service businesses in India.',
  siteUrl: 'https://readyflow.in',
  founderName: 'Aditya Bajpai',
  primaryEmail: '',
  whatsappNumber: businessLinks.whatsappNumber,
  social: businessLinks,
  planQuotePath: '/clinic-website-plan-and-quote',
  planFormPath: '/clinic-website-plan-and-quote#plan-form',
  auditPath: '/book-a-clinic-website-audit',
  auditOptionPath: '/clinic-website-plan-and-quote#audit',
  bookingPath: '/clinic-website-plan-and-quote',
  pricing: {
    starter: pricingAmounts.clinicLaunch,
    appointmentFocused: pricingAmounts.appointmentGrowth,
    seoReady: pricingAmounts.clinicAutomation,
  },
} as const
