import { carePlans, faqs, site, tiers } from '@/content/site'
import { ArrowLink } from '@/components/port/Blocks'
import { Accordion } from '@/components/ui/Accordion'
import { Button } from '@/components/ui/Button'
import { MarketingPricing } from '@/components/agency/OfferBlocks'
import { CtaBand } from '@/components/ui/CtaBand'
import { PageHero } from '@/components/ui/PageHero'
import { BasePlan } from '@/components/ui/BasePlan'
import { PricingTiers } from '@/components/ui/PricingTiers'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { TiltCard } from '@/components/ui/TiltCard'
import { cn } from '@/lib/cn'
import { faqSchema, jsonLd, pageMeta, pageSchema } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Pricing: Ads Management, Cold Leads and Websites',
  description:
    'OrbitBoyzz pricing: ads management per booking then a retainer, cold leads at $0.10 each (Christmas pricing, normally $0.20) from 20,000 a month, a website base plan at $200–$500/mo, builds from $3,500, optional care $300–$500/mo.',
  path: '/pricing',
})

// "What's included" matrix — built only from the features listed in site.ts.
// Premium = "Everything in Launch" + its own list. AI operations lists its own
// system features; any website scope is agreed on the call.
const launch = tiers[0].features
const premiumOwn = tiers[1].features.filter((f) => !f.startsWith('Everything'))
const aiOwn = tiers[2].features

type Cell = true | false | 'scoped'
const rows: { group: string; items: { name: string; cells: [Cell, Cell, Cell] }[] }[] = [
  { group: 'Website', items: launch.map((name) => ({ name, cells: [true, true, 'scoped'] })) },
  { group: 'Premium', items: premiumOwn.map((name) => ({ name, cells: [false, true, 'scoped'] })) },
  { group: 'AI operations', items: aiOwn.map((name) => ({ name, cells: [false, false, true] })) },
]

const PRICING_FAQ = faqs.filter((f) => /payment|care plan|long|AI operations tier|cost|own my website/i.test(f.q))

// Cost guides linked under the matrix (existing /blog posts).
const COST_GUIDES = [
  ['/blog/how-much-does-a-website-cost-for-a-local-business', 'Website cost guide for NJ local businesses →'],
  ['/blog/web-design-cost-factors-mercer-county-nj', 'Web design pricing in Mercer County →'],
  ['/blog/custom-website-cost-central-nj', 'Custom website cost in Central NJ →'],
  ['/blog/small-business-website-cost-plainsboro-nj', 'Web design pricing in Plainsboro →'],
  ['/web-design-new-jersey', 'Web design cost across New Jersey →'],
] as const

function CellMark({ v }: { v: Cell }) {
  if (v === true)
    return (
      <>
        <svg width="16" height="16" viewBox="0 0 12 12" fill="none" className="mx-auto" aria-hidden="true">
          <path d="m2 6.2 2.6 2.6L10 3.4" stroke="#FF4F18" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="sr-only">Included</span>
      </>
    )
  if (v === 'scoped') return <span className="font-mono text-[0.68rem] tracking-[0.08em] text-muted">On the call</span>
  return (
    <>
      <span aria-hidden="true" className="text-dim">
        —
      </span>
      <span className="sr-only">Not included</span>
    </>
  )
}

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(pageSchema('/pricing'))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(PRICING_FAQ, '/pricing'))} />
      <PageHero
        label="[PRICING]"
        title={
          <>
            Pricing for ads, leads and websites, <span className="serif-accent text-accent">no surprises.</span>
          </>
        }
        lead="OrbitBoyzz pricing: ads management is paid per booking, then on a monthly retainer once that costs you less. Cold leads are $0.10 each on Christmas pricing (normally $0.20) for plans started by January 15, 2027, with plans from 20,000 a month and $0.08 each from 50,000. For websites, the base plan is $200–$500 a month with the website and local SEO included; to buy outright, launch builds are quoted on a free call and built in a 7-day sprint, premium builds start at $3,500, and AI operations builds run $5,000–$15,000+ with an optional $750–$2,500/mo retainer. Care plans are optional, $300–$500/mo after launch. 50% reserves your build; you approve the finished site before paying the rest."
      />

      <MarketingPricing />
      <BasePlan />
      <section aria-label="Website build tiers" className="container-x">
        <PricingTiers headingLevel="h2" />
      </section>

      <section aria-labelledby="matrix-title" className="container-x py-20 md:py-28">
        <SectionLabel>[WHAT&apos;S INCLUDED]</SectionLabel>
        <h2 id="matrix-title" data-split className="display t-2 mt-6">
          Side by side.
        </h2>
        <div data-reveal className="mt-10 overflow-x-auto rounded-[var(--radius)] border border-line" data-lenis-prevent>
          <table className="w-full min-w-[40rem] border-collapse text-left text-[0.93rem]">
            <thead>
              <tr className="border-b border-line bg-panel/80">
                <th scope="col" className="px-5 py-5 font-normal">
                  <span className="label">Feature</span>
                </th>
                {tiers.map((t) => (
                  <th key={t.id} scope="col" className="px-5 py-5 text-center">
                    <span className="display block text-lg">{t.name}</span>
                    <span className="mt-1 block font-mono text-[0.7rem] tracking-[0.06em] text-muted">{t.price}</span>
                  </th>
                ))}
              </tr>
            </thead>
            {rows.map((g) => (
              <tbody key={g.group}>
                <tr>
                  <th colSpan={4} scope="colgroup" className="bg-bg-2 px-5 pb-2 pt-5 text-left">
                    <span className="label text-accent">{g.group}</span>
                  </th>
                </tr>
                {g.items.map((r) => (
                  <tr key={r.name} className="border-t border-line">
                    <th scope="row" className="px-5 py-3.5 font-normal text-fg/90">
                      {r.name}
                    </th>
                    {r.cells.map((c, i) => (
                      <td key={i} className={cn('px-5 py-3.5 text-center', i === 1 && 'bg-accent/[0.04]')}>
                        <CellMark v={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
        <p className="mt-4 text-sm text-dim">
          The base plan is $200–$500 a month with the website and local SEO included. Launch builds are quoted after the call. Premium starts at $3,500. AI operations builds run $5,000–$15,000+ with an optional $750–$2,500/mo retainer.
        </p>
        {/* Outside any data-reveal wrapper so the links stay keyboard-focusable. */}
        <div className="mt-8">
          <h3 className="label">Cost guides</h3>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 font-mono text-[0.72rem] uppercase tracking-[0.14em]">
            {COST_GUIDES.map(([href, label]) => (
              <li key={href}>
                <ArrowLink href={href}>{label}</ArrowLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="care-title" className="container-x py-12 md:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>[AFTER LAUNCH]</SectionLabel>
            <h2 id="care-title" data-split className="display t-2 mt-6 max-w-[14ch]">
              Optional monthly care.
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-muted">
            Month to month, only after launch. Hosting with us is optional — the site is yours either way.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {carePlans.map((p) => {
            const featured = 'featured' in p && p.featured
            return (
              <div key={p.name} data-reveal>
                <TiltCard className={cn('h-full rounded-[var(--radius)] border p-7', featured ? 'border-accent/50 bg-panel-2' : 'border-line bg-panel/70')}>
                  <p className="label">{p.name}</p>
                  <p className="display mt-6 text-5xl">
                    {p.price}
                    <span className="ml-1 font-sans text-base font-normal text-muted">/mo</span>
                  </p>
                  <p className="mt-4 text-muted">{p.copy}</p>
                  <ul className="mt-6 space-y-2 border-t border-line pt-5 text-[0.92rem]">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </div>
            )
          })}
        </div>
        {/* Outside any data-reveal wrapper so the link stays keyboard-focusable. */}
        <p className="mt-8">
          <ArrowLink href="/seo-for-contractors">What local SEO for contractors covers →</ArrowLink>
        </p>
      </section>

      <section aria-labelledby="pfaq-title" className="container-x grid gap-10 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4">
          <SectionLabel>[PRICING FAQ]</SectionLabel>
          <h2 id="pfaq-title" className="display t-2 mt-6">
            Money questions.
          </h2>
          <div className="mt-8">
            <Button href={site.booking} size="sm">
              Get a quote on a call
            </Button>
          </div>
        </div>
        <div className="md:col-span-8">
          <Accordion items={PRICING_FAQ} />
        </div>
      </section>

      <CtaBand title="Get a real number for your project." />
    </>
  )
}
