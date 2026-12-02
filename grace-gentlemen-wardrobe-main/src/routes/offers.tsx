import { createFileRoute, Link } from "@tanstack/react-router";

import { pageMeta } from "@/components/site/meta";
import { OffersShowcase } from "@/components/site/OffersShowcase";
import { ProductGrid } from "@/components/site/ProductCard";
import { PageIntro, SectionHeading } from "@/components/site/SectionHeading";
import { btnOutline } from "@/components/site/ui";
import { sortProducts } from "@/data/catalog";
import { PRODUCTS } from "@/data/products";

export const Route = createFileRoute("/offers")({
  head: () => ({
    meta: pageMeta(
      "Offers",
      "Sample opening offers and discounted styles at GRACE Men's Wear: shirts, pants and T-shirts.",
    ),
  }),
  component: OffersPage,
});

const DISCOUNTED = sortProducts(
  PRODUCTS.filter((p) => p.originalPrice !== undefined),
  "discount",
).slice(0, 12);

function OffersPage() {
  return (
    <>
      <PageIntro eyebrow="Save more" title="Offers">
        Opening celebration deals in store, plus marked-down styles across the collection.
      </PageIntro>
      <OffersShowcase heading={false} />
      <section className="shell py-14 lg:py-20">
        <SectionHeading
          eyebrow="Marked down"
          title={
            <>
              Biggest <em>discounts</em>
            </>
          }
        />
        <div className="mt-10">
          <ProductGrid products={DISCOUNTED} />
        </div>
        <div className="mt-12 text-center">
          <Link to="/shop" search={{ sale: true, sort: "discount" }} className={btnOutline}>
            See all discounted styles
          </Link>
        </div>
      </section>
    </>
  );
}
