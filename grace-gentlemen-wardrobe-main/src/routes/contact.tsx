import { createFileRoute } from "@tanstack/react-router";
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { pageMeta } from "@/components/site/meta";
import { PageIntro } from "@/components/site/SectionHeading";
import { btnOutline, btnPrimary } from "@/components/site/ui";
import { CONTACT, whatsappLink } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: pageMeta(
      "Contact & Store Location",
      "Find the GRACE Men's Wear store, opening hours and ways to reach us on WhatsApp and Instagram.",
    ),
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Get in touch" title="Visit GRACE">
        Drop by the store, or message us to check sizes and availability before you come.
      </PageIntro>

      <div className="shell grid gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <div>
          <ul className="divide-y divide-border border-y border-border">
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 py-6">
              <MapPin className="mt-1 size-5 text-primary" aria-hidden />
              <div>
                <h2 className="eyebrow font-sans text-foreground">Store address</h2>
                <address className="mt-2 not-italic leading-relaxed text-muted-foreground">
                  {CONTACT.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 py-6">
              <Phone className="mt-1 size-5 text-primary" aria-hidden />
              <div>
                <h2 className="eyebrow font-sans text-foreground">Phone</h2>
                <p className="mt-2 text-muted-foreground">{CONTACT.phone}</p>
              </div>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 py-6">
              <Mail className="mt-1 size-5 text-primary" aria-hidden />
              <div>
                <h2 className="eyebrow font-sans text-foreground">Email</h2>
                <p className="mt-2 text-muted-foreground">{CONTACT.email}</p>
              </div>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 py-6">
              <Clock className="mt-1 size-5 text-primary" aria-hidden />
              <div className="min-w-0">
                <h2 className="eyebrow font-sans text-foreground">Opening hours</h2>
                <dl className="mt-2 space-y-1 text-muted-foreground">
                  {CONTACT.hours.map((h) => (
                    <div key={h.days} className="flex flex-wrap justify-between gap-x-6">
                      <dt>{h.days}</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          </ul>

          <p className="mt-4 text-xs text-muted-foreground">
            Details shown in [brackets] are placeholders to be replaced with the store's confirmed
            information.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a
              href={whatsappLink("Hello GRACE, I would like to know more about your collection.")}
              target="_blank"
              rel="noreferrer"
              className={btnPrimary}
            >
              <MessageCircle className="size-4" aria-hidden />
              Chat on WhatsApp
            </a>
            <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer" className={btnOutline}>
              <Instagram className="size-4" aria-hidden />
              @{CONTACT.instagramHandle}
            </a>
          </div>
        </div>

        {/* Map placeholder: swap this block for an embedded map once the address is confirmed. */}
        <div
          className="relative grid min-h-[22rem] place-items-center overflow-hidden border border-border bg-secondary lg:min-h-[32rem]"
          role="img"
          aria-label="Map placeholder for the store location"
        >
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
              backgroundSize: "3rem 3rem",
            }}
          />
          <div className="absolute left-0 top-1/3 h-3 w-full -rotate-6 bg-card" />
          <div className="absolute left-2/3 top-0 h-full w-3 rotate-12 bg-card" />
          <div className="relative mx-6 bg-background px-8 py-7 text-center shadow-(--shadow-lift)">
            <MapPin className="mx-auto size-8 text-primary" aria-hidden />
            <p className="mt-3 font-display text-2xl">GRACE Men's Wear</p>
            <p className="mt-1 text-sm text-muted-foreground">[Map location to be added]</p>
          </div>
        </div>
      </div>
    </>
  );
}
