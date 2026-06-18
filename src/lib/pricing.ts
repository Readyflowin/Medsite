export type PricingPackage = {
  id: string
  name: string
  price: string
  badge?: string
  shortHook: string
  bestFor: string
  positioningLine: string
  highlights: PricingListItem[]
  includes: PricingListItem[]
  notIncluded: PricingListItem[]
}

export type PricingListItem = {
  id: string
  label: string
}

export const pricingAmounts = {
  clinicLaunch: '\u20B925,000',
  appointmentGrowth: '\u20B940,000',
  clinicAutomation: '\u20B975,000+',
} as const

export const defaultPricingPackageId = 'appointment-growth'

export const pricingPackages: PricingPackage[] = [
  {
    id: 'clinic-launch',
    name: 'Clinic Launch Website',
    price: pricingAmounts.clinicLaunch,
    shortHook: 'Complete clinic website with enquiry actions.',
    bestFor:
      'Clinics and doctors who need a complete professional website with clear enquiry actions.',
    positioningLine:
      'For clinics that need a complete online presence with real enquiry actions, not just a basic 5-page website.',
    highlights: [
      { id: 'up-to-10-pages', label: 'Up to 10 pages' },
      { id: 'whatsapp-call-actions', label: 'WhatsApp + call actions' },
      { id: 'google-maps', label: 'Google Maps' },
      { id: '10-day-delivery', label: '10-day delivery' },
    ],
    includes: [
      { id: 'up-to-10-website-pages', label: 'Up to 10 website pages' },
      { id: 'mobile-first-design', label: 'Mobile-first clinic website design' },
      {
        id: 'core-clinic-pages',
        label: 'Homepage, service pages, doctor profile, and contact page',
      },
      { id: 'enquiry-form-email', label: 'Enquiry form with email notification' },
      { id: 'whatsapp-click-to-chat', label: 'WhatsApp click-to-chat button' },
      { id: 'call-button', label: 'Call button' },
      { id: 'google-maps-integration', label: 'Google Maps integration' },
      { id: 'timing-location-section', label: 'Clinic timing and location section' },
      { id: 'basic-on-page-seo', label: 'Basic on-page SEO setup' },
      { id: 'meta-title-description', label: 'Meta title and description setup' },
      {
        id: 'speed-mobile-optimization',
        label: 'Basic speed and mobile optimization',
      },
      { id: '10-day-delivery', label: '10-day delivery' },
      { id: '15-days-support', label: '15 days post-launch support' },
    ],
    notIncluded: [
      { id: 'follow-up-automation', label: 'Follow-up automation' },
      { id: 'appointment-reminder-system', label: 'Appointment reminder system' },
      { id: 'multi-user-dashboard', label: 'Multi-user dashboard' },
      { id: 'advanced-seo-campaign', label: 'Advanced SEO campaign' },
      { id: 'voice-calling-assistant', label: 'Voice calling assistant' },
    ],
  },
  {
    id: 'appointment-growth',
    name: 'Appointment Growth Website',
    price: pricingAmounts.appointmentGrowth,
    badge: 'Most relevant',
    shortHook: 'Website + follow-ups + reminders + review flow.',
    bestFor:
      'Clinics that want their website to help with enquiries, reminders, follow-ups, and review collection.',
    positioningLine:
      'For growing clinics that want more than a website - they want a clearer enquiry and follow-up system.',
    highlights: [
      { id: 'up-to-15-pages', label: 'Up to 15 pages' },
      { id: 'reminder-email-setup', label: 'Reminder email setup' },
      { id: 'review-flow', label: 'Review flow' },
      { id: '20-days-support', label: '20 days support' },
    ],
    includes: [
      { id: 'everything-in-clinic-launch', label: 'Everything in Clinic Launch Website' },
      { id: 'up-to-15-website-pages', label: 'Up to 15 website pages' },
      { id: 'dedicated-treatment-pages', label: 'Dedicated treatment/service pages' },
      { id: 'appointment-request-form', label: 'Appointment request form' },
      {
        id: 'auto-confirmation-email',
        label: 'Auto-confirmation email after enquiry',
      },
      { id: 'clinic-admin-email', label: 'Clinic/admin email notification' },
      { id: 'follow-up-email-flow', label: 'Follow-up email flow after enquiry' },
      {
        id: 'appointment-reminder-email',
        label: 'Appointment reminder email setup',
      },
      {
        id: 'post-appointment-review-email',
        label: 'Post-appointment review request email flow',
      },
      { id: 'google-review-flow', label: 'Google review collection flow' },
      {
        id: 'basic-lead-tracking',
        label: 'Basic lead tracking sheet or simple enquiry database',
      },
      { id: 'service-faq-sections', label: 'FAQ sections for important services' },
      { id: 'basic-local-seo', label: 'Basic local SEO structure' },
      { id: '20-days-support', label: '20 days post-launch support' },
    ],
    notIncluded: [
      { id: 'multi-user-clinic-dashboard', label: 'Multi-user clinic dashboard' },
      { id: 'ai-voice-calling-assistant', label: 'AI voice calling assistant' },
      { id: 'full-crm', label: 'Full CRM' },
      {
        id: 'whatsapp-api-separately-scoped',
        label: 'WhatsApp API automation unless separately scoped',
      },
      { id: 'monthly-seo-retainer', label: 'Monthly SEO retainer' },
    ],
  },
  {
    id: 'clinic-automation',
    name: 'Clinic Automation System',
    price: pricingAmounts.clinicAutomation,
    shortHook: 'Website + dashboard + patient lead tabs + automation.',
    bestFor:
      'Clinics with staff, multiple doctors, or higher enquiry volume that need a simple system behind the website.',
    positioningLine:
      'For clinics that want a website plus a lightweight system to manage enquiries, appointments, follow-ups, and reviews.',
    highlights: [
      { id: 'up-to-20-pages', label: 'Up to 20 pages' },
      { id: 'multi-user-dashboard', label: 'Multi-user dashboard' },
      { id: 'lead-tabs', label: 'Lead tabs' },
      { id: '30-days-support', label: '30 days support' },
    ],
    includes: [
      {
        id: 'everything-in-appointment-growth',
        label: 'Everything in Appointment Growth Website',
      },
      { id: 'up-to-20-website-pages', label: 'Up to 20 website pages' },
      { id: 'multi-user-clinic-dashboard', label: 'Multi-user clinic dashboard' },
      { id: 'admin-staff-login', label: 'Admin/staff login' },
      { id: 'enquiry-patient-lead-tabs', label: 'Enquiry and patient lead tabs' },
      { id: 'appointment-status-tracking', label: 'Appointment status tracking' },
      { id: 'patient-follow-up-status', label: 'Patient follow-up status' },
      { id: 'review-request-tracking', label: 'Review request tracking' },
      {
        id: 'doctor-service-lead-filtering',
        label: 'Doctor/service-wise lead filtering',
      },
      {
        id: 'appointment-management-dashboard',
        label: 'Basic appointment management dashboard',
      },
      { id: 'email-notification-system', label: 'Email notification system' },
      { id: 'reminder-workflow-setup', label: 'Reminder workflow setup' },
      {
        id: 'optional-ai-voice-integration',
        label: 'Optional AI voice/calling assistant integration',
      },
      { id: 'basic-analytics-dashboard', label: 'Basic analytics dashboard' },
      { id: '30-days-support', label: '30 days post-launch support' },
    ],
    notIncluded: [
      { id: 'unlimited-ai-voice-calls', label: 'Unlimited AI voice calls' },
      { id: 'sms-whatsapp-api-costs', label: 'SMS/WhatsApp API usage costs' },
      { id: 'hosting-backend-costs', label: 'Hosting/backend provider costs' },
      { id: 'hospital-management-system', label: 'Hospital management system' },
      { id: 'medical-records-system', label: 'Medical records system' },
      { id: 'billing-system', label: 'Billing system' },
      { id: 'prescription-system', label: 'Prescription system' },
      {
        id: 'sensitive-health-data-workflows',
        label: 'Sensitive patient health-data workflows unless separately scoped',
      },
    ],
  },
]

export const pricingScopeNotes = [
  'Final scope depends on clinic requirements. Hosting, third-party tools, SMS, WhatsApp API, AI voice calling, email tools, backend services, and advanced automation costs may be billed separately based on usage and provider pricing.',
  'This is not a hospital management system and does not include medical records, prescriptions, billing, or sensitive patient health-data workflows unless separately scoped.',
]
