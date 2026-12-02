import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import logo from "@/assets/grace-logo.png.asset.json";
import { OffersShowcase } from "@/components/site/OffersShowcase";
import { ProductCard, ProductGrid } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { btnDark, btnLight, btnOnInk, btnPrimary } from "@/components/site/ui";
import { pageMeta } from "@/components/site/meta";
import { sortProducts } from "@/data/catalog";
import { img } from "@/data/images";
import { GROUPS, PRODUCTS } from "@/data/products";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "Style That Defines You",
      "Shop premium men's shirts, T-shirts, jeans, trousers, traditional wear and accessories at GRACE Men's Wear.",
    ),
  }),
  component: Index,
});

const NEW_ARRIVALS = sortProducts(
  PRODUCTS.filter((p) => p.isNew),
  "newest",
).slice(0, 8);
const BEST_SELLERS = sortProducts(
  PRODUCTS.filter((p) => p.isBestseller),
  "popular",
).slice(0, 8);

const viewAll = "inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] link-underline pb-1";

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-secondary">
      <div className="animate-hero-reveal absolute inset-0 -z-20">
        <picture>
          <source media="(min-width: 1024px)" srcSet={img.hero} />
          <img
            src={img["hero-m"]}
            alt="A man in a charcoal overshirt and tailored trousers from the GRACE collection"
            fetchPriority="high"
            width={1600}
            height={1067}
            className="size-full object-cover object-top lg:object-right-top"
          />
        </picture>
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/45 to-transparent lg:hidden" />

      <div className="shell flex min-h-[calc(100svh-6.25rem)] flex-col justify-end pb-10 pt-72 text-ink-foreground sm:pb-14 lg:min-h-[44rem] lg:justify-center lg:py-24 lg:text-foreground">
        <div className="max-w-xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <p className="eyebrow text-ink-foreground/80 lg:text-primary">
            GRACE · Men's Wear &amp; Accessories
          </p>
          <h1 className="mt-5 text-[2.9rem] uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-6xl xl:text-7xl 2xl:text-8xl">
            Style that <em className="normal-case lg:text-primary">defines</em> you.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink-foreground/85 sm:text-lg lg:text-muted-foreground">
            Sharp shirts, easy denims, tailored trousers and festive classics — menswear chosen
            for the way you live, work and celebrate.
          </p>
          <div className="mt-8 grid gap-3 sm:flex">
            <Link to="/shop" className={btnPrimary}>
              Explore collection
            </Link>
            {/* Light outline over the photo on phones, dark outline on the ivory wall on desktop. */}
            <Link
              to="/offers"
              className="inline-flex h-12 items-center justify-center border border-ink-foreground/70 px-7 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-ink-foreground transition-colors duration-300 hover:bg-ink-foreground hover:text-ink lg:border-foreground lg:text-foreground lg:hover:bg-foreground lg:hover:text-background"
            >
              Discover offers
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="shell py-16 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Shop by category"
          title={
            <>
              The <em>wardrobe</em>, sorted.
            </>
          }
          action={
            <Link to="/collections" className={viewAll}>
              All collections <ArrowRight className="size-4" aria-hidden />
            </Link>
          }
        />
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {GROUPS.map((g, i) => {
          const layout =
            i === 0
              ? "col-span-2 aspect-[4/5] sm:aspect-[16/11] lg:row-span-2 lg:aspect-auto"
              : i >= 5
                ? "aspect-[3/4] lg:col-span-2 lg:aspect-[16/9]"
                : "aspect-[3/4]";
          return (
            <Reveal key={g.id} delay={(i % 4) * 0.06} className={layout}>
              <Link
                to="/shop"
                search={{ group: g.id }}
                className="group relative block size-full overflow-hidden bg-secondary"
              >
                <img
                  src={g.image}
                  alt={g.label}
                  width={1000}
                  height={1333}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-ink-foreground sm:p-6">
                  <span className="min-w-0">
                    <span className="block font-display text-xl leading-tight sm:text-3xl">
                      {g.label}
                    </span>
                    <span className="mt-1 hidden text-sm text-ink-foreground/75 sm:block">
                      {g.blurb}
                    </span>
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center border border-ink-foreground/50 transition-colors duration-300 group-hover:bg-ink-foreground group-hover:text-ink">
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function NewArrivals() {
  return (
    <section className="border-y border-border bg-card py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Just in"
            title={
              <>
                New <em>arrivals</em>
              </>
            }
            action={
              <Link to="/new-arrivals" className={viewAll}>
                View all new <ArrowRight className="size-4" aria-hidden />
              </Link>
            }
          />
        </Reveal>
      </div>
      {/* Phones swipe sideways through the rail; larger screens get a grid. */}
      <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 sm:px-6 md:hidden">
        {NEW_ARRIVALS.map((p) => (
          <div key={p.id} className="w-[62vw] max-w-[17rem] shrink-0 snap-start">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
      <div className="shell mt-10 hidden md:block">
        <Reveal>
          <ProductGrid products={NEW_ARRIVALS} />
        </Reveal>
      </div>
    </section>
  );
}

function BestSellers() {
  return (
    <section className="shell py-16 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Customer favourites"
          title={
            <>
              Best <em>sellers</em>
            </>
          }
          action={
            <Link to="/shop" search={{ tag: "best" }} className={viewAll}>
              Shop best sellers <ArrowRight className="size-4" aria-hidden />
            </Link>
          }
        />
      </Reveal>
      <Reveal className="mt-10">
        <ProductGrid products={BEST_SELLERS} />
      </Reveal>
    </section>
  );
}

function BrandIntro() {
  return (
    <section className="bg-secondary">
      <div className="shell grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-24">
        <Reveal className="relative">
          <img
            src={img.about}
            alt="Shirts on display inside a menswear boutique"
            width={1000}
            height={1250}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
          />
          <img
            src={logo.url}
            alt="GRACE Men's Wear logo"
            width={220}
            height={220}
            loading="lazy"
            className="absolute -bottom-8 right-5 size-28 rounded-full shadow-(--shadow-lift) sm:size-36 lg:-right-10"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow text-primary">About GRACE</p>
          <h2 className="mt-3 text-4xl leading-[1.05] sm:text-5xl">
            Dressing the modern man, <em>gracefully.</em>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            GRACE brings together everything a man's wardrobe needs under one roof — everyday
            shirts and tees, dependable denims, sharp formals, festive traditional wear and the
            accessories that complete them.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Every piece is picked for fit, fabric and value, so looking good never feels
            complicated.
          </p>
          <Link to="/about" className={`${btnDark} mt-8`}>
            Our story
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Campaign() {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={img.campaign}
        alt="Two men walking through a courtyard in GRACE shirts and trousers"
        width={1600}
        height={900}
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/45" />
      <div className="shell flex min-h-[32rem] flex-col items-center justify-center py-20 text-center text-ink-foreground lg:min-h-[40rem]">
        <Reveal>
          <p className="eyebrow">The festive season edit</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-4xl leading-[1.02] sm:text-6xl lg:text-7xl">
            Made for the moments <em>that matter.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-ink-foreground/85 sm:text-lg">
            Rich burgundies, soft ivories and easy linens — ready for every celebration.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/new-arrivals" className={btnLight}>
              Shop the edit
            </Link>
            <Link to="/shop" search={{ group: "traditional" }} className={btnOnInk}>
              Traditional wear
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <Categories />
      <NewArrivals />
      <OffersShowcase />
      <BestSellers />
      <BrandIntro />
      <Campaign />
    </>
  );
}
