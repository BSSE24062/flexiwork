import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--paper)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <BrandMark size={40} withWordmark />
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
            {site.tagline}. {site.punchline}. Connecting SMEs with verified
            workers for 4–8 hour shifts in under 30 minutes.
          </p>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold">Product</h2>
          <ul className="mt-3 grid gap-2 text-sm text-muted">
            <li>
              <Link href="/prototype" className="hover:text-ink">
                Interactive prototype
              </Link>
            </li>
            <li>
              <Link href="/#compare" className="hover:text-ink">
                Comparison
              </Link>
            </li>
            <li>
              <Link href="/#market" className="hover:text-ink">
                Market
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold">Contact</h2>
          <ul className="mt-3 grid gap-2 text-sm text-muted">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-ink">
                {site.email}
              </a>
            </li>
            <li>
              <Link href="/waitlist" className="hover:text-ink">
                Early access
              </Link>
            </li>
            <li>Lahore · Karachi · Islamabad</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-[var(--line)] py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} FlexiWork. Prototype for product & investor
        conversations.
      </p>
    </footer>
  );
}
