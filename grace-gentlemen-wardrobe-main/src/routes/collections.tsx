import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { pageMeta } from "@/components/site/meta";
import { Reveal } from "@/components/site/Reveal";
import { PageIntro } from "@/components/site/SectionHeading";
import { btnDark } from "@/components/site/ui";
import { GROUPS, PRODUCTS } from "@/data/products";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: pageMeta(
      "Collections",
      "Explore GRACE collections: casual and formal shirts, T-shirts, jeans, trousers, traditional wear and accessories.",
    ),
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <>
      <PageIntro eyebrow="Seven ways to dress" title="Collections">
        From weekday formals to festive kurtas — explore each part of the GRACE wardrobe.
      </PageIntro>

      <div className="shell space-y-16 py-12 lg:space-y-28 lg:py-20">
        {GROUPS.map((g, i) => {
          const items = PRODUCTS.filter((p) => p.group === g.id);
          const flip = i % 2 === 1;
          return (
            <Reveal key={g.id}>
              <section className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
                <Link
                  to="/shop"
                  search={{ group: g.id }}
                  className={`group relative block overflow-hidden bg-secondary ${flip ? "lg:order-2" : ""}`}
                  aria-label={`Shop ${g.label}`}
                >
                  <img
                    src={g.image}
                    alt={g.label}
                    width={1000}
                    height={1333}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="aspect-[4/5] w-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] sm:aspect-[4/3] lg:aspect-[4/5]"
                  />
                  <span className="absolute left-4 top-4 bg-background px-3 py-1.5 font-display text-lg italic">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Link>

                <div>
                  <p className="eyebrow text-primary">{items.length} styles</p>
                  <h2 className="mt-3 text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">{g.label}</h2>
                  <p className="mt-4 max-w-md text-base text-muted-foreground sm:text-lg">{g.blurb}</p>

                  {g.categories.length > 1 ? (
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {g.categories.map((c) => (
                        <li key={c}>
                          <Link
                            to="/shop"
                            search={{ group: g.id, category: c }}
                            className="inline-flex h-11 items-center border border-border px-4 text-sm transition-colors hover:border-foreground"
                          >
                            {c}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <ul className="mt-7 grid max-w-md grid-cols-3 gap-3">
                    {items.slice(0, 3).map((p) => (
                      <li key={p.id}>
                        <Link
                          to="/product/$id"
                          params={{ id: p.id }}
                          className="block overflow-hidden bg-secondary"
                          aria-label={p.name}
                        >
                          <img
                            src={p.images[0] ?? ""}
                            alt={p.name}
                            width={300}
                            height={375}
                            loading="lazy"
                            className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <Link to="/shop" search={{ group: g.id }} className={`${btnDark} mt-8`}>
                    Shop {g.label} <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
