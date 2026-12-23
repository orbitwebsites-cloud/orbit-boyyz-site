// Ported from the old site's prerender.mjs (the SEO source of truth): the
// per-route <title>/description table and the JSON-LD graph builders are the
// same code, so every ported route emits exactly what the old prerender did.
// Copied programmatically — keep in sync with PORT-NOTES.md if edited.
import { blogPosts, type BlogPost } from '@/content/blog'
import { centralNjFaqs, ewingFaqs, industryLandingFaqs, industryPages, orbitboyzzBrandFaq, townLandingFaqs, townPages } from '@/content/landing'
import { DRAFT_KEYWORD_PATHS, keywordRouteByPath, keywordRoutes, type KeywordRoute } from '@/content/keyword-pages'

export const ORIGIN = 'https://orbitboyzz.com'
const OG_IMAGE = `${ORIGIN}/orbit-logo.png`

// --- Brand entity signals (fill these in as off-site profiles go live) -------
// sameAs is the strongest brand-corroboration signal LLMs use. ONLY add a URL
// here AFTER the profile is live and public — a sameAs that 404s hurts more than
// an empty list. Uncomment each line the moment the corresponding profile exists.
const SAME_AS: string[] = [
  // 'https://www.linkedin.com/company/orbitboyzz',
  // 'https://www.instagram.com/orbitboyzz',
  // 'https://www.facebook.com/orbitboyzz',
  // 'https://www.crunchbase.com/organization/orbit-websites',
  // 'https://clutch.co/profile/orbit-websites',
  // 'https://www.wikidata.org/wiki/QXXXXXXX',
  // 'https://g.page/r/XXXXXXXXXXXX',   // Google Business Profile short link
]
// Founding date in ISO form, e.g. '2025'. Leave '' to omit until confirmed.
const FOUNDED = '2026'
// No published hours. Add only alongside a visible Hours line on /contact.
const OPENING_HOURS: Array<Record<string, unknown>> = []
// areaServed as structured City objects — clearer entity signal than bare strings.
export const SERVICE_AREA = [
  { '@type': 'City', name: 'Plainsboro', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
  { '@type': 'City', name: 'Princeton', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
  { '@type': 'City', name: 'West Windsor Township', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
  { '@type': 'City', name: 'Ewing', address: { '@type': 'PostalAddress', postalCode: '08628', addressRegion: 'NJ', addressCountry: 'US' } },
  { '@type': 'City', name: 'Hamilton', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
  { '@type': 'City', name: 'Lawrence Township', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
  { '@type': 'City', name: 'Hopewell', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
  { '@type': 'City', name: 'Trenton', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
  { '@type': 'City', name: 'Robbinsville', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
  { '@type': 'City', name: 'East Windsor', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
  { '@type': 'City', name: 'Bordentown', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
  { '@type': 'AdministrativeArea', name: 'Central New Jersey' },
  { '@type': 'AdministrativeArea', name: 'Mercer County', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
  { '@type': 'AdministrativeArea', name: 'Middlesex County', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
  { '@type': 'AdministrativeArea', name: 'Burlington County', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
]



// --- Per-route metadata -----------------------------------------------------
export const legacyPageMeta: Record<string, { title: string; description: string }> = {
  // The homepage owned "home service website design" (SEO plan 2026-10-02). Since 2026-10-16 the
  // /home-service-website-design hub (trade by trade) targets the generic phrase; the homepage keeps the NJ brand angle.
  '/': {
    title: 'OrbitBoyzz | Ads Management and Cold Lead Generation in NJ',
    description:
      'Ads management that ends in booked estimates, and cold lead generation at $0.10 a lead (Christmas pricing) for outreach teams. Plainsboro, NJ. We also build websites.',
  },
  // Only feed sitemap.ts: the rendered title and description come from pageMeta in each route's page.tsx.
  '/ads-management': {
    title: 'Facebook Ads Management for NJ Home-Service Businesses',
    description: 'Ads in your own account, a landing page, and text follow-up that books the estimate. Pay per booking, then a retainer.',
  },
  '/cold-leads': {
    title: 'Cold Lead Generation for Outreach Teams',
    description: 'New verified leads every month for cold email, calls and texts. Christmas pricing: $0.10 a lead (normally $0.20), plans from 20,000 a month.',
  },
  '/website': {
    title: 'Website Design for New Jersey Home-Service Businesses',
    description: 'Hand-coded websites built to turn visitors into calls, quotes and bookings. Built in seven days and yours to keep.',
  },
  // Single owner of "hvac lead generation nj" / missed-call recovery / AI receptionist intent.
  '/growth': {
    title: 'HVAC Lead Generation & Missed-Call Recovery in New Jersey',
    description:
      'Missed-call text-back, instant follow-up and booking for NJ HVAC companies. Orbit answers every lead so more calls become booked jobs. Free lead audit.',
  },
  '/orbitboyzz': {
    title: 'OrbitBoyzz (formerly Orbit Websites) | Plainsboro, NJ Agency',
    description:
      'OrbitBoyzz, formerly Orbit Websites, is a Plainsboro, NJ marketing agency: ads management for home-service businesses, cold lead generation and websites.',
  },
  // Only feeds sitemap.ts: the rendered title and description come from pageMeta in the route's page.tsx.
  '/about': {
    title: 'About Orbit Websites | Hand-Coded Web Design in Plainsboro, NJ',
    description:
      'Orbit Websites is a Plainsboro, NJ web design studio. We hand-code every site in Next.js — no templates, no plugins — so your site is fast, secure, and built to rank locally.',
  },
  // Only feeds sitemap.ts: the rendered title and description come from pageMeta in the route's page.tsx.
  '/services': {
    title: 'Web Design Services for Local Businesses in NJ | Orbit Websites',
    description:
      'New websites, redesigns, local SEO, booking forms, and quote automation for local businesses in Central NJ. Free demo call — no commitment.',
  },
  // Only feeds sitemap.ts: the rendered title and description come from pageMeta in the route's page.tsx.
  '/pricing': {
    title: 'Website Design Pricing in NJ | Orbit Websites',
    description:
      'Transparent website pricing for local businesses. Base plan $200–$500/mo with website and SEO included, launch builds quoted on a free call, premium builds from $3,500, AI systems $5,000–$15,000+, optional care $300–$500/mo. See what you get before you pay.',
  },
  '/web-design-central-nj': {
    title: 'Central NJ Web Design Company | Central Jersey Websites',
    description:
      'Website design for Central Jersey home-service businesses in Mercer and nearby towns: Princeton, Plainsboro, Hamilton, Ewing, Trenton. Owned by you.',
  },
  '/web-design-ewing-nj': {
    title: 'Web Design Ewing NJ | Websites for Ewing Township Trades',
    description:
      'Websites for Ewing Township, NJ home-service businesses, from West Trenton to the Pennington Road corridor. Hand-coded, fast, built for calls.',
  },
  '/web-design-plainsboro-nj': {
    title: 'Web Design Plainsboro NJ | Studio Based in Plainsboro',
    description:
      'Plainsboro is our home base. Hand-coded websites for Plainsboro, NJ home-service businesses, with clear pricing: premium builds start at $3,500.',
  },
  '/web-design-west-windsor-nj': {
    title: 'Web Design West Windsor NJ | Princeton Junction Websites',
    description:
      'Web design for West Windsor and Princeton Junction home-service companies, from a studio next door in Plainsboro. Hand-coded, fast on phones, built for calls.',
  },
  '/web-design-princeton-nj': {
    title: 'Web Design Princeton NJ | Website Design & Development',
    description:
      'Hand-coded websites for Princeton, NJ home-service businesses, built by a Plainsboro studio next door. Not WordPress: fast, owned by you. Free call.',
  },
  '/web-design-hamilton-nj': {
    title: 'Hamilton NJ Web Design for Home-Service Companies',
    description:
      'Websites for Hamilton Township, NJ home-service companies, from Hamilton Square to Yardville. Hand-coded, fast on phones, built for calls and quotes.',
  },
  '/web-design-lawrence-nj': {
    title: 'Web Design Lawrence Township & Lawrenceville, NJ',
    description:
      'Websites for Lawrence Township home-service companies, from the Route 1 corridor to Lawrenceville. Hand-coded, fast on phones, built for calls.',
  },
  '/web-design-trenton-nj': {
    title: 'Web Design Trenton NJ | Website Design for Trenton Trades',
    description:
      'Websites for Trenton, NJ contractors and repair trades: fast mobile pages, click-to-call, and request forms that handle landlords with several units.',
  },
  '/web-design-robbinsville-nj': {
    title: 'Web Design Robbinsville NJ | Websites for Local Trades',
    description:
      'Website design for local businesses in Robbinsville, NJ. Fast, hand-coded, mobile-first sites built to rank in Robbinsville and Mercer County searches.',
  },
  '/web-design-bordentown-nj': {
    title: 'Web Design Bordentown NJ | Bordentown City & Township',
    description:
      'Websites for home-service companies in Bordentown City and Bordentown Township, NJ, plus the Route 130 and 206 corridor. Fast, hand-coded, yours.',
  },
  '/web-design-east-windsor-nj': {
    title: 'Web Design East Windsor & Hightstown, NJ',
    description:
      'Website design for local businesses in East Windsor, NJ. Fast, hand-coded, mobile-first sites built to generate calls and bookings from local search.',
  },
  '/website-design-for-hvac-companies-nj': {
    title: 'HVAC Website Design NJ | Capture Emergency Calls 24/7',
    description:
      'Website design for HVAC companies in New Jersey. Capture emergency service calls after hours, rank in local search, and never lose a hot lead. Free demo.',
  },
  '/website-design-for-plumbers-nj': {
    title: 'Website Design for Plumbers in NJ | Orbit Websites',
    description:
      'Website design for plumbers in New Jersey. Capture emergency calls overnight, rank in Mercer County searches, and get more booked jobs. Free demo.',
  },
  '/website-design-for-electricians-nj': {
    title: 'Electrician Website Design NJ | Panel, EV & Generator Leads',
    description:
      'Electrician websites for NJ contractors: separate lead paths for panel upgrades, EV chargers and generators, home vs. business routing, license shown.',
  },
  '/website-design-for-landscaping-companies-nj': {
    title: 'Landscaping Company Website Design NJ | Orbit Websites',
    description:
      'Website design for landscaping companies in New Jersey. Capture seasonal and annual contract leads, rank in local search, and grow your client base.',
  },
  '/quote': {
    title: 'Free Website Quote for NJ Local Businesses | Orbit Websites',
    description:
      'Get a rough price range for your website in 60 seconds. Answer a few questions about your business and we\'ll show you what a build would cost — no commitment.',
  },
  '/free-website-check': {
    title: 'Free Website Check for Small Business NJ | Orbit Websites',
    description:
      'Free website & Google check for NJ small businesses: an instant score on mobile speed, Google basics, tap-to-call and quote forms, plus plain-English fixes.',
  },
  '/project-brief': {
    title: 'Client Discovery Brief | Orbit Websites',
    description:
      'Complete the inclusive Orbit Websites client discovery brief for a business, nonprofit, public initiative, personal brand, organization, or new project.',
  },
  // Only feeds sitemap.ts: the rendered title and description come from pageMeta in the route's page.tsx.
  '/contact': {
    title: 'Book a Free Demo Call | Orbit Websites | Plainsboro, NJ',
    description:
      'Book a free 30-minute call with Orbit Websites, call 609-662-8052 or email alex@orbitboyzz.com. Plainsboro, NJ studio serving Central New Jersey.',
  },
  // Only feeds sitemap.ts: the rendered title and description come from pageMeta in the route's page.tsx.
  '/projects': {
    title: 'Website Portfolio | Local Business Web Design Examples | Orbit Websites',
    description:
      'See real websites built by Orbit Websites for local businesses in Central NJ — HVAC, catering, and more. Hand-coded, fast, and built to get calls.',
  },
  '/blog': {
    title: 'Web Design & Local Business Growth Blog | Orbit Websites | Central NJ',
    description:
      'Practical guides on website design, local SEO, and getting more calls for local businesses in Central NJ. Written by Orbit Websites in Plainsboro, NJ.',
  },
  // Only feeds sitemap.ts: the rendered title and description come from pageMeta in the route's page.tsx.
  '/faq': {
    title: 'Website Design FAQ | Common Questions Answered | Orbit Websites NJ',
    description:
      'Common questions about web design pricing, timelines, what\'s included, and how Orbit Websites builds sites for local businesses in Central NJ.',
  },
  '/privacy': {
    title: 'Privacy Policy | Orbit Websites',
    description:
      'How Orbit Websites (OrbitBoyzz) collects, uses, and protects information submitted through orbitboyzz.com, including forms, analytics, and third-party services.',
  },
  '/terms': {
    title: 'Terms of Service | Orbit Websites',
    description:
      'Terms for using orbitboyzz.com and for Orbit Websites (OrbitBoyzz) services, including lead lists: how data is sourced, acceptable use, and what we do and do not promise.',
  },
  '/developers': {
    title: 'Developer & API Docs | Orbit Websites',
    description:
      'Public OpenAPI 3.1 specification, endpoint reference, and example requests for the OrbitBoyzz / Orbit Websites project range estimator API.',
  },
  // Keyword landing pages (2026-10-16): title + description live in each page's
  // content file (src/content/keyword-pages), so the copy and the <head> stay together.
  ...Object.fromEntries(keywordRoutes.map((r) => [r.path, { title: r.page.title, description: r.page.description }])),
}

// Routes that keep working but are not search landing pages: a client intake
// form, API docs and /form, the unlinked AI-agent lead form. They get robots
// "noindex, follow" and are left out of sitemap.xml (/form has no legacyPageMeta
// entry, so the sitemap never listed it anyway).
// Keyword pages still marked `draft: true` (placeholder copy) join them until they are written.
export const NOINDEX_ROUTES: ReadonlySet<string> = new Set(['/project-brief', '/developers', '/form', ...DRAFT_KEYWORD_PATHS])

// --- JSON-LD builders -------------------------------------------------------
export const organization = {
  '@type': ['LocalBusiness', 'ProfessionalService'],
  '@id': `${ORIGIN}/#organization`,
  name: 'Orbit Websites',
  alternateName: ['OrbitBoyzz', 'Orbit Boyzz', 'ORBIT Websites', 'OrbitBoyzz Websites'],
  description:
    'OrbitBoyzz, formerly Orbit Websites, is a marketing agency in Plainsboro, New Jersey. It manages ads for NJ home-service businesses, paid per booked estimate, and generates cold leads for teams doing cold outreach. It also builds websites.',
  url: `${ORIGIN}/`,
  logo: OG_IMAGE,
  image: OG_IMAGE,
  telephone: '+1-609-662-8052',
  email: 'alex@orbitboyzz.com',
  priceRange: '$$-$$$',
  // Service-area business: town-level address only. No street address or geo
  // pin — the studio does not publish one (see public/llms.txt).
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Plainsboro',
    addressRegion: 'NJ',
    postalCode: '08536',
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-609-662-8052',
    email: 'alex@orbitboyzz.com',
    contactType: 'customer support',
    areaServed: 'US',
    availableLanguage: 'English',
  },
  areaServed: SERVICE_AREA,
  knowsAbout: [
    'Facebook ads management for home-service businesses',
    'Landing pages for ads',
    'Lead follow-up by text',
    'Cold lead generation',
    'Website design',
    'Local business website design',
    'Hand-coded Next.js websites',
    'Mobile-first web design',
    'Local SEO foundations',
    'Lead capture forms',
    'Booking and quote forms',
    'HVAC company websites',
    'Plumber websites',
    'Electrician websites',
    'Landscaping company websites',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Marketing and Web Design Services',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Ads Management',
        description:
          'Ads for New Jersey home-service businesses, run in the client’s own ad account, with a landing page and text follow-up that books the estimate. Pay per booked estimate to start, then a monthly retainer.',
        url: `${ORIGIN}/ads-management`,
      },
      {
        '@type': 'Offer',
        name: 'Cold Lead Generation',
        description:
          'New leads every month for teams doing cold outreach, built around who they sell to, with every email checked by a verification service. Plans start at 20,000 leads a month.',
        url: `${ORIGIN}/cold-leads`,
      },
      {
        '@type': 'Offer',
        name: 'Launch Website Build',
        description:
          'Hand-coded Next.js website for local businesses. Mobile-first, fast, with booking and quote forms built in. Quoted on a free call; 7-day sprint, 50% to start and 50% on approval.',
      },
      {
        '@type': 'Offer',
        name: 'Premium Website Build',
        description: 'Premium hand-coded website system with deeper strategy and copy, service and area pages, structured data, analytics, and booking and lead flows.',
        price: '3500',
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: '3500',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'Offer',
        name: 'AI Operations Build',
        description: 'Advanced custom systems — automated intake, proposal generation, CRM integrations, and AI-powered workflows. Typically $5,000–$15,000+.',
        price: '5000',
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: '5000',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'Offer',
        name: 'AI Operations Retainer',
        description: 'Optional monthly retainer for workflow monitoring, maintenance and improvements, when it replaces measurable admin labor or recovers high-intent leads.',
        price: '750',
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: '750',
          maxPrice: '2500',
          priceCurrency: 'USD',
          unitCode: 'MON',
        },
      },
      {
        '@type': 'Offer',
        name: 'Monthly Website Care Plan',
        description: 'Optional, month-to-month after launch: Site Care $300 and Website + Leads Plan $500 per month. Managed hosting, security, backups and content updates.',
        price: '300',
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: '300',
          maxPrice: '700',
          priceCurrency: 'USD',
          unitCode: 'MON',
        },
      },
    ],
  },
  potentialAction: [
    {
      '@type': 'ReserveAction',
      name: 'Book a Free Demo Call',
      target: `${ORIGIN}/book`,
    },
    {
      '@type': 'CommunicateAction',
      name: 'Call Orbit Websites',
      target: 'tel:+16096628052',
    },
  ],
  // Conditionally included so we never emit empty/placeholder entity signals.
  ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  ...(FOUNDED ? { foundingDate: FOUNDED } : {}),
  ...(OPENING_HOURS.length ? { openingHoursSpecification: OPENING_HOURS } : {}),
}

export const website = {
  '@type': 'WebSite',
  '@id': `${ORIGIN}/#website`,
  name: 'Orbit Websites',
  alternateName: 'OrbitBoyzz',
  url: `${ORIGIN}/`,
  publisher: { '@id': `${ORIGIN}/#organization` },
}



export function blogPostingGraph(post: BlogPost) {
  const url = `${ORIGIN}/blog/${post.slug}`
  const published = isoDate(post.published)
  const modified = isoDate(post.updated)
  const fallbackFaqs: Record<string, Array<[string, string]>> = {
    'custom-web-design-vs-wix-squarespace': [
      [
        'Is a custom website better for local SEO than Wix or Squarespace?',
        'Often, yes. Custom sites give more control over page speed, schema, service-area structure, copy, and conversion paths than a generic template, which can make them a better fit for serious local SEO work.',
      ],
      [
        'What is the true cost difference between a template and a custom website?',
        'A template usually has a lower monthly platform cost, but the true cost depends on setup time, redesign work, add-ons, SEO limitations, integrations, and whether the site can create enough calls, quote requests, or bookings to justify a custom build.',
      ],
    ],
  }
  const postFaqs = post.faqs ?? fallbackFaqs[post.slug]
  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: post.title,
      description: post.description,
      datePublished: published,
      dateModified: modified,
      author: { '@id': `${ORIGIN}/#organization` },
      publisher: { '@id': `${ORIGIN}/#organization` },
      mainEntityOfPage: url,
      image: `${ORIGIN}/opengraph-image`,
      articleBody: post.sections.map((s) => s.body).join(' '),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${ORIGIN}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ]
  if (postFaqs) {
    graph.push(faqGraph(`/blog/${post.slug}`, 'faq', postFaqs))
  }
  return graph
}

export function isoDate(displayDate: string) {
  const months: Record<string, string> = {
    January: '01',
    February: '02',
    March: '03',
    April: '04',
    May: '05',
    June: '06',
    July: '07',
    August: '08',
    September: '09',
    October: '10',
    November: '11',
    December: '12',
  }
  const match = /^([A-Za-z]+) (\d{1,2}), (\d{4})$/.exec(displayDate)
  if (!match) return '2026-06-13'
  const [, monthName, day, year] = match
  return `${year}-${months[monthName] ?? '01'}-${day.padStart(2, '0')}`
}

function breadcrumbGraph(route: string, name: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'Web Design Central NJ', item: `${ORIGIN}/web-design-central-nj` },
      { '@type': 'ListItem', position: 3, name, item: `${ORIGIN}${route}` },
    ],
  }
}

function faqGraph(route: string, id: string, entries: ReadonlyArray<readonly [string, string]>) {
  return {
    '@type': 'FAQPage',
    '@id': `${ORIGIN}${route}#${id}`,
    mainEntity: entries.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
}



/**
 * Keyword landing page (src/content/keyword-pages): Service + BreadcrumbList +
 * FAQPage, all built from the same content the page renders, and tied to the
 * one #organization / #website entity. The New Jersey page serves the state;
 * the trade, hub and SEO pages use the studio's Central NJ service area.
 */
export function keywordPageGraph({ path, kind, page }: KeywordRoute) {
  const url = `${ORIGIN}${path}`
  const crumbs: Array<[string, string]> = [['Home', `${ORIGIN}/`], ...page.breadcrumbs.map(([name, href]): [string, string] => [name, `${ORIGIN}${href}`]), [page.name, url]]
  const newJersey = { '@type': 'State', name: 'New Jersey', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } }
  return [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.name,
      serviceType: page.serviceType,
      url,
      description: page.directAnswer.answer,
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: kind === 'location' ? [newJersey, ...SERVICE_AREA] : SERVICE_AREA,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    },
    // Same questions and answers the page's accordion shows.
    faqGraph(path, 'faq', page.faqs),
  ]
}

function topLevelBreadcrumbGraph(route: string, name: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name, item: `${ORIGIN}${route}` },
    ],
  }
}

export function graphFor(route: string) {
  const graph: Array<Record<string, unknown>> = [organization, website]
  const topLevelBreadcrumbs: Record<string, string> = {
    '/about': 'About OrbitBoyzz',
    '/ads-management': 'Ads Management',
    '/cold-leads': 'Cold Lead Generation',
    '/website': 'Websites',
    '/services': 'Services',
    '/pricing': 'Pricing',
    '/quote': 'Quote Estimator',
    '/free-website-check': 'Free Website Check',
    '/contact': 'Contact',
    '/projects': 'Projects',
    '/blog': 'Blog',
    '/faq': 'FAQ',
    '/orbitboyzz': 'OrbitBoyzz',
    '/web-design-central-nj': 'Web Design Central NJ',
    '/privacy': 'Privacy Policy',
    '/developers': 'Developers / API',
  }
  if (topLevelBreadcrumbs[route]) {
    graph.push(topLevelBreadcrumbGraph(route, topLevelBreadcrumbs[route]))
  }
  if (route === '/orbitboyzz') {
    graph.push({
      '@type': 'AboutPage',
      '@id': `${ORIGIN}/orbitboyzz#about`,
      name: 'OrbitBoyzz official brand page',
      url: `${ORIGIN}/orbitboyzz`,
      mainEntity: { '@id': `${ORIGIN}/#organization` },
      description:
        'OrbitBoyzz, formerly Orbit Websites, is a Plainsboro, NJ marketing agency for ads management and cold lead generation. It also builds websites.',
    })
    // The page's "Direct answer" block shows this question and answer.
    graph.push(faqGraph('/orbitboyzz', 'faq', [orbitboyzzBrandFaq]))
  }
  if (route === '/contact') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${ORIGIN}/contact#contactpage`,
      name: 'Contact Orbit Websites',
      url: `${ORIGIN}/contact`,
      mainEntity: { '@id': `${ORIGIN}/#organization` },
      description:
        'Book a free 30-minute call with Orbit Websites on Calendly, or reach the studio by phone or email.',
    })
  }
  if (route === '/web-design-central-nj') {
    graph.push({
      '@type': 'Service',
      '@id': `${ORIGIN}/web-design-central-nj#service`,
      name: 'Web Design in Central New Jersey',
      serviceType: 'Website design',
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: SERVICE_AREA,
      description:
        'Premium custom web design for local businesses in Plainsboro, Princeton, West Windsor Township, and Central New Jersey, with optional AI operations systems for intake, booking, and follow-up.',
    })
    // Same list the page's accordion shows (content/landing), so markup matches the visible text.
    graph.push(faqGraph('/web-design-central-nj', 'faq', centralNjFaqs))
  }
  if (route === '/web-design-ewing-nj') {
    graph.push({
      '@type': 'Service',
      '@id': `${ORIGIN}/web-design-ewing-nj#service`,
      name: 'Web Design in Ewing, NJ',
      serviceType: 'Website design',
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: [
        { '@type': 'City', name: 'Ewing', address: { '@type': 'PostalAddress', postalCode: '08628', addressRegion: 'NJ', addressCountry: 'US' } },
        { '@type': 'AdministrativeArea', name: 'Mercer County', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
      ],
      description:
        'Custom website design and AI operations for local businesses in Ewing Township, NJ. Launch builds are quoted on a free call, premium builds start at $3,500, and AI lead intake builds run $5,000–$15,000+.',
    })
    graph.push(breadcrumbGraph(route, 'Web Design in Ewing, NJ'))
  }
  if (route === '/web-design-plainsboro-nj') {
    graph.push({
      '@type': 'Service',
      '@id': `${ORIGIN}/web-design-plainsboro-nj#service`,
      name: 'Web Design in Plainsboro, NJ',
      serviceType: 'Website design',
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: [
        { '@type': 'City', name: 'Plainsboro', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
        { '@type': 'AdministrativeArea', name: 'Middlesex County', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
      ],
      description:
        'Custom website design and AI operations for local businesses in Plainsboro, NJ. Launch builds are quoted on a free call, premium builds start at $3,500, and AI lead intake builds run $5,000–$15,000+.',
    })
    graph.push(breadcrumbGraph(route, 'Web Design in Plainsboro, NJ'))
  }
  if (route === '/web-design-west-windsor-nj') {
    graph.push({
      '@type': 'Service',
      '@id': `${ORIGIN}/web-design-west-windsor-nj#service`,
      name: 'Web Design in West Windsor Township, NJ',
      serviceType: 'Website design',
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: [
        { '@type': 'City', name: 'West Windsor Township', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
        { '@type': 'Place', name: 'Princeton Junction', address: { '@type': 'PostalAddress', postalCode: '08550', addressRegion: 'NJ', addressCountry: 'US' } },
        { '@type': 'AdministrativeArea', name: 'Mercer County', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
      ],
      description:
        'Custom website design and AI operations for local businesses in West Windsor Township, NJ. Launch builds are quoted on a free call, premium builds start at $3,500, and AI lead intake builds run $5,000–$15,000+.',
    })
    graph.push(breadcrumbGraph(route, 'Web Design in West Windsor Township, NJ'))
  }
  if (route === '/web-design-princeton-nj') {
    graph.push({
      '@type': 'Service',
      '@id': `${ORIGIN}/web-design-princeton-nj#service`,
      name: 'Web Design in Princeton, NJ',
      serviceType: 'Website design',
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: [
        { '@type': 'City', name: 'Princeton', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
        { '@type': 'AdministrativeArea', name: 'Mercer County', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
      ],
      description:
        'Custom website design and AI operations for local businesses in Princeton, NJ. Launch builds are quoted on a free call, premium builds start at $3,500, and AI lead intake builds run $5,000–$15,000+.',
    })
    graph.push(breadcrumbGraph(route, 'Web Design in Princeton, NJ'))
  }
  if (route === '/web-design-hamilton-nj') {
    graph.push({
      '@type': 'Service',
      '@id': `${ORIGIN}/web-design-hamilton-nj#service`,
      name: 'Web Design in Hamilton, NJ',
      serviceType: 'Website design',
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: [
        { '@type': 'City', name: 'Hamilton', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
        { '@type': 'AdministrativeArea', name: 'Mercer County', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
      ],
      description:
        'Custom website design and AI operations for local businesses in Hamilton Township, NJ. Launch builds are quoted on a free call, premium builds start at $3,500, and AI lead intake builds run $5,000–$15,000+.',
    })
    graph.push(breadcrumbGraph(route, 'Web Design in Hamilton, NJ'))
  }
  if (route === '/web-design-lawrence-nj') {
    graph.push({
      '@type': 'Service',
      '@id': `${ORIGIN}/web-design-lawrence-nj#service`,
      name: 'Web Design in Lawrence Township, NJ',
      serviceType: 'Website design',
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: [
        { '@type': 'City', name: 'Lawrence Township', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
        { '@type': 'AdministrativeArea', name: 'Mercer County', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
      ],
      description:
        'Custom website design and AI operations for local businesses in Lawrence Township, NJ. Launch builds are quoted on a free call, premium builds start at $3,500, and AI lead intake builds run $5,000–$15,000+.',
    })
    graph.push(breadcrumbGraph(route, 'Web Design in Lawrence Township, NJ'))
  }
  if (route === '/web-design-trenton-nj') {
    graph.push({
      '@type': 'Service',
      '@id': `${ORIGIN}/web-design-trenton-nj#service`,
      name: 'Web Design in Trenton, NJ',
      serviceType: 'Website design',
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: [
        { '@type': 'City', name: 'Trenton', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
        { '@type': 'AdministrativeArea', name: 'Mercer County', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
      ],
      description: 'Custom hand-coded website design and AI operations for local businesses in Trenton, NJ.',
    })
    graph.push(breadcrumbGraph(route, 'Web Design in Trenton, NJ'))
  }
  if (route === '/web-design-robbinsville-nj') {
    graph.push({
      '@type': 'Service',
      '@id': `${ORIGIN}/web-design-robbinsville-nj#service`,
      name: 'Web Design in Robbinsville, NJ',
      serviceType: 'Website design',
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: [
        { '@type': 'City', name: 'Robbinsville', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
        { '@type': 'AdministrativeArea', name: 'Mercer County', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
      ],
      description: 'Custom hand-coded website design and AI operations for local businesses in Robbinsville, NJ.',
    })
    graph.push(breadcrumbGraph(route, 'Web Design in Robbinsville, NJ'))
  }
  if (route === '/web-design-bordentown-nj') {
    graph.push({
      '@type': 'Service',
      '@id': `${ORIGIN}/web-design-bordentown-nj#service`,
      name: 'Web Design in Bordentown, NJ',
      serviceType: 'Website design',
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: [
        { '@type': 'City', name: 'Bordentown', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
        { '@type': 'AdministrativeArea', name: 'Burlington County', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
      ],
      description: 'Custom hand-coded website design and AI operations for local businesses in Bordentown, NJ.',
    })
    graph.push(breadcrumbGraph(route, 'Web Design in Bordentown, NJ'))
  }
  if (route === '/web-design-east-windsor-nj') {
    graph.push({
      '@type': 'Service',
      '@id': `${ORIGIN}/web-design-east-windsor-nj#service`,
      name: 'Web Design in East Windsor, NJ',
      serviceType: 'Website design',
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: [
        { '@type': 'City', name: 'East Windsor', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
        { '@type': 'AdministrativeArea', name: 'Mercer County', address: { '@type': 'PostalAddress', addressRegion: 'NJ', addressCountry: 'US' } },
      ],
      description: 'Custom hand-coded website design and AI operations for local businesses in East Windsor, NJ.',
    })
    graph.push(breadcrumbGraph(route, 'Web Design in East Windsor, NJ'))
  }
  const townPage = Object.values(townPages).find((p) => p.path === route)
  if (townPage) {
    graph.push(faqGraph(route, 'local-faq', townLandingFaqs(townPage)))
  } else if (route === '/web-design-ewing-nj') {
    graph.push(faqGraph(route, 'local-faq', ewingFaqs))
  }
  const industryServiceMap: Record<string, { id: string; name: string; serviceType: string; desc: string; label: string }> = {
    '/website-design-for-hvac-companies-nj': {
      id: 'hvac-web-design-nj',
      name: 'Website Design for HVAC Companies in NJ',
      serviceType: 'Website design for HVAC contractors',
      desc: 'Custom hand-coded websites and AI dispatch intake for HVAC companies in New Jersey. Emergency call capture, urgency routing, and local SEO.',
      label: 'Website Design for HVAC Companies in NJ',
    },
    '/website-design-for-plumbers-nj': {
      id: 'plumber-web-design-nj',
      name: 'Website Design for Plumbers in NJ',
      serviceType: 'Website design for plumbing contractors',
      desc: 'Custom websites and AI intake for plumbing contractors in New Jersey. Emergency job routing, quote capture, and local search visibility.',
      label: 'Website Design for Plumbers in NJ',
    },
    '/website-design-for-electricians-nj': {
      id: 'electrician-web-design-nj',
      name: 'Website Design for Electricians in NJ',
      serviceType: 'Website design for electricians',
      desc: 'Custom websites and AI intake for electricians in New Jersey. Residential and commercial lead routing for Mercer County and Central NJ.',
      label: 'Website Design for Electricians in NJ',
    },
    '/website-design-for-landscaping-companies-nj': {
      id: 'landscaping-web-design-nj',
      name: 'Website Design for Landscaping Companies in NJ',
      serviceType: 'Website design for landscaping companies',
      desc: 'Custom websites and AI proposal intake for landscaping companies in New Jersey. Capture annual contracts and grow in Central NJ local search.',
      label: 'Website Design for Landscaping Companies in NJ',
    },
  }
  if (industryServiceMap[route]) {
    const s = industryServiceMap[route]
    graph.push({
      '@type': 'Service',
      '@id': `${ORIGIN}${route}#service`,
      name: s.name,
      serviceType: s.serviceType,
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: SERVICE_AREA,
      description: s.desc,
    })
    graph.push(breadcrumbGraph(route, s.label))
    // Same FAQs the page shows (content/landing), so markup never drifts from the visible text.
    const industryPage = Object.values(industryPages).find((p) => p.path === route)
    if (industryPage) {
      graph.push(faqGraph(route, 'industry-faq', industryLandingFaqs(industryPage)))
    }
  }
  const keywordRoute = keywordRouteByPath.get(route)
  if (keywordRoute) graph.push(...keywordPageGraph(keywordRoute))
  if (route === '/privacy') {
    graph.push({
      '@type': 'WebPage',
      '@id': `${ORIGIN}/privacy#page`,
      name: 'Privacy Policy',
      url: `${ORIGIN}/privacy`,
      about: { '@id': `${ORIGIN}/#organization` },
      description:
        'How Orbit Websites (OrbitBoyzz) collects, uses, and protects information submitted through orbitboyzz.com.',
    })
  }
  if (route === '/free-website-check') {
    graph.push({
      '@type': 'WebApplication',
      '@id': `${ORIGIN}/free-website-check#app`,
      name: 'Free Website & Google Check',
      url: `${ORIGIN}/free-website-check`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any (web browser)',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      provider: { '@id': `${ORIGIN}/#organization` },
      description:
        'Free tool for local businesses: checks a homepage for HTTPS, mobile setup, page title and description, tap-to-call, quote forms, LocalBusiness structured data and Google PageSpeed mobile score, then lists plain-English fixes.',
    })
  }
  if (route === '/developers') {
    graph.push({
      '@type': 'WebAPI',
      '@id': `${ORIGIN}/developers#api`,
      name: 'OrbitBoyzz / Orbit Websites API',
      url: `${ORIGIN}/developers`,
      documentation: `${ORIGIN}/openapi.json`,
      provider: { '@id': `${ORIGIN}/#organization` },
      description:
        'Public, unauthenticated JSON API for computing website project price ranges, documented with an OpenAPI 3.1 specification.',
    })
  }
  if (route === '/blog') {
    graph.push({
      '@type': 'Blog',
      '@id': `${ORIGIN}/blog#blog`,
      name: 'Orbit Websites Blog',
      url: `${ORIGIN}/blog`,
      publisher: { '@id': `${ORIGIN}/#organization` },
      blogPost: blogPosts.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        description: p.description,
        url: `${ORIGIN}/blog/${p.slug}`,
      })),
    })
  }
  return graph
}

/** Full JSON-LD document for a route, as the old prerender emitted it. */
export function legacyJsonLd(route: string) {
  return { '@context': 'https://schema.org', '@graph': graphFor(route) }
}

/** Full JSON-LD document for a blog post, as the old prerender emitted it. */
export function blogJsonLd(post: BlogPost) {
  return { '@context': 'https://schema.org', '@graph': [organization, website, ...blogPostingGraph(post)] }
}
