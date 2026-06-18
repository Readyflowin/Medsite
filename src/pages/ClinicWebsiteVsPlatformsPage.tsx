import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CircleHelp,
  Globe2,
  MapPinned,
  Star,
} from 'lucide-react'

import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { pricingAmounts } from '../lib/pricing'
import { site } from '../lib/site'

const comparisonRows = [
  {
    label: 'Google Business Profile',
    bestFor: 'Local discovery and Maps visibility',
    strength: 'Calls, directions, reviews, hours, and quick local trust.',
    limitation: 'Limited content depth and less control than a website.',
    owned: 'Platform controlled',
    servicePages: 'No',
    appointmentFlow: 'Basic links or provider tools',
    localSeo: 'Strong local signal',
    role: 'Help nearby patients verify the clinic.',
    icon: MapPinned,
  },
  {
    label: 'Practo / Directories',
    bestFor: 'Marketplace discovery and directory presence',
    strength: 'Patients can compare doctors inside an existing marketplace.',
    limitation: 'Shared platform with competitors and platform dependency.',
    owned: 'Platform controlled',
    servicePages: 'Limited',
    appointmentFlow: 'Depends on platform',
    localSeo: 'Indirect',
    role: 'Add reach without becoming the only presence.',
    icon: Building2,
  },
  {
    label: 'Instagram',
    bestFor: 'Social proof and clinic activity',
    strength: 'Useful for updates, education, and brand personality.',
    limitation: 'Weak for structured search visibility and detailed service explanation.',
    owned: 'Platform controlled',
    servicePages: 'No',
    appointmentFlow: 'Link in bio or DMs',
    localSeo: 'Weak',
    role: 'Build familiarity and send visitors to the website.',
    icon: Star,
  },
  {
    label: 'WhatsApp',
    bestFor: 'Direct conversation and quick enquiry',
    strength: 'Fast questions, confirmations, reminders, and follow-ups.',
    limitation: 'Not a full public website or content hub.',
    owned: 'Platform controlled',
    servicePages: 'No',
    appointmentFlow: 'Strong for chat after interest',
    localSeo: 'No',
    role: 'Turn interest into conversation.',
    icon: WhatsAppIcon,
  },
  {
    label: 'Clinic Website',
    bestFor: 'Owned service detail, doctor trust, appointment flow, and SEO structure',
    strength: 'Service pages, doctor profiles, FAQs, maps, WhatsApp, and forms.',
    limitation: 'Needs proper planning, content, and maintenance.',
    owned: 'Yes',
    servicePages: 'Yes',
    appointmentFlow: 'Yes, based on scope',
    localSeo: 'Strong foundation',
    role: 'Tie the channel stack together.',
    icon: Globe2,
  },
]

type ChannelSection = {
  eyebrow: string
  title: string
  intro: string
  blocks: {
    heading: string
    text: string
  }[]
  link: {
    to: string
    label: string
  }
  externalLinks?: {
    href: string
    label: string
  }[]
}

const channelSections: ChannelSection[] = [
  {
    eyebrow: 'Google and Maps',
    title: 'Google Business Profile is important, but it is not the whole website',
    intro:
      'Google Business Profile helps clinics appear in local search, Maps, calls, directions, photos, reviews, timings, and business details. It is essential for Indian clinics because many patients start with a local search before they compare options.',
    blocks: [
      {
        heading: 'What Google Business Profile does well',
        text: 'GBP helps nearby patients confirm the clinic, see location, check timings, call, open directions, and read reviews. It is often the fastest discovery layer for a clinic Google Maps listing.',
      },
      {
        heading: 'What the website adds beyond GBP',
        text: 'A profile cannot fully explain detailed service pages, treatment pages, doctor profile content, FAQs, internal links, appointment flow, and local SEO structure. A website gives the clinic a crawlable owned place for those details.',
      },
      {
        heading: 'How to connect GBP with your clinic website',
        text: 'Add the website link on the profile, keep clinic name, address, and phone consistent, embed Google Maps on the contact page, and use appointment or booking links only when they match the real clinic workflow.',
      },
    ],
    link: {
      to: '/clinic-website-seo',
      label: 'Read about clinic website SEO and Google visibility foundation',
    },
    externalLinks: [
      {
        href: 'https://support.google.com/business/answer/7091?hl=en',
        label: 'Google Business Profile local ranking help',
      },
      {
        href: 'https://support.google.com/business/answer/6218037?hl=en',
        label: 'Google Business Profile business links help',
      },
    ],
  },
  {
    eyebrow: 'Directories',
    title: 'Practo and directories can help discovery, but they are not your owned website',
    intro:
      'Practo, JustDial, Lybrate, and other medical directories can help clinics appear where patients compare doctors. They may be useful distribution channels, especially when the clinic wants additional marketplace visibility.',
    blocks: [
      {
        heading: 'When directories can be useful',
        text: 'Directories can give a clinic another place to be found, especially when patients are already browsing doctors by specialty, location, or availability. They can support discovery, but they should not be the only patient journey.',
      },
      {
        heading: 'Why a clinic website still matters',
        text: 'The clinic does not control the whole directory experience. Patients may see competitors, platform terms may change, and the clinic may have limited control over service depth, brand, FAQs, and follow-up actions.',
      },
      {
        heading: 'How to use directories without becoming dependent',
        text: 'Use directories as one channel, then point patients toward the official website when allowed. The website should carry the deeper service explanations, doctor trust, appointment request path, and long-term local visibility structure.',
      },
    ],
    link: {
      to: '/doctor-website-design',
      label: 'See how doctor website design handles personal credibility',
    },
  },
  {
    eyebrow: 'Social proof',
    title: 'Instagram can build social proof, but it should not be your only clinic presence',
    intro:
      'Instagram can show clinic activity, doctor presence, educational updates, announcements, and brand personality. It can help people feel the clinic is active and approachable before they enquire.',
    blocks: [
      {
        heading: 'What Instagram does well',
        text: 'Social media can make the clinic feel active. It is useful for updates, community presence, education, and visual trust when content is ethical and not built around sensitive patient imagery.',
      },
      {
        heading: 'What Instagram cannot replace',
        text: 'Instagram is not a structured website. It does not replace service pages, doctor profiles, FAQs, contact pages, search-ready content, and a full enquiry path. Reach can also change with platform algorithms.',
      },
      {
        heading: 'How Instagram should connect to your website',
        text: 'Use the bio link, story links where available, and captions to send interested patients to the website, where they can read details and choose call, WhatsApp, form, or booking actions.',
      },
    ],
    link: {
      to: '/appointment-focused-clinic-websites',
      label: 'Learn how appointment-focused clinic websites guide enquiries',
    },
    externalLinks: [
      {
        href: 'https://business.instagram.com/',
        label: 'Instagram for Business',
      },
    ],
  },
  {
    eyebrow: 'Messaging',
    title: 'WhatsApp is a conversation tool, not a replacement for the clinic website',
    intro:
      'WhatsApp Business is important for Indian clinics because patients often prefer quick conversation before they commit to an appointment. It works well for questions, confirmations, reminders, follow-ups, and staff coordination.',
    blocks: [
      {
        heading: 'What WhatsApp does well',
        text: 'WhatsApp handles direct conversation after a patient has interest. It can support quick questions, click-to-chat, confirmations, reminders, and follow-up when the clinic has the process for it.',
      },
      {
        heading: 'Why WhatsApp cannot replace a website',
        text: 'WhatsApp does not create public service pages, Google-visible content, doctor profiles, structured FAQs, or local SEO pages. It is a channel for conversation, not the full clinic information architecture.',
      },
      {
        heading: 'How MedSite connects WhatsApp with clinic websites',
        text: 'MedSite clinic websites can include WhatsApp click-to-chat, call buttons, appointment forms, and follow-up flows. Advanced WhatsApp API automation or third-party tools may cost extra.',
      },
    ],
    link: {
      to: '/appointment-focused-clinic-websites',
      label: 'Explore appointment and follow-up website flows',
    },
    externalLinks: [
      {
        href: 'https://whatsappbusiness.com/products/business-platform/',
        label: 'WhatsApp Business Platform',
      },
      {
        href: 'https://support.google.com/business/answer/15013580?hl=en',
        label: 'Google Business Profile chat help',
      },
    ],
  },
]

const visualPanels = {
  websitePlanning: {
    src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=75',
    alt: 'Laptop workspace representing planning a clinic website as the owned hub behind discovery platforms.',
    eyebrow: 'Owned web hub',
    title: 'Patients need one clear destination after they find the clinic.',
  },
  mobileConversation: {
    src: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=1200&q=75',
    alt: 'Smartphone screen representing mobile-first patient enquiries and click-to-chat actions.',
    eyebrow: 'Mobile actions',
    title: 'WhatsApp and call actions work better when the page gives context first.',
  },
  channelPlanning: {
    src: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=75',
    alt: 'Team planning session representing how clinic discovery channels and website enquiries should connect.',
    eyebrow: 'Channel stack',
    title: 'Google, directories, social media, and the website should point in the same direction.',
  },
}

const stackSteps = [
  {
    title: 'Discovery',
    text: 'Google Business Profile, Maps, directories, Instagram, referrals, and ads help patients find or notice the clinic.',
  },
  {
    title: 'Trust',
    text: 'Doctor profile, clinic website, reviews, service details, FAQs, location, and timings help the patient compare options.',
  },
  {
    title: 'Action',
    text: 'Call, WhatsApp, appointment request form, booking link, or map directions give the patient a clear next step.',
  },
  {
    title: 'Follow-up',
    text: 'Confirmation, reminders, review request flow, and simple lead tracking can support the clinic after the first enquiry.',
  },
]

const packages = [
  {
    name: 'Clinic Launch Website',
    price: pricingAmounts.clinicLaunch,
    bestFor:
      'Clinics that need a strong owned website with service pages, enquiry form, WhatsApp/call actions, Google Maps, and basic SEO.',
    bullets: [
      'You are starting online',
      'You need more than only GBP or Instagram',
      'You want a professional clinic website quickly',
    ],
  },
  {
    name: 'Appointment Growth Website',
    price: pricingAmounts.appointmentGrowth,
    bestFor:
      'Clinics that want their website to support appointment requests, follow-up emails, reminders, review request flow, and stronger local structure.',
    bullets: [
      'You already get calls, referrals, or Google visitors',
      'You want a stronger appointment enquiry flow',
      'You want review requests and follow-up structure',
    ],
  },
  {
    name: 'Clinic Automation System',
    price: pricingAmounts.clinicAutomation,
    bestFor:
      'Clinics with staff, multiple doctors, or higher enquiry volume that need dashboard views, appointment status tracking, review tracking, and optional automation.',
    bullets: [
      'Enquiry handling is becoming messy',
      'Multiple people need visibility',
      'Dashboard or automation is worth the extra scope',
    ],
  },
]

const specialtyExamples = [
  {
    title: 'Dental clinic',
    text: 'GBP may help local discovery and Instagram may show activity, but the website should explain treatments, doctor trust, pricing context if appropriate, and appointment actions.',
  },
  {
    title: 'Eye care clinic',
    text: 'Patients often compare doctor, location, timings, and available services. The website should make those details clearer than a listing alone.',
  },
  {
    title: 'Physiotherapy clinic',
    text: 'Instagram can support exercise or education content, but website service pages can explain pain-led treatments, visit expectations, and appointment flow.',
  },
  {
    title: 'Dermatology clinic',
    text: 'Social proof can help, but service pages, FAQs, trust, and discreet enquiry flow matter before patients contact the clinic.',
  },
  {
    title: 'Multi-speciality clinic',
    text: 'Platform visibility can help, but the website becomes important for doctor-wise service structure, filtering, appointment actions, and staff handoff.',
  },
]

const faqs = [
  {
    question: 'Do clinics need a website if they have Google Business Profile?',
    answer:
      'Yes. Google Business Profile helps people find the clinic on Search and Maps, but a website gives the clinic owned service pages, doctor details, FAQs, trust content, and appointment actions that a profile alone cannot fully provide.',
  },
  {
    question: 'Is Practo enough for doctors?',
    answer:
      'Practo and similar directories can be useful for marketplace discovery, but they are not owned assets. A clinic website gives the doctor or clinic more control over service explanation, brand trust, appointment flow, and long-term visibility.',
  },
  {
    question: 'Can Instagram replace a clinic website?',
    answer:
      'No. Instagram is useful for social proof and updates, but it is not a structured website. Patients still need a place to read services, doctor details, timings, location, FAQs, and booking or enquiry options.',
  },
  {
    question: 'Can WhatsApp replace a clinic website?',
    answer:
      'No. WhatsApp is useful for conversation after interest is created. It does not replace public service pages, Google-visible content, doctor profiles, or a structured appointment flow.',
  },
  {
    question: 'What does a clinic website do that platforms cannot?',
    answer:
      'A clinic website gives you more control over service pages, treatment explanations, doctor profiles, FAQs, local SEO structure, appointment forms, WhatsApp/call CTAs, and how all channels connect.',
  },
  {
    question: 'Should a new clinic start with Google Business Profile or website first?',
    answer:
      'A new clinic should usually set up Google Business Profile early because it is important for local discovery. But a basic clinic website should follow quickly so patients have a detailed, owned place to understand services and enquire.',
  },
  {
    question: 'Should the website link to Practo or Google Business Profile?',
    answer:
      'Yes, where relevant. The website, Google Business Profile, directories, and social media should connect clearly so patients can move from discovery to trust to appointment enquiry.',
  },
  {
    question: 'Can a website improve appointment enquiries?',
    answer:
      'A website can improve the enquiry path by making services, trust, location, and actions clearer. MedSite does not guarantee appointment volume because results depend on traffic, competition, clinic operations, and patient behaviour.',
  },
  {
    question: 'Does a website help Google visibility?',
    answer:
      'Yes, when built properly. A website can provide service pages, doctor profile content, local details, internal links, and technical structure that help Google understand the clinic better. It still does not guarantee rankings.',
  },
  {
    question: 'What should a clinic website include if the clinic already has social media?',
    answer:
      'It should include service pages, doctor or clinic profile, contact details, Google Maps, FAQs, WhatsApp/call actions, and an appointment request path. Social media can link into the website for full details.',
  },
  {
    question: 'How much does a clinic website cost?',
    answer:
      `MedSite clinic website packages start at ${pricingAmounts.clinicLaunch}. Appointment-focused websites start at ${pricingAmounts.appointmentGrowth}, and clinic automation systems start at ${pricingAmounts.clinicAutomation}. Final scope depends on pages, content, appointment flow, and integrations.`,
  },
  {
    question: 'Which MedSite package fits this?',
    answer:
      'Clinic Launch works for a strong owned website. Appointment Growth works when you want follow-ups, reminders, and review request flow. Clinic Automation fits clinics with staff, multiple doctors, or higher enquiry volume.',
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

function PrimaryCta({ children = 'Get Clinic Website Plan & Quote' }: { children?: string }) {
  return (
    <Link
      to={site.planQuotePath}
      className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto sm:px-6"
    >
      {children}
      <ArrowUpRight className="size-4" strokeWidth={2.5} />
    </Link>
  )
}

function PricingCta() {
  return (
    <Link
      to="/pricing"
      className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-forest/30 bg-white px-5 py-3 text-center text-sm font-semibold text-forest transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto sm:px-6"
    >
      View Pricing
      <ArrowRight className="size-4" strokeWidth={2.5} />
    </Link>
  )
}

function SectionIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string
  title: string
  text?: string
}) {
  return (
    <div className="max-w-4xl">
      <p className="text-sm font-semibold uppercase text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-bold leading-tight text-forest sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{text}</p> : null}
    </div>
  )
}

function VisualPanel({
  image,
  className = '',
}: {
  image: (typeof visualPanels)[keyof typeof visualPanels]
  className?: string
}) {
  return (
    <figure
      className={`overflow-hidden rounded-[28px] border border-[#dbe5d4] bg-white shadow-[0_22px_70px_rgb(6_40_31_/_8%)] ${className}`}
    >
      <div className="relative aspect-[4/3] min-h-[220px] sm:aspect-[16/10]">
        <img
          src={image.src}
          alt={image.alt}
          loading="eager"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,31,24,0.04)_0%,rgba(0,31,24,0.76)_100%)]" />
        <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {image.eyebrow}
          </p>
          <p className="mt-2 max-w-lg text-lg font-semibold leading-tight sm:text-xl">
            {image.title}
          </p>
        </figcaption>
      </div>
    </figure>
  )
}

function ChannelStackDiagram() {
  const channels = [
    { title: 'Google Business Profile', icon: MapPinned },
    { title: 'Practo / Directories', icon: Building2 },
    { title: 'Instagram', icon: Star },
    { title: 'WhatsApp', icon: WhatsAppIcon },
  ]

  return (
    <figure
      role="img"
      aria-label="Diagram showing a clinic website at the center with Google Business Profile, Practo, Instagram, and WhatsApp feeding into appointment enquiries."
      className="w-full max-w-xl justify-self-center rounded-[28px] border border-[#dbe5d4] bg-white p-3 shadow-[0_28px_90px_rgb(6_40_31_/_12%)] lg:max-w-none"
    >
      <div className="rounded-[24px] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-4 text-white sm:p-5">
        <p className="text-sm font-semibold uppercase text-primary">clinic-channel-stack</p>
        <h3 className="mt-3 text-2xl font-bold leading-tight">
          Discovery channels feed the owned website hub.
        </h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {channels.map(({ title, icon: Icon }) => (
            <div key={title} className="rounded-2xl bg-white p-3 text-forest">
              <span className="grid size-9 place-items-center rounded-full bg-[#e5f5da]">
                <Icon className="size-4" strokeWidth={2.5} />
              </span>
              <p className="mt-3 text-sm font-semibold leading-tight">{title}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-white/18 bg-white/12 p-4">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-forest">
              <Globe2 className="size-5" strokeWidth={2.5} />
            </span>
            <div>
              <p className="text-base font-semibold">Clinic website</p>
              <p className="mt-1 text-sm leading-6 text-white/78">
                Service pages, doctor trust, WhatsApp, call, forms, Maps, local
                context, and appointment enquiry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </figure>
  )
}

function DiscoveryFlowDiagram() {
  return (
    <figure
      role="img"
      aria-label="Flow diagram showing patients discovering a clinic through Google, directories, Instagram, or WhatsApp and then using the clinic website to enquire or book."
      className="rounded-[28px] border border-[#dbe5d4] bg-white p-4 shadow-[0_22px_70px_rgb(6_40_31_/_8%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-accent">discovery-to-enquiry-flow</p>
      <div className="mt-5 grid gap-3 md:grid-cols-4">
        {stackSteps.map((step, index) => (
          <div key={step.title} className="rounded-2xl bg-[#f4faf0] p-4">
            <span className="grid size-9 place-items-center rounded-full bg-white text-forest">
              {index + 1}
            </span>
            <h3 className="mt-3 text-lg font-semibold leading-tight">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
          </div>
        ))}
      </div>
    </figure>
  )
}

function OwnedHubDiagram() {
  const items = [
    'Service pages',
    'Doctor trust',
    'Local SEO',
    'WhatsApp CTA',
    'Call button',
    'Appointment form',
  ]

  return (
    <figure
      role="img"
      aria-label="Diagram showing the clinic website as the owned hub for service pages, doctor trust, local SEO, WhatsApp, calls, and appointment forms."
      className="rounded-[28px] border border-[#dbe5d4] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-4 text-white shadow-[0_22px_70px_rgb(6_40_31_/_10%)] sm:p-5"
    >
      <p className="text-sm font-semibold uppercase text-primary">clinic-website-owned-hub</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-3 text-forest">
            <Check className="size-4 text-accent" strokeWidth={2.6} />
            <span className="text-sm font-semibold">{item}</span>
          </div>
        ))}
      </div>
    </figure>
  )
}

export function ClinicWebsiteVsPlatformsPage() {
  useEffect(() => {
    document.title =
      'Clinic Website vs Google Business Profile, Practo, Instagram & WhatsApp | MedSite'
    setMetaTag(
      'description',
      'Compare clinic websites with Google Business Profile, Practo, Instagram, and WhatsApp. Learn how each channel works and why your website is the owned hub for services, trust, appointments, and local visibility.',
    )
    setMetaTag('og:title', 'Clinic Website vs Platforms', 'property')
    setMetaTag(
      'og:description',
      'Understand how Google Business Profile, Practo, Instagram, WhatsApp, and your clinic website work together to support discovery, trust, and appointment enquiries.',
      'property',
    )
    setCanonical('/clinic-website-vs-platforms')
  }, [])

  return (
    <div className="overflow-hidden bg-[#f6f9f2] text-forest">
      <Section className="relative border-t border-border pb-12 pt-14 sm:pb-16 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 opacity-[0.34] [background-image:radial-gradient(circle_at_14%_18%,rgb(255_255_255_/_0.72),transparent_24%),linear-gradient(120deg,transparent_0%,rgb(6_40_31_/_0.035)_30%,transparent_54%)] [background-size:760px_520px,620px_500px]" />
        <Container className="relative max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.5fr)] lg:items-center">
            <div className="max-w-4xl min-w-0">
              <p className="text-sm font-semibold uppercase text-accent">
                Clinic website vs platforms
              </p>
              <h1 className="mt-4 text-[clamp(2.15rem,6.8vw,4.6rem)] font-bold leading-[0.98]">
                Clinic Website vs Google Business Profile, Practo, Instagram,
                and WhatsApp
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                Google Business Profile, Practo, Instagram, and WhatsApp can all
                help your clinic get discovered or contacted. Your clinic
                website is the owned place where patients can understand
                services, trust the doctor, compare details, and take the next
                step through calls, WhatsApp, forms, or booking actions.
              </p>
              <div className="mt-5 rounded-[24px] border border-[#dbe5d4] bg-white/84 p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
                <p className="text-sm font-semibold uppercase text-accent">
                  Direct answer
                </p>
                <p className="mt-3 text-base leading-7 text-muted">
                  Most clinics should not choose between a website and
                  platforms. Google Business Profile helps discovery, Practo and
                  directories can add marketplace visibility, Instagram builds
                  social proof, and WhatsApp supports conversation. A clinic
                  website ties these channels together with service pages,
                  doctor profiles, appointment actions, and local SEO structure.
                </p>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <PrimaryCta />
                <PricingCta />
              </div>
              <p className="mt-4 text-sm font-semibold text-forest">
                Platforms are useful - Website is the owned hub - No ranking or
                appointment guarantees
              </p>
            </div>
            <ChannelStackDiagram />
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6">
            <SectionIntro
              eyebrow="Quick comparison"
              title="Which channel does what?"
              text="The useful question is not whether Google Business Profile, Practo, Instagram, WhatsApp, or a clinic website is the one perfect channel. Each has a role. The website is the owned hub that gives the clinic more control over the patient journey."
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {comparisonRows.map(({ label, bestFor, strength, limitation, owned, servicePages, appointmentFlow, localSeo, role, icon: Icon }) => (
              <article
                key={label}
                className="rounded-[24px] border border-[#dbe5d4] bg-white p-4 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
              >
                <span className="grid size-10 place-items-center rounded-full bg-[#e5f5da]">
                  <Icon className="size-5" strokeWidth={2.4} />
                </span>
                <h3 className="mt-4 text-lg font-semibold leading-tight">{label}</h3>
                <dl className="mt-4 grid gap-3 text-sm leading-6 text-muted">
                  <div>
                    <dt className="font-semibold text-forest">Best for</dt>
                    <dd>{bestFor}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-forest">Main strength</dt>
                    <dd>{strength}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-forest">Main limitation</dt>
                    <dd>{limitation}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-forest">Owned by clinic?</dt>
                    <dd>{owned}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-forest">Supports service pages?</dt>
                    <dd>{servicePages}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-forest">Supports appointment flow?</dt>
                    <dd>{appointmentFlow}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-forest">Supports local SEO?</dt>
                    <dd>{localSeo}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-forest">Best role in the stack</dt>
                    <dd>{role}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <VisualPanel image={visualPanels.websitePlanning} />
            <VisualPanel image={visualPanels.channelPlanning} />
          </div>
        </Container>
      </Section>

      {channelSections.map((section, index) => (
        <Section key={section.title} className="py-8 sm:py-10 lg:py-12">
          <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.72fr)] lg:items-start">
              <div>
                <SectionIntro
                  eyebrow={section.eyebrow}
                  title={section.title}
                  text={section.intro}
                />
                <Link
                  to={section.link.to}
                  className="mt-5 inline-flex text-sm font-semibold text-muted underline-offset-4 hover:text-forest hover:underline"
                >
                  {section.link.label}
                </Link>
                {section.externalLinks?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {section.externalLinks.map((external) => (
                      <a
                        key={external.href}
                        href={external.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 items-center rounded-full border border-[#dbe5d4] bg-white px-3 py-2 text-xs font-semibold text-muted shadow-[0_10px_28px_rgb(6_40_31_/_5%)] hover:text-forest"
                      >
                        Official reference: {external.label}
                      </a>
                    ))}
                  </div>
                ) : null}
                {index === 3 ? (
                  <div className="mt-6 grid gap-4">
                    <VisualPanel image={visualPanels.mobileConversation} />
                    <div className="rounded-[24px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]">
                      <div className="flex items-start gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e5f5da]">
                          <WhatsAppIcon className="size-5 text-forest" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold uppercase text-accent">
                            whatsapp-click-to-chat-clinic
                          </p>
                          <p className="mt-2 text-base font-semibold leading-tight text-forest">
                            A click-to-WhatsApp button works best when the page
                            has already answered the patient's basic questions.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
              <div className="grid gap-3">
                {section.blocks.map((block) => (
                  <article
                    key={block.heading}
                    className="rounded-[22px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
                  >
                    <h3 className="text-xl font-semibold leading-tight">{block.heading}</h3>
                    <p className="mt-3 text-base leading-7 text-muted">{block.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      ))}

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.52fr)_minmax(0,0.68fr)] lg:items-start">
            <div>
              <SectionIntro
                eyebrow="Channel stack"
                title="The best setup is not either/or - it is a clinic channel stack"
                text="No single channel does everything. The healthiest setup connects discovery, trust, action, and follow-up so patients can move from first contact to a clear enquiry path."
              />
              <div className="mt-6 grid gap-5 text-base leading-7 text-muted">
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    Start simple if you are a new clinic
                  </h3>
                  <p className="mt-2">
                    Start with Google Business Profile, a basic clinic website,
                    WhatsApp and call actions, Google Maps, service pages, and
                    a clear contact path. This gives the clinic a sensible
                    online foundation without pretending it needs a full system
                    from day one.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    Add appointment flow when enquiry volume grows
                  </h3>
                  <p className="mt-2">
                    When calls, referrals, Google visitors, or ad traffic grow,
                    appointment request forms, follow-up emails, review request
                    flow, and simple tracking can help the clinic handle
                    enquiries more clearly.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-forest">
                    Add automation only when the clinic is ready
                  </h3>
                  <p className="mt-2">
                    Dashboard views, staff access, appointment status tracking,
                    review tracking, and optional automation make sense when the
                    clinic has enough enquiry volume or staff workflow to justify
                    the extra scope.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid gap-4">
              <DiscoveryFlowDiagram />
              <OwnedHubDiagram />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro
              eyebrow="MedSite packages"
              title="Which MedSite package fits your channel stack?"
              text="This is a short fit-based summary, not a duplicate of the pricing page. Use it to understand which starting point matches your current clinic stage."
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <PrimaryCta />
              <PricingCta />
            </div>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {packages.map((pkg) => (
              <article
                key={pkg.name}
                className="rounded-[26px] border border-[#dbe5d4] bg-white p-5 shadow-[0_18px_54px_rgb(6_40_31_/_6%)]"
              >
                <p className="text-sm font-semibold uppercase text-accent">{pkg.price}</p>
                <h3 className="mt-2 text-2xl font-semibold leading-tight">{pkg.name}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{pkg.bestFor}</p>
                <p className="mt-4 text-sm font-semibold text-forest">Good fit when:</p>
                <ul className="mt-3 grid gap-2">
                  {pkg.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm leading-6 text-muted">
                      <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.5} />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-5 max-w-4xl text-sm leading-6 text-muted">
            MedSite does not guarantee rankings, traffic, appointments, leads,
            or AI recommendations. Third-party platforms, WhatsApp API, SMS,
            booking tools, hosting, and automation may cost extra. MedSite
            clinic websites are not hospital management systems and do not
            include medical records, billing, prescriptions, or EMR/EHR
            workflows unless separately scoped.
          </p>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6">
            <SectionIntro
              eyebrow="Clinic examples"
              title="How this applies to different clinic types"
              text="These are compact examples only. MedSite should not create thin specialty or city comparison pages unless there is real distinct value and demand later."
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {specialtyExamples.map((item) => (
              <article
                key={item.title}
                className="rounded-[22px] border border-[#dbe5d4] bg-white p-4 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
              >
                <h3 className="text-lg font-semibold leading-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="py-8 sm:py-10 lg:py-12">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="mb-6 max-w-3xl">
            <p className="text-sm font-semibold uppercase text-accent">FAQ</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Questions clinics ask before choosing website or platforms
            </h2>
          </div>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-[22px] border border-[#dbe5d4] bg-white p-5 shadow-[0_14px_42px_rgb(6_40_31_/_5%)]"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-[#e5f5da]">
                    <CircleHelp className="size-4" strokeWidth={2.5} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-tight">{faq.question}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{faq.answer}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pb-10 pt-6 sm:pb-12 lg:pb-14">
        <Container className="max-w-[1536px] sm:px-8 lg:px-10 xl:px-12">
          <div className="overflow-hidden rounded-[26px] border border-[#dbe5d4] bg-[linear-gradient(145deg,#07372c_0%,#001f18_100%)] p-5 text-white shadow-[0_22px_70px_rgb(6_40_31_/_12%)] sm:p-6 lg:p-7">
            <div className="relative grid gap-5 lg:grid-cols-[minmax(0,0.7fr)_minmax(300px,0.36fr)] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase text-primary">
                  Owned conversion hub
                </p>
                <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
                  Build the owned hub behind your clinic's online presence
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-white/76 sm:text-base sm:leading-7">
                  Your patients may discover you through Google, Practo,
                  Instagram, WhatsApp, referrals, or ads. MedSite helps you
                  turn that attention into a clear website journey with service
                  pages, doctor trust, appointment actions, and package scope
                  that fits your clinic.
                </p>
                <Link
                  to={site.auditOptionPath}
                  className="mt-5 inline-flex text-sm font-semibold text-white/72 underline-offset-4 hover:text-primary hover:underline"
                >
                  Already have a website? Need an Existing Website Audit?
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <PrimaryCta />
                <PricingCta />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  )
}
