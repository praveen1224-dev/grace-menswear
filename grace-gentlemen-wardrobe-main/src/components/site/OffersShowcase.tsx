import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { img } from "@/data/images";
import { formatINR } from "@/data/products";
import { OFFER_DISCLAIMER, OFFERS } from "@/data/site";

import { Reveal } from "./Reveal";

export function OffersShowcase({ heading = true }: { heading?: boolean }) {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="shell grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16 lg:py-24">
        <Reveal className="relative">
          <img
            src={img.offers}
            alt="Folded shirts in ivory, grey, charcoal and burgundy"
            width={1000}
            height={1000}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover lg:aspect-square"
          />
          <div className="absolute -bottom-5 right-4 bg-primary px-5 py-4 text-primary-foreground sm:right-8">
            <p className="eyebrow">In store</p>
            <p className="mt-1 font-display text-2xl italic">Opening offers</p>
          </div>
        </Reveal>

        <div>
          {heading ? (
            <Reveal>
              <p className="eyebrow text-ember">The opening edit</p>
              <h2 className="mt-3 text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">
                More style, <em className="text-silver">less spend.</em>
              </h2>
            </Reveal>
          ) : null}

          <ul className="mt-8 border-t border-ink-foreground/20">
            {OFFERS.map((offer, i) => (
              <li key={offer.id} className="border-b border-ink-foreground/20">
                <Reveal delay={i * 0.1}>
                  <Link
                    to="/shop"
                    search={{ group: offer.group }}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-6 sm:py-7"
                  >
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-baseline gap-x-3 font-display leading-none">
                        <span className="text-5xl italic text-silver sm:text-6xl">
                          {offer.quantity}
                        </span>
                        <span className="text-3xl sm:text-4xl">{offer.item}</span>
                      </p>
                      <p className="mt-2 text-sm text-ink-muted">{offer.note}</p>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-6">
                      <p className="font-display text-4xl leading-none transition-colors duration-300 group-hover:text-ember sm:text-6xl">
                        {formatINR(offer.price)}
                      </p>
                      <ArrowUpRight
                        className="size-6 text-ink-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink-foreground"
                        aria-hidden
                      />
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-xl text-xs leading-relaxed text-ink-muted">{OFFER_DISCLAIMER}</p>
        </div>
      </div>
    </section>
  );
}
