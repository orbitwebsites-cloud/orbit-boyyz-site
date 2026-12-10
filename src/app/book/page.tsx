import type { Metadata, Viewport } from 'next'
import Link from 'next/link'
import { OrbitMark } from '@/components/ui/Logo'
import { site } from '@/content/siteInfo'

// /book: where every "Book a free call" button on the site leads (site.booking),
// and the link in our cold emails. One question first, ads or leads, then the
// matching booking flow: /book-ads (ads management) or /book-leads (cold leads).
// Facts only, as on /pricing: ads are paid per booking, cold leads $0.10 each on Christmas pricing (normally $0.20) until January 15, 2027.
// Standalone: outside the (site) route group, so none of the site's preloader,
// nav, footer, dock or cursor is rendered or shipped here.
// SEO: noindex,nofollow with no canonical; excluded from sitemap.xml in app/sitemap.ts.
export const metadata: Metadata = {
  title: { absolute: 'Book a free call | OrbitBoyzz' },
  description: 'Pick ads or leads, answer three quick questions, then choose a time for a free 30-minute call with OrbitBoyzz.',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
}

export const viewport: Viewport = {
  themeColor: '#0E0E0E',
  colorScheme: 'dark',
}

const choices = [
  {
    href: '/book-ads',
    key: 'A',
    title: 'Ads that book jobs',
    note: 'We run your ads, build the landing page and text every lead until an estimate is booked. Paid per booking.',
  },
  {
    href: '/book-leads',
    key: 'B',
    title: 'Leads for cold outreach',
    note: 'Verified leads for your outbound team, 50% off for Christmas: $0.10 each (normally $0.20), plans from 20,000 a month.',
  },
] as const

export default function BookChooserPage() {
  return (
    <main id="main">
      <div className="relative flex min-h-svh flex-col overflow-x-clip bg-bg text-fg">
        <header className="flex items-center justify-between gap-4 px-5 py-5 md:px-10">
          <Link href="/" className="flex items-center gap-2.5 text-[15px] font-medium tracking-tight">
            <OrbitMark className="size-7" />
            {site.name}
          </Link>
          <a href={site.phoneHref} className="text-[14px] text-muted hover:text-fg">
            {site.phoneDisplay}
          </a>
        </header>
        <div aria-hidden="true" className="mx-5 h-px bg-line md:mx-10" />

        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 pb-14 pt-10 md:px-10">
          <h1 className="alabel text-accent">
            Free 30-minute call · <span className="text-muted">Pick one, then a few quick questions.</span>
          </h1>
          <p className="display mt-4 text-[clamp(1.9rem,4.8vw,3.4rem)] leading-[1.05]">What do you want help with?</p>

          <nav aria-label="Choose a call" className="mt-9 w-full">
            {choices.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group flex w-full items-start gap-4 border-t border-line py-5 text-left outline-none transition-[padding,color,box-shadow] duration-300 last:border-b hover:pl-2 hover:text-accent focus-visible:pl-3 focus-visible:shadow-[inset_3px_0_0_var(--accent)]"
              >
                <kbd className="mt-1 grid size-7 shrink-0 place-items-center rounded-md border border-line-strong font-mono text-xs font-normal text-muted group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                  {c.key}
                </kbd>
                <span className="flex flex-col gap-1.5">
                  <span className="text-[clamp(1.2rem,2.4vw,1.6rem)] font-medium tracking-[-0.02em]">{c.title}</span>
                  <span className="text-[15px] text-muted">{c.note}</span>
                </span>
              </Link>
            ))}
          </nav>

          <p className="mt-9 text-[15px] text-muted">
            Not sure? Pick ads and tell us on the call, or call us at{' '}
            <a href={site.phoneHref} className="text-fg underline underline-offset-4">
              {site.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  )
}
