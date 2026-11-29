import type { JSX } from "react";
import { BrandGithubIcon, BrandLinkedinIcon } from "@/components/brand/brand-icons";
import { Mail } from "lucide-react";
import { VynWordmark } from "@/components/brand/vyn-wordmark";
import { site } from "@/content/site";
import { Funding, PAGES, Tail } from "../shared";

/** V8 — Centered nav (V5) + CTA band (V1) sitting on the giant wordmark base (V2). */
export default function V8(): JSX.Element {
  const year = new Date().getFullYear();
  return (
    <main className="bg-bg min-h-screen">
      <Tail />
      <footer className="border-line bg-surface relative overflow-hidden border-t">
        <div className="neon-hairline absolute inset-x-0 -top-px" aria-hidden="true" />

        <div className="shell flex flex-col items-center gap-5 border-line border-b py-10">
          <nav aria-label="Footer">
            <ul className="text-muted flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm">
              {PAGES.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="hover:text-accent transition-colors">
                    {p.label.split(" — ")[0]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex items-center gap-3">
            {[
              { label: "Email", node: <Mail size={15} aria-hidden="true" /> },
              { label: "GitHub", node: <BrandGithubIcon size={15} aria-hidden="true" /> },
              { label: "LinkedIn", node: <BrandLinkedinIcon size={15} aria-hidden="true" /> },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href="#"
                  aria-label={s.label}
                  className="border-line-strong text-muted hover:border-accent hover:text-accent inline-grid h-9 w-9 place-items-center rounded-full border transition-colors"
                >
                  {s.node}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="shell grid items-center gap-8 py-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-ink text-2xl leading-tight md:text-3xl">
              Have a project in mind?
              <span className="text-accent block">Write to the lab →</span>
            </h2>
            <p className="text-faint mt-3 max-w-md text-sm">
              Tell us what you&rsquo;re building — we reply within two days.
            </p>
          </div>
          <div className="md:text-right">
            <p className="text-muted inline-flex items-center gap-2 text-sm">
              <span className="bg-accent-2 h-1.5 w-1.5 rounded-full" aria-hidden="true" />
              <span className="text-accent-2 text-[11px] tracking-[0.2em] uppercase">
                Open for new projects
              </span>
            </p>
            <a
              href="#"
              className="font-display text-ink hover:text-accent mt-2 block text-lg transition-colors md:text-xl"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div className="shell pt-2 pb-4">
          <VynWordmark className="h-auto w-full" title="VYN wordmark" />
          <p className="text-faint mt-2 text-center text-[11px] tracking-[0.34em] uppercase">
            {site.name} — {site.tagline}
          </p>
        </div>

        <div className="shell border-line text-faint flex flex-wrap items-center justify-between gap-2 border-t py-5 text-[11px] tracking-[0.12em] uppercase">
          <p>
            © {year} {site.shortName}
          </p>
          <p>Last updated {site.lastUpdated}</p>
        </div>
        <Funding />
      </footer>
    </main>
  );
}
