import type { JSX } from "react";
import { VynWordmark } from "@/components/brand/vyn-wordmark";
import { site } from "@/content/site";
import { ConnectList, Funding, PAGES, Tail } from "../shared";

/** V1 — Editorial index: calm, typographic, close to the current footer. */
export default function V1(): JSX.Element {
  const year = new Date().getFullYear();
  return (
    <main className="bg-bg min-h-screen">
      <Tail />
      <footer className="border-line bg-surface relative border-t">
        <div className="neon-hairline absolute inset-x-0 -top-px" aria-hidden="true" />
        <div className="shell grid gap-14 py-16 md:grid-cols-[1.4fr_1fr_1fr_0.9fr] md:gap-8">
          <div>
            <VynWordmark className="h-10 w-auto" title="VYN wordmark" />
            <p className="text-muted mt-5 max-w-xs text-sm leading-relaxed">
              {site.name}
              <span className="font-display text-faint mt-2 block text-[11px] tracking-[0.34em] uppercase">
                {site.tagline}
              </span>
            </p>
          </div>
          <nav aria-label="Footer">
            <h2 className="kicker text-accent-2">Pages</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {PAGES.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    className="text-muted hover:text-accent inline-block transition-colors"
                  >
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="kicker text-accent-2">Connect</h2>
            <ConnectList />
          </div>
          <div className="md:text-right">
            <h2 className="kicker text-accent-2 md:text-right">Start</h2>
            <a
              href="#"
              className="font-display text-ink hover:text-accent mt-5 inline-block text-lg leading-snug transition-colors"
            >
              Have a project in mind?
              <span className="text-accent block text-sm">Write to the lab →</span>
            </a>
          </div>
        </div>
        <div className="shell border-line text-faint flex flex-col gap-2 border-t py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="font-display tracking-[0.14em] uppercase">
            Last updated {site.lastUpdated}
          </p>
        </div>
        <Funding />
      </footer>
    </main>
  );
}
