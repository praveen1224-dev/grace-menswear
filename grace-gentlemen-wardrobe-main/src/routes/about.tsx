import { createFileRoute, Link } from "@tanstack/react-router";

import logo from "@/assets/grace-logo.png.asset.json";
import { pageMeta } from "@/components/site/meta";
import { Reveal } from "@/components/site/Reveal";
import { btnLight, btnOnInk } from "@/components/site/ui";
import { img } from "@/data/images";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta(
      "About GRACE",
      "GRACE is a men's wear and accessories store for the modern Indian man: quality fabrics, confident fits and honest value.",
    ),
  }),
  component: AboutPage,
});

const VALUES = [
  {
    no: "01",
    title: "Fit comes first",
    text: "From slim formals to relaxed oversized cuts, every style is offered across sizes S to 3XL so each customer finds his fit.",
  },
  {
    no: "02",
    title: "Fabric you can feel",
    text: "Breathable cottons, soft linens and dependable denims chosen for our climate and for everyday comfort.",
  },
  {
    no: "03",
    title: "Value without compromise",
    text: "Well-made menswear at prices that make it easy to refresh a wardrobe for work, weekends and festivals.",
  },
];

function AboutPage() {
  return (
    <>
      <section className="bg-ink text-ink-foreground">
        <div className="shell grid gap-10 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-24">
          <div>
            <p className="eyebrow text-ember">Our story</p>
            <h1 className="mt-4 text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">
              Confidence, <em className="text-silver">worn well.</em>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              GRACE – Men's Wear &amp; Accessories is built on a simple belief: when a man is
              dressed well, he carries himself differently. We bring that feeling to every customer
              who walks in.
            </p>
          </div>
          <img
            src={logo.url}
            alt="GRACE Men's Wear logo"
            width={468}
            height={468}
            className="mx-auto w-56 rounded-full sm:w-72 lg:w-full lg:max-w-sm"
          />
        </div>
      </section>

      <section className="shell grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-24">
        <Reveal>
          <img
            src={img.about}
            alt="Shirts on display inside a menswear boutique"
            width={1000}
            height={1250}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow text-primary">The store</p>
          <h2 className="mt-3 text-4xl leading-[1.05] sm:text-5xl">
            One destination for the <em>complete wardrobe.</em>
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Casual and formal shirts, polos and tees, jeans, trousers and chinos, kurtas and
              veshtis, belts, wallets and watches — GRACE gathers it all in one place so dressing
              for any occasion is simple.
            </p>
            <p>
              Our logo says it best: a tailored suit held within the letter G. Classic menswear at
              the heart, with a bold streak of red for the man who likes to stand out.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-border bg-card">
        <div className="shell grid gap-10 py-16 md:grid-cols-3 lg:py-20">
          {VALUES.map((v, i) => (
            <Reveal key={v.no} delay={i * 0.1}>
              <p className="font-display text-5xl italic text-primary">{v.no}</p>
              <h3 className="mt-4 text-2xl">{v.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden">
        <img
          src={img.campaign}
          alt="Two men walking through a courtyard in GRACE shirts and trousers"
          width={1600}
          height={900}
          loading="lazy"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-ink/55" />
        <div className="shell py-20 text-center text-ink-foreground lg:py-28">
          <h2 className="mx-auto max-w-2xl text-4xl leading-[1.05] sm:text-5xl">
            Come in, try it on, <em>walk out sharper.</em>
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/shop" className={btnLight}>
              Explore collection
            </Link>
            <Link to="/contact" className={btnOnInk}>
              Visit the store
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
