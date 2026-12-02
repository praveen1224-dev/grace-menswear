import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useState } from "react";

import { pageMeta } from "@/components/site/meta";
import { ProductGrid } from "@/components/site/ProductCard";
import { PriceBlock, PurchasePanel } from "@/components/site/PurchasePanel";
import { SectionHeading } from "@/components/site/SectionHeading";
import { btnDark } from "@/components/site/ui";
import { getProduct, GROUPS, relatedProducts } from "@/data/products";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? pageMeta(loaderData.product.name, loaderData.product.description)
      : [...pageMeta("Product", "GRACE Men's Wear product"), { name: "robots", content: "noindex" }],
  }),
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductNotFound,
});

function ProductNotFound() {
  return (
    <div className="shell py-24 text-center">
      <p className="eyebrow text-primary">Not found</p>
      <h1 className="mt-3 text-4xl sm:text-5xl">We couldn't find that product</h1>
      <p className="mx-auto mt-4 max-w-md text-muted-foreground">
        It may have been removed from the catalogue. Browse the full collection instead.
      </p>
      <Link to="/shop" className={`${btnDark} mt-8`}>
        Back to shop
      </Link>
    </div>
  );
}

// One studio photo per sample product: the gallery shows it full, then two close crops.
const VIEWS = [
  { label: "Full view", scale: 1, origin: "50% 50%" },
  { label: "Close-up", scale: 1.9, origin: "50% 26%" },
  { label: "Fabric detail", scale: 2.6, origin: "42% 55%" },
];

function Gallery({ src, name }: { src: string; name: string }) {
  const [active, setActive] = useState(0);
  const view = VIEWS[active] ?? VIEWS[0]!;
  return (
    <div className="grid items-start gap-3 self-start sm:grid-cols-[5rem_minmax(0,1fr)] lg:sticky lg:top-28">
      <div className="relative overflow-hidden bg-secondary sm:order-2">
        <img
          src={src}
          alt={`${name} – ${view.label.toLowerCase()}`}
          width={1000}
          height={1250}
          fetchPriority="high"
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out"
          style={{ transform: `scale(${view.scale})`, transformOrigin: view.origin }}
        />
        <span className="absolute bottom-3 left-3 bg-background/90 px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.2em]">
          {view.label}
        </span>
      </div>
      <div className="flex gap-3 sm:order-1 sm:flex-col">
        {VIEWS.map((v, i) => (
          <button
            key={v.label}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show ${v.label.toLowerCase()}`}
            aria-pressed={i === active}
            className={`w-20 shrink-0 overflow-hidden border bg-secondary transition-colors sm:w-full ${
              i === active ? "border-foreground" : "border-transparent hover:border-border"
            }`}
          >
            <img
              src={src}
              alt=""
              width={160}
              height={200}
              className="aspect-[4/5] w-full object-cover"
              style={{ transform: `scale(${v.scale})`, transformOrigin: v.origin }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function ProductPage() {
  const { product } = Route.useLoaderData();
  const group = GROUPS.find((g) => g.id === product.group);
  const related = relatedProducts(product, 4);

  return (
    <>
      <div className="shell py-6 lg:py-10">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link to="/" className="hover:text-foreground">
                Home
              </Link>
            </li>
            <ChevronRight className="size-3" aria-hidden />
            <li>
              <Link to="/shop" className="hover:text-foreground">
                Shop
              </Link>
            </li>
            {group ? (
              <>
                <ChevronRight className="size-3" aria-hidden />
                <li>
                  <Link to="/shop" search={{ group: group.id }} className="hover:text-foreground">
                    {group.label}
                  </Link>
                </li>
              </>
            ) : null}
            <ChevronRight className="size-3" aria-hidden />
            <li className="min-w-0 truncate text-foreground">{product.name}</li>
          </ol>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <Gallery key={product.id} src={product.images[0] ?? ""} name={product.name} />

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="eyebrow text-primary">{product.category}</p>
              {product.isNew ? (
                <span className="border border-foreground px-2 py-0.5 text-[0.6rem] uppercase tracking-[0.2em]">
                  New
                </span>
              ) : null}
              {product.isBestseller ? (
                <span className="bg-ink px-2 py-0.5 text-[0.6rem] uppercase tracking-[0.2em] text-ink-foreground">
                  Bestseller
                </span>
              ) : null}
            </div>
            <h1 className="mt-3 text-3xl leading-[1.08] sm:text-4xl lg:text-5xl">{product.name}</h1>
            <p className="mt-2 text-xs text-muted-foreground">Style code {product.id}</p>

            <div className="mt-5">
              <PriceBlock product={product} large />
              <p className="mt-1.5 text-xs text-muted-foreground">
                Sample demo price · inclusive of all taxes
              </p>
            </div>

            <div className="mt-7 border-t border-border pt-7">
              <PurchasePanel key={product.id} product={product} />
            </div>

            <dl className="mt-9 divide-y divide-border border-y border-border text-sm">
              <div className="py-5">
                <dt className="eyebrow text-foreground">Description</dt>
                <dd className="mt-3 leading-relaxed text-muted-foreground">{product.description}</dd>
              </div>
              <div className="py-5">
                <dt className="eyebrow text-foreground">Material &amp; fit</dt>
                <dd className="mt-3 leading-relaxed text-muted-foreground">{product.material}</dd>
              </div>
              <div className="py-5">
                <dt className="eyebrow text-foreground">Care</dt>
                <dd className="mt-3 leading-relaxed text-muted-foreground">
                  {product.sizeKind === "none"
                    ? "Wipe clean with a soft dry cloth. Keep away from moisture."
                    : "Gentle machine wash cold with similar colours. Do not bleach. Dry in shade."}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <section className="shell border-t border-border py-14 lg:py-20">
        <SectionHeading
          eyebrow="Complete the look"
          title={
            <>
              You may <em>also like</em>
            </>
          }
        />
        <div className="mt-10">
          <ProductGrid products={related} />
        </div>
      </section>
    </>
  );
}
