// Shared site content — single source of truth for both builds.
// Facts only. Do not add testimonials, results or clients that don't exist.

export { site } from './siteInfo'

// Marketing first: the two main offers, then websites, then the rest.
export const nav = [
  { label: 'Ads management', href: '/ads-management' },
  { label: 'Cold leads', href: '/cold-leads' },
  { label: 'Websites', href: '/website' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const

export const footerPages = [
  { label: 'Home', href: '/' },
  { label: 'Ads management', href: '/ads-management' },
  { label: 'Cold lead generation', href: '/cold-leads' },
  { label: 'Websites', href: '/website' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Quote', href: '/quote' },
  { label: 'Free website check', href: '/free-website-check' },
  { label: 'Web Design NJ', href: '/web-design-central-nj' },
  { label: 'Blog', href: '/blog' },
  { label: 'OrbitBoyzz', href: '/orbitboyzz' },
  { label: 'Developers / API', href: '/developers' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
] as const

export const industries = [
  'HVAC',
  'Plumbing',
  'Electrical',
  'Roofing',
  'Landscaping',
  'Contractors',
  'Remodeling',
  'Painting',
  'Tree service',
  'Pest control',
  'Garage doors',
  'Pressure washing',
] as const

export const hero = {
  eyebrow: 'Custom websites & AI systems · Central NJ',
  headline: 'Your website should book jobs, not just sit there.',
  // The H1's accessible (and indexed) text; the visual headline above stays as designed.
  srHeadline: 'Custom website design for New Jersey home-service businesses that books jobs',
  sub: 'Orbit Websites hand-codes conversion-first websites for New Jersey home-service businesses — designed with you on a call, launched in days, and fully yours.',
  primaryCta: 'Book a free call',
  secondaryCta: 'See the work',
  chips: ['50% to start', '7-day build', 'You approve before final payment'],
} as const

export const problem = {
  label: '[01 // THE PROBLEM]',
  statement:
    'Most local business websites just sit there. They look fine, load slow, and quietly lose the customer who was ready to call.',
} as const

export const services = [
  {
    id: '01',
    slug: 'websites',
    title: 'Custom website design',
    short: 'A premium site that makes people trust you and take the next step.',
    copy: 'Hand-coded Next.js, mobile-first, built around calls, quotes and bookings. No templates, no plugins, no monthly platform lock-in.',
    bullets: ['Conversion-first structure', 'Local SEO foundations', 'Fast on every phone', 'You own the code'],
  },
  {
    id: '02',
    slug: 'refresh',
    title: 'Website refresh',
    short: 'Keep what works, fix what costs you leads.',
    copy: 'Cleaner copy, modern layout, faster paths to call or book — for businesses whose current site is outdated, slow or confusing.',
    bullets: ['Sharper messaging', 'Modern mobile layout', 'Clear calls to action', 'Speed and accessibility fixes'],
  },
  {
    id: '03',
    slug: 'ai-operations',
    title: 'AI intake & booking',
    short: 'Answer, qualify and book leads while you sleep.',
    copy: 'Smart intake forms and automations that capture job details, qualify urgency, text you a summary and send priced proposals in minutes.',
    bullets: ['After-hours lead capture', 'Instant quote & proposal links', 'Booking and routing', 'CRM and SMS integrations'],
  },
  {
    id: '04',
    slug: 'care',
    title: 'Care & growth plans',
    short: 'We keep it online, protected and improving.',
    copy: 'Managed hosting, security, content updates and ongoing local SEO — optional, month to month, only after launch.',
    bullets: ['Managed hosting & backups', 'Unlimited text/photo edits', 'Local SEO maintenance', 'Priority support'],
  },
] as const

export const projects = [
  {
    slug: 'weichert-princeton-pages',
    name: 'Weichert Princeton Pages',
    // Concept: designed for a local office, not a paying client. Label it everywhere it shows.
    kind: 'Concept',
    category: 'Real estate',
    headline: 'Find your next home.',
    description: 'A focused local property experience built to make listings and contact options easy to find.',
    url: 'https://weichert-princeton-pages.vercel.app/',
    // TODO(assets): replace with real screenshot/recording from the client
    image: '/work/weichert.png',
    accent: '#D6B36A',
  },
  {
    slug: 'real-estate-website',
    name: 'Real Estate Website',
    kind: 'Concept',
    category: 'Property services',
    headline: 'Move with confidence.',
    description: 'A modern service website with clear navigation, trust signals and direct lead paths.',
    url: 'https://real-estate1-tau.vercel.app/',
    image: '/work/real-estate.png',
    accent: '#7FB4FF',
  },
  {
    slug: 'grand-treats-by-tony',
    name: 'Grand Treats by Tony',
    // A real client.
    kind: 'Client',
    category: 'Specialty food',
    headline: 'Made for sweet moments.',
    description: 'A warm, product-led website that helps customers understand the brand and get in touch.',
    url: 'https://grandtreatsbytony.com/',
    image: '/work/grand-treats.png',
    accent: '#F28C6B',
  },
] as const

export const process = [
  { number: '01', title: 'Book a call', copy: 'Choose a time that works. The first conversation is free and focused on what your business needs.' },
  { number: '02', title: 'Talk directly with us', copy: 'You speak with the people building your site — no sales handoff, no guessing.' },
  { number: '03', title: 'Choose the direction', copy: 'Show us sites you like, pick from our previous work, or let us create a direction for you.' },
  { number: '04', title: 'Pay 50% to begin', copy: 'Once scope and direction are clear, the first half reserves your build and starts the sprint.' },
  { number: '05', title: 'Launch', copy: 'Approve the finished site, pay the remaining 50%, and it is yours. Hosting with us is optional.' },
] as const

/**
 * The base plan: the entry website offer. One monthly price with the website
 * and local SEO included, instead of paying for a build up front. The exact
 * price inside the range is set on the call. Owner, 2026-11-25: "200-500 plan",
 * "monthly including seo". Never state a contract length or other terms here
 * until the owner sets them.
 */
export const basePlan = {
  name: 'Base plan',
  price: '$200 – $500/mo',
  meta: 'Website and local SEO included',
  copy: 'Your website and your local SEO for one monthly price, with no build fee up front. The exact price depends on the size of the site and is set on the call.',
  features: ['Custom website, hand-coded', 'Hosting, security and backups', 'Local SEO every month', 'Call, quote and booking paths', 'Text us what you need changed'],
  cta: 'Start on the base plan',
} as const

export const tiers = [
  {
    id: 'launch',
    name: 'Launch build',
    price: 'Quoted after the call',
    meta: '7-day sprint · 50% to start',
    copy: 'A polished custom website for businesses that need to look credible and get calls — fast.',
    features: ['Custom design, hand-coded', 'Mobile-first, fast', 'Calls, quote and booking paths', 'Local SEO basics', 'You approve before final payment'],
    cta: 'Start a launch build',
  },
  {
    id: 'premium',
    name: 'Premium build',
    price: 'From $3,500',
    meta: 'Next.js · conversion-focused',
    copy: 'A premium website system for brands that need trust, clarity and a serious first impression.',
    features: ['Everything in Launch', 'Deeper strategy and copy', 'Service and area pages', 'Structured data and analytics', 'Booking and lead flows wired in'],
    cta: 'Talk about a premium build',
    featured: true,
  },
  {
    id: 'ai',
    name: 'AI operations',
    price: '$5,000 – $15,000+',
    meta: 'Retainer $750 – $2,500/mo',
    copy: 'Automate intake, qualification, pricing, booking and proposals so no lead slips through after hours.',
    features: ['Smart intake and lead triage', 'Instant proposal links', 'SMS and CRM routing', 'Booking automation', 'Retainer tied to measurable savings'],
    cta: 'Scope an AI system',
  },
] as const

export const carePlans = [
  { price: '$300', name: 'Site Care', copy: 'We keep the website online, protected and handled.', features: ['Managed hosting', 'Security and backups', 'Routine content updates'] },
  { price: '$500', name: 'Website + Leads Plan', copy: 'For established home-service shops: steady local SEO and site improvements aimed at more calls and quote requests.', features: ['Everything in Site Care', 'Local SEO maintenance', 'Monthly site improvements'], featured: true },
] as const

export const roi = {
  label: '[04 // THE BUSINESS CASE]',
  title: 'A clearer website can pay for itself.',
  copy: 'The exact return depends on your traffic, service value and sales process — we never promise results we cannot prove. But the math is simple.',
  defaults: { jobValue: 500, extraCustomers: 2 },
  benefits: ['Clear services and pricing direction', 'Faster quote, call or booking paths', 'Less time explaining the basics manually'],
} as const

export const faqs = [
  { q: 'What does OrbitBoyzz do?', a: 'Two things first. We manage ads for home-service businesses, including the landing page and the text follow-up that books the estimate. And we generate cold leads for teams doing outreach. We also build websites.' },
  { q: 'How do you charge for ads management?', a: 'Per booking to start. When the bookings add up to more than a flat fee would cost you, we move you to a monthly retainer. Ads run in your own account and you pay Meta directly.' },
  { q: 'How much does cold lead generation cost?', a: 'Christmas pricing: $0.10 per verified lead, normally $0.20, for plans started by January 15, 2027. Plans start at 20,000 leads a month, so the smallest plan is $2,000 a month. From 50,000 a month it is $0.08 a lead.' },
  { q: 'Why hand-coded Next.js instead of a free website builder?', a: 'Speed, security and zero platform limitations. Free builders load heavy scripts and plugins that slow your site and hurt your mobile score. Hand-coded Next.js is lean, fast and built to rank — and you own it.' },
  { q: 'How long does it take to launch?', a: 'A launch build runs on a seven-day sprint once scope and direction are clear. Larger premium or AI projects are scoped on the call with a timeline you agree to before paying anything.' },
  { q: 'How does payment work?', a: '50% reserves your build and starts the sprint. You approve the finished site before paying the remaining 50%. Monthly care plans are optional and begin only after launch.' },
  { q: 'What does a monthly care plan cover?', a: 'Fast managed hosting, security updates, backups and content changes — just text us what you need updated. Higher plans add local SEO maintenance and ongoing improvements.' },
  { q: 'Is OrbitBoyzz the same as Orbit Websites?', a: 'Yes. Orbit Websites is the name the studio launched under. It is now OrbitBoyzz, a Plainsboro, NJ marketing agency that also builds websites.' },
  { q: 'Where is Orbit Websites based?', a: 'Plainsboro, NJ. We serve businesses across Central New Jersey, including Princeton, West Windsor, Ewing, Hamilton, Lawrence, Robbinsville and Trenton.' },
  { q: 'What kinds of businesses do you build for?', a: 'Established home-service businesses: HVAC, plumbing, electrical, roofing, landscaping, remodeling and other contractors where one booked job is worth hundreds or thousands of dollars.' },
  { q: 'Do you guarantee Google rankings?', a: 'No one can honestly promise rankings. We build strong local SEO foundations and clean structure that search engines reward, so your site is built the right way from day one.' },
  { q: 'What is the AI operations tier?', a: 'A build ($5,000–$15,000+) plus an optional retainer ($750–$2,500/mo) for businesses that want automated intake, lead qualification, instant proposals, booking and routing. We recommend it only when it replaces measurable admin labor or recovers high-intent leads.' },
  { q: 'How much does a website cost with Orbit Websites?', a: 'The base plan is $200–$500 a month, with the website and local SEO included and no build fee up front. To buy a site outright: launch builds are quoted on a free call after a quick look at your needs and built in a 7-day sprint, with 50% to start and 50% on approval. Premium builds start at $3,500. AI operations builds run $5,000–$15,000+ with an optional $750–$2,500/mo retainer. Care plans are optional: $300 or $500 per month after launch.' },
  { q: 'Do you build on WordPress, Wix or Squarespace?', a: 'No. Every site is hand-coded in Next.js and you own the code. If you are on WordPress, Wix or Squarespace now, a website refresh keeps the content that works and rebuilds the rest.' },
  { q: 'Do I own my website?', a: 'Yes. You approve the finished site before final payment and it is yours. Hosting with us is optional.' },
] as const

export const about = {
  label: '[ABOUT]',
  title: 'OrbitBoyzz: a small team that gets paid when you get booked.',
  copy: [
    'OrbitBoyzz is a Plainsboro, NJ marketing agency. We manage ads for home-service businesses and generate cold leads for outreach teams. You talk to the people doing the work, not a sales floor.',
    'We started as Orbit Websites, and we still build websites the same way.',
    'We hand-code every site on Next.js, Tailwind and Vercel — the same stack used by the fastest companies on the web — and we wire it around how your business actually takes on work: calls, quotes, bookings.',
    'We are a new brand with premium standards. We do not invent case studies or reviews; our proof is the work, the offer and the speed at which we deliver.',
  ],
} as const
