import type { JSX } from "react";
import { BrandGithubIcon, BrandLinkedinIcon } from "@/components/brand/brand-icons";
import { FundingStrip } from "@/components/layout/funding-strip";
import { Mail } from "lucide-react";

export const PAGES = [
  { href: "/", label: "Home — portfolio overview" },
  { href: "/projects/", label: "Projects index" },
  { href: "/about/", label: "About the lab" },
  { href: "/#faqs", label: "Frequently asked questions" },
];

export function Tail(): JSX.Element {
  return (
    <div className="border-line/60 text-faint shell flex items-center justify-between border-b py-6 text-xs">
      <span>— page content above the footer —</span>
      <span>footer lab</span>
    </div>
  );
}

export function ConnectList(): JSX.Element {
  return (
    <ul className="mt-4 space-y-2 text-sm">
      <li>
        <a
          href="#"
          className="text-muted hover:text-accent inline-flex items-center gap-2 transition-colors"
        >
          <Mail size={15} aria-hidden="true" /> Write an email
        </a>
      </li>
      <li>
        <a
          href="#"
          className="text-muted hover:text-accent inline-flex items-center gap-2 transition-colors"
        >
          <BrandGithubIcon size={15} aria-hidden="true" /> GitHub
        </a>
      </li>
      <li>
        <a
          href="#"
          className="text-muted hover:text-accent inline-flex items-center gap-2 transition-colors"
        >
          <BrandLinkedinIcon size={15} aria-hidden="true" /> LinkedIn
        </a>
      </li>
    </ul>
  );
}

export function Funding(): JSX.Element {
  return <FundingStrip />;
}
