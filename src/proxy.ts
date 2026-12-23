// Next 16 Proxy (formerly middleware) — port of the old Vercel Edge middleware.ts.
//
// 1. Adds `Accept` + `Accept-Encoding` to `Vary` on every page response so
//    caches (CDN, browser) never serve a markdown response to a client asking
//    for HTML, or vice versa — see https://acceptmarkdown.com.
// 2. When a request sends `Accept: text/markdown` with equal-or-higher
//    priority than `text/html`, serves a markdown variant of the page instead
//    of the HTML, for pages listed in MARKDOWN_PAGES, with a
//    `Link: <https://orbitboyzz.com/...>; rel="canonical"` header pointing at
//    the HTML page.
// 3. growth.orbitboyzz.com/ is served the /growth page.
// 4. leads.orbitboyzz.com/ is served the /leads page; /book-leads (the
//    lead-list booking flow) passes through there (as do /api/*, /_next/* and
//    static files, which the matcher skips); /qualify, /sample, /book and
//    /contact 308 to /book-leads on that host (query string kept so ?src=
//    survives); every other path on that host 308s to the same path on
//    orbitboyzz.com. The main site's price files the matcher skips
//    (/pricing.md, /openapi.json, /feed.xml, /sitemap.xml, /api/quote-estimate)
//    are sent to orbitboyzz.com on that host by next.config.ts's redirects.
//    On orbitboyzz.com itself /leads 308s to leads.orbitboyzz.com/, so the
//    page has one canonical URL. (Other hosts, e.g. localhost and Vercel
//    previews, render /leads directly.) Hosts are read from the Host header
//    (requestHost), so `curl -H "Host: leads.orbitboyzz.com"` tests it locally.
// wantsMarkdown() is copied verbatim from the old file. In MARKDOWN_PAGES, '/',
// '/about', '/contact' and '/developers' are hand-maintained; '/privacy',
// '/faq', '/services' and '/pricing' are built from src/content (the same
// data the HTML pages render), so they cannot drift from the pages, except the
// ads and cold leads sections, which are hand-maintained here. The
// keyword landing pages (src/content/keyword-pages) are added from their
// content files by lib/keyword-markdown, the same way.
import { NextResponse, type NextRequest } from 'next/server'
import { privacyIntro, privacySections, privacyUpdated } from '@/content/legal'
import { keywordRoutes } from '@/content/keyword-pages'
import { basePlan, carePlans, faqs, services, tiers } from '@/content/site'
import { keywordMarkdown } from '@/lib/keyword-markdown'
import { LEADS_BOOK_PATH, LEADS_HOST, LEADS_URL } from '@/lib/leadsSite'

export const config = {
  matcher: [
    '/((?!api/|ingest/|_next/|_vercel/|favicon|orbit-|robots\\.txt|sitemap\\.xml|feed\\.xml|llms\\.txt|openapi\\.json|.*\\.md|.*\\.(?:png|svg|jpg|jpeg|webp|ico|txt|xml|json|js|css|map|woff2?)$).*)',
  ],
}

const VARY = 'Accept, Accept-Encoding'

// Next's app router sets its own Vary (RSC tokens) on page responses; keep those
// alongside Accept so whichever layer writes the header last, the value is a superset.
const NEXT_VARY = 'RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch'

/** Merge Next's tokens + Accept + Accept-Encoding into an existing Vary header. */
function withVary(existing: string | null) {
  const tokens = new Map<string, string>()
  for (const t of [...(existing ?? '').split(','), ...NEXT_VARY.split(','), ...VARY.split(',')]) {
    const v = t.trim()
    if (v) tokens.set(v.toLowerCase(), v)
  }
  return [...tokens.values()].join(', ')
}

const ORIGIN = 'https://orbitboyzz.com'
const MAIN_HOSTS: ReadonlySet<string> = new Set(['orbitboyzz.com', 'www.orbitboyzz.com'])
// Pages leads.orbitboyzz.com serves itself, besides "/".
const LEADS_HOST_PAGES: ReadonlySet<string> = new Set([LEADS_BOOK_PATH])
// The old request forms and the main site's call pages: on leads.orbitboyzz.com they go to the lead-list booking flow.
const LEADS_HOST_TO_BOOKING: ReadonlySet<string> = new Set(['/qualify', '/sample', '/book', '/contact'])

function isLeadsRoute(pathname: string) {
  return pathname === '/leads' || pathname === '/leads/'
}

/** Markdown blocks separated by blank lines, ending in a newline. */
function markdown(blocks: readonly string[]) {
  return `${blocks.join('\n\n')}\n`
}

function bullets(items: readonly string[]) {
  return items.map((item) => `- ${item}`).join('\n')
}

// The two main offers, shared by '/', '/services' and '/pricing'. Same facts as
// the /ads-management and /cold-leads pages: change them together.
const adsManagement = [
  '## Ads management',
  'For home-service businesses in New Jersey, especially kitchen, bath, basement and window remodelers. We run the ads, build the landing page, and text every lead until an estimate is on the calendar.',
  bullets([
    'Pay per booked estimate to start. No bookings, nothing owed to us.',
    'When that adds up to more than a flat fee would, you move to a monthly retainer.',
    'Ads run in your own account and you pay Meta directly.',
    'Every lead ticks a consent box before we text them.',
    'We report booked estimates, not clicks.',
  ]),
  `Details: ${ORIGIN}/ads-management`,
]
const coldLeads = [
  '## Cold lead generation',
  'For teams doing cold outreach. New leads every month, built around who you sell to, from Google Maps listings and each business’s own website. Every email is checked with a verification service.',
  bullets([
    'Normally $0.20 per lead. Christmas pricing: $0.10 per lead for plans started by January 15, 2027.',
    'Plans start at 20,000 leads a month ($2,000 a month at the Christmas price).',
    'From 50,000 leads a month: $0.08 per lead.',
  ]),
  `Details: ${ORIGIN}/cold-leads`,
]

const MARKDOWN_PAGES: Record<string, () => string> = {
  '/': () =>
    markdown([
      '# OrbitBoyzz',
      'Marketing that ends in booked jobs. OrbitBoyzz is a marketing agency in Plainsboro, New Jersey. It manages ads for NJ home-service businesses and generates cold leads for teams doing cold outreach. It also builds websites.',
      ...adsManagement,
      ...coldLeads,
      '## Websites',
      'Hand-coded websites with local SEO for New Jersey home-service businesses. The base plan is $200–$500 a month; premium builds start at $3,500.',
      `Details: ${ORIGIN}/website`,
      '## Learn more',
      bullets([
        `[Pricing](${ORIGIN}/pricing)`,
        `[Services](${ORIGIN}/services)`,
        `[About](${ORIGIN}/about)`,
        `[FAQ](${ORIGIN}/faq)`,
        `[Contact](${ORIGIN}/contact)`,
        `[Book a free call](${ORIGIN}/book)`,
        `[Developer / API docs](${ORIGIN}/developers)`,
        `[Full LLM index](${ORIGIN}/llms.txt)`,
      ]),
    ]),
  '/about': () => `# About OrbitBoyzz

OrbitBoyzz is a Plainsboro, New Jersey marketing agency. We manage ads for
home-service businesses and generate cold leads for outreach teams. You talk
to the people doing the work, not a sales floor.

We started as Orbit Websites, and we still build websites the same way:
hand-coded, with no templates or plugins.

We are a new brand. We do not invent case studies or reviews.

Based in Plainsboro, NJ and serving Central New Jersey, including Princeton,
West Windsor, Ewing, Hamilton, Lawrence, Hopewell, Trenton, Robbinsville,
East Windsor and Bordentown.

- [Homepage](${ORIGIN}/)
- [Ads management](${ORIGIN}/ads-management)
- [Cold lead generation](${ORIGIN}/cold-leads)
- [Contact](${ORIGIN}/contact)
`,
  '/contact': () => `# Contact OrbitBoyzz

Book a free 30-minute call, or reach us directly:

- Phone: 609 662 8052 (tel:+16096628052)
- Email: alex@orbitboyzz.com
- Book a call: ${ORIGIN}/book

You talk directly with the people doing the work.

- [Homepage](${ORIGIN}/)
- [Get a website quote](${ORIGIN}/quote)
`,
  // Built from src/content/legal.ts, the same exports app/privacy/page.tsx renders.
  '/privacy': () =>
    markdown([
      '# Privacy Policy',
      `Last updated: ${privacyUpdated}`,
      privacyIntro,
      ...privacySections.flatMap((s) => [`## ${s.heading}`, s.body]),
      `Full policy: ${ORIGIN}/privacy`,
    ]),
  // Built from tiers + carePlans in src/content/site.ts (the /pricing page's data).
  '/pricing': () =>
    markdown([
      '# Pricing — OrbitBoyzz',
      ...adsManagement,
      ...coldLeads,
      `## Website: ${basePlan.name}`,
      `${basePlan.price} · ${basePlan.meta}`,
      basePlan.copy,
      bullets(basePlan.features),
      ...tiers.flatMap((t) => [`## Website: ${t.name}`, `${t.price} · ${t.meta}`, t.copy, bullets(t.features)]),
      '## Website Care Plans (optional)',
      'Month to month, only after launch.',
      ...carePlans.flatMap((p) => [`### ${p.name} — ${p.price}/mo`, p.copy, bullets(p.features)]),
      `Full pricing reference: ${ORIGIN}/pricing.md\nEstimate a website project: ${ORIGIN}/quote (or POST ${ORIGIN}/api/quote-estimate)`,
    ]),
  // Built from services in src/content/site.ts.
  '/services': () =>
    markdown([
      '# Services — OrbitBoyzz',
      ...adsManagement,
      ...coldLeads,
      ...services.flatMap((s) => [`## ${s.title}`, s.copy, bullets(s.bullets)]),
      bullets([`[Pricing](${ORIGIN}/pricing)`, `[Get a website quote](${ORIGIN}/quote)`]),
    ]),
  // Built from faqs in src/content/site.ts (the /faq page's questions).
  '/faq': () =>
    markdown([
      '# Frequently Asked Questions — OrbitBoyzz',
      ...faqs.flatMap((f) => [`## ${f.q}`, f.a]),
      bullets([`[Pricing](${ORIGIN}/pricing)`, `[Contact](${ORIGIN}/contact)`]),
    ]),
  '/developers': () => `# Developer & API Docs — OrbitBoyzz

OrbitBoyzz publishes a small, unauthenticated JSON API.
Full machine-readable definition: ${ORIGIN}/openapi.json

## Endpoints

- POST /api/quote-estimate — compute a website project price range
- GET /api/health — liveness check

## Example

    curl -X POST ${ORIGIN}/api/quote-estimate \\
      -H "Content-Type: application/json" \\
      -d '{"need":"ai","complexity":"complex","urgency":"urgent"}'

## Error format

All errors are JSON: { "error": { "code", "message", "hint" } }

- [OpenAPI spec](${ORIGIN}/openapi.json)
- [llms.txt](${ORIGIN}/llms.txt)
`,
  // Hub, trade, SEO and New Jersey pages, built from src/content/keyword-pages.
  ...Object.fromEntries(keywordRoutes.map((route) => [route.path, () => keywordMarkdown(route)])),
}

function wantsMarkdown(accept: string | null): boolean {
  if (!accept) return false
  // Parse Accept header entries and compare the effective quality of
  // text/markdown against text/html and */*.
  const entries = accept.split(',').map((part) => {
    const [type, ...params] = part.trim().split(';')
    const qParam = params.find((p) => p.trim().startsWith('q='))
    const q = qParam ? parseFloat(qParam.trim().slice(2)) : 1
    return { type: type.trim().toLowerCase(), q: Number.isFinite(q) ? q : 1 }
  })

  const markdown = entries.find((e) => e.type === 'text/markdown')
  if (!markdown) return false

  const html = entries.find((e) => e.type === 'text/html' || e.type === '*/*')
  if (!html) return true
  return markdown.q >= html.q
}

/**
 * The requested host, from the Host header: request.nextUrl.hostname is the
 * server's own hostname under `next start` (always "localhost"), the Host
 * header is the domain the visitor asked for, on Vercel and self-hosted alike.
 */
function requestHost(request: NextRequest) {
  const host = request.headers.get('host') ?? request.nextUrl.host
  return host.replace(/:\d+$/, '').toLowerCase()
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl
  const accept = request.headers.get('accept')
  const host = requestHost(request)

  if (host === LEADS_HOST) {
    if (url.pathname === '/') {
      const target = url.clone()
      target.pathname = '/leads'
      const res = NextResponse.rewrite(target)
      res.headers.set('Vary', withVary(res.headers.get('Vary')))
      return res
    }
    if (LEADS_HOST_TO_BOOKING.has(url.pathname.replace(/\/+$/, '').toLowerCase())) {
      const destination = new URL(LEADS_BOOK_PATH, LEADS_URL)
      destination.search = url.search
      return NextResponse.redirect(destination, 308)
    }
    if (!LEADS_HOST_PAGES.has(url.pathname)) {
      // Concatenated, not new URL(pathname, ORIGIN): a path like //evil.com
      // would otherwise resolve to another host (open redirect).
      const destination = isLeadsRoute(url.pathname) ? new URL(LEADS_URL) : new URL(`${ORIGIN}${url.pathname}`)
      destination.search = url.search
      return NextResponse.redirect(destination, 308)
    }
  } else if (MAIN_HOSTS.has(host) && isLeadsRoute(url.pathname)) {
    const destination = new URL(LEADS_URL)
    destination.search = url.search
    return NextResponse.redirect(destination, 308)
  }

  if (host === 'growth.orbitboyzz.com' && url.pathname === '/') {
    const res = NextResponse.rewrite(new URL('/growth', request.url))
    res.headers.set('Vary', withVary(res.headers.get('Vary')))
    return res
  }

  const renderMarkdown = MARKDOWN_PAGES[url.pathname]
  if (renderMarkdown && wantsMarkdown(accept)) {
    return new NextResponse(renderMarkdown(), {
      status: 200,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        Vary: VARY,
        // The HTML page is the canonical URL ('/' stays ORIGIN + '/').
        Link: `<${ORIGIN}${url.pathname === '/' ? '/' : url.pathname}>; rel="canonical"`,
      },
    })
  }

  const response = NextResponse.next()
  response.headers.set('Vary', withVary(response.headers.get('Vary')))
  return response
}
