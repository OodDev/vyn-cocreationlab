import { Mail } from "lucide-react";
import { BrandGithubIcon, BrandLinkedinIcon } from "@/components/brand/brand-icons";
import Link from "next/link";
import type { JSX } from "react";
import { VynWordmark } from "@/components/brand/vyn-wordmark";
import { FundingStrip } from "@/components/layout/funding-strip";
import { mailtoHref, site } from "@/content/site";

/**
 * Site footer: a single centered column — brand with the "Vision Your Name"
 * tagline (its only intended placement), page links, contact/socials, then the
 * "have a project in mind" nudge. Closed by the ownership/last-updated line
 * and the mandatory funding strip.
 */
export function SiteFooter(): JSX.Element {
  const year: number = new Date().getFullYear();

  return (
    <footer className="border-line bg-surface relative mt-4 border-t">
      <div className="neon-hairline absolute inset-x-0 -top-px" aria-hidden="true" />

      <div className="shell flex flex-col items-center gap-3.5 py-10 text-center">
        <VynWordmark className="h-11 w-auto" title="VYN wordmark" />
        <p className="text-muted text-sm">
          {site.name}
          <span className="font-display text-faint mt-2 block text-[11px] tracking-[0.34em] uppercase">
            {site.tagline}
          </span>
        </p>

        <nav aria-label="Footer">
          <ul className="text-muted flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-sm">
            <li>
              <Link href="/" className="hover:text-accent transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/projects/" className="hover:text-accent transition-colors">
                Projects index
              </Link>
            </li>
            <li>
              <Link href="/about/" className="hover:text-accent transition-colors">
                About the lab
              </Link>
            </li>
            <li>
              <Link href="/#faqs" className="hover:text-accent transition-colors">
                Frequently asked questions
              </Link>
            </li>
          </ul>
        </nav>

        <ul className="flex items-center gap-3">
          <li>
            <a
              href={mailtoHref()}
              aria-label="Write an email"
              className="border-line-strong text-muted hover:border-accent hover:text-accent inline-grid h-10 w-10 place-items-center rounded-full border transition-colors"
            >
              <Mail size={16} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="border-line-strong text-muted hover:border-accent hover:text-accent inline-grid h-10 w-10 place-items-center rounded-full border transition-colors"
            >
              <BrandGithubIcon size={16} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href={site.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="border-line-strong text-muted hover:border-accent hover:text-accent inline-grid h-10 w-10 place-items-center rounded-full border transition-colors"
            >
              <BrandLinkedinIcon size={16} aria-hidden="true" />
            </a>
          </li>
        </ul>

        <a
          href={mailtoHref()}
          className="font-display text-ink hover:text-accent mt-1 inline-block text-lg leading-snug transition-colors"
        >
          Have a project in mind?
          <span className="text-accent block text-sm">Write to the lab →</span>
        </a>
      </div>

      <div className="shell border-line text-faint flex flex-col gap-2 border-t py-4 text-[11px] tracking-[0.1em] uppercase sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.shortName}. All rights reserved.
        </p>
        <p>Last updated {site.lastUpdated}</p>
      </div>

      <FundingStrip />
    </footer>
  );
}
