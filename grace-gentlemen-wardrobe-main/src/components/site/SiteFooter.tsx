import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, MessageCircle, Phone } from "lucide-react";

import { GROUPS } from "@/data/products";
import { CONTACT, whatsappLink } from "@/data/site";

import { Brand } from "./SiteHeader";

const SHOP_LINKS = [
  { to: "/shop", label: "Shop all" },
  { to: "/new-arrivals", label: "New arrivals" },
  { to: "/offers", label: "Offers" },
  { to: "/collections", label: "Collections" },
  { to: "/wishlist", label: "Wishlist" },
  { to: "/about", label: "About GRACE" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="shell grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
        <div>
          <Brand onInk />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-muted">
            GRACE is a men's wear and accessories store for the modern Indian man — shirts,
            denims, trousers, traditional wear and the details that finish a look.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GRACE on Instagram"
              className="grid size-11 place-items-center border border-ink-foreground/25 transition-colors hover:border-ink-foreground hover:bg-ink-foreground hover:text-ink"
            >
              <Instagram className="size-5" />
            </a>
            <a
              href={whatsappLink("Hello GRACE, I would like to know more about your collection.")}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with GRACE on WhatsApp"
              className="grid size-11 place-items-center border border-ink-foreground/25 transition-colors hover:border-ink-foreground hover:bg-ink-foreground hover:text-ink"
            >
              <MessageCircle className="size-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Shopping">
          <p className="eyebrow text-silver">Shopping</p>
          <ul className="mt-5 space-y-3 text-sm text-ink-muted">
            {SHOP_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="link-underline hover:text-ink-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Categories">
          <p className="eyebrow text-silver">Categories</p>
          <ul className="mt-5 space-y-3 text-sm text-ink-muted">
            {GROUPS.map((g) => (
              <li key={g.id}>
                <Link
                  to="/shop"
                  search={{ group: g.id }}
                  className="link-underline hover:text-ink-foreground"
                >
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow text-silver">Visit the store</p>
          <ul className="mt-5 space-y-4 text-sm text-ink-muted">
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <MapPin className="mt-0.5 size-4 text-ember" aria-hidden />
              <span>
                {CONTACT.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <Phone className="mt-0.5 size-4 text-ember" aria-hidden />
              <span>{CONTACT.phone}</span>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <Instagram className="mt-0.5 size-4 text-ember" aria-hidden />
              <span>@{CONTACT.instagramHandle}</span>
            </li>
          </ul>
          <p className="mt-5 text-xs text-ink-muted/80">
            Details in [brackets] are placeholders to be replaced with the store's information.
          </p>
        </div>
      </div>

      <div className="border-t border-ink-foreground/15">
        <div className="shell flex flex-col gap-2 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 GRACE – Men's Wear &amp; Accessories. All rights reserved.</p>
          <p>Demo storefront · Sample products and prices</p>
        </div>
      </div>
    </footer>
  );
}
