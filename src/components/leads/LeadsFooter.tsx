import { leadsContact } from '@/content/leads'
import { FooterWordmark } from '@/components/ui/FooterWordmark'
import { OrbitMark } from '@/components/ui/Logo'
import { LEADS_URL } from '@/lib/leadsSite'

const YEAR = new Date().getFullYear()

/** Minimal footer for leads.orbitboyzz.com: who we are and how to reach us. */
export function LeadsFooter() {
  return (
    <footer className="ld-type relative border-t border-line bg-bg-2/60">
      {/* Desktop: last-baseline alignment puts the © on the same baseline as the address / email line
          (items-end lined up box bottoms, which left the smaller © about 7px low). */}
      <div className="container-x flex flex-col gap-8 pb-10 pt-14 md:flex-row md:items-baseline-last md:justify-between md:pt-16">
        <div>
          <a href={LEADS_URL} className="inline-flex items-center gap-3">
            {/* Flush with the address below: the mark's ink starts 20.5/128 of the way into its box. */}
            <OrbitMark className="-ml-[0.4rem] h-10 w-10 shrink-0" />
            <span className="display text-2xl font-bold tracking-[-0.03em]">{leadsContact.brand}</span>
          </a>
          <address className="mt-6 not-italic leading-7 text-muted">
            {leadsContact.address}
            <span className="hidden sm:inline" aria-hidden="true">
              {' · '}
            </span>
            <br className="sm:hidden" />
            <a href={`mailto:${leadsContact.email}`} className="link-u text-fg">
              {leadsContact.email}
            </a>
          </address>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <p className="flex gap-5 text-sm">
            <a href="https://orbitboyzz.com/privacy" className="link-u text-muted hover:text-fg">
              Privacy
            </a>
            <a href="https://orbitboyzz.com/terms" className="link-u text-muted hover:text-fg">
              Terms
            </a>
          </p>
          <p className="font-mono text-xs tracking-[0.12em] text-dim">
            © {YEAR} {leadsContact.brand}
          </p>
        </div>
      </div>
      <FooterWordmark />
    </footer>
  )
}
