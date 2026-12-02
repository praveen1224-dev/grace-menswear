import { createFileRoute } from "@tanstack/react-router";

import { pageMeta } from "@/components/site/meta";
import { ProductGrid } from "@/components/site/ProductCard";
import { PageIntro } from "@/components/site/SectionHeading";
import { sortProducts } from "@/data/catalog";
import { PRODUCTS } from "@/data/products";

export const Route = createFileRoute("/new-arrivals")({
  head: () => ({
    meta: pageMeta(
      "New Arrivals",
      "The latest shirts, tees, denims, kurtas and accessories to land at GRACE Men's Wear.",
    ),
  }),
  component: NewArrivalsPage,
});

const ITEMS = sortProducts(
  PRODUCTS.filter((p) => p.isNew),
  "newest",
);

function NewArrivalsPage() {
  return (
    <>
      <PageIntro eyebrow="Just in" title="New arrivals">
        Fresh styles for the season — {ITEMS.length} new pieces, newest first.
      </PageIntro>
      <div className="shell py-10 lg:py-14">
        <ProductGrid products={ITEMS} />
      </div>
    </>
  );
}
