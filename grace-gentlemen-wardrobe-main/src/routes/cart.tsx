import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, ShoppingBag } from "lucide-react";

import { CartLineRow, CartSummaryRows } from "@/components/site/CartLineRow";
import { pageMeta } from "@/components/site/meta";
import { PageIntro } from "@/components/site/SectionHeading";
import { btnOutline, btnPrimary } from "@/components/site/ui";
import { lineKey } from "@/data/cart";
import { formatINR, getProduct } from "@/data/products";
import { whatsappLink } from "@/data/site";
import { useShop } from "@/store/shop";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: pageMeta("Your Bag", "Review the GRACE styles in your shopping bag."),
  }),
  component: CartPage,
});

function CartPage() {
  const { cart, totals, hydrated } = useShop();

  const message = [
    "Hello GRACE, I would like to enquire about these items:",
    ...cart.map((l) => {
      const p = getProduct(l.productId);
      return p ? `• ${p.name} (${p.id}) – Size ${l.size}, ${l.color} × ${l.qty}` : "";
    }),
    `Estimated total: ${formatINR(totals.subtotal)}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <>
      <PageIntro eyebrow="Shopping bag" title="Your bag">
        {totals.itemCount > 0
          ? `${totals.itemCount} ${totals.itemCount === 1 ? "item" : "items"} ready for review.`
          : "Your bag is waiting to be filled."}
      </PageIntro>

      <div className="shell py-8 lg:py-12">
        {!hydrated ? (
          <div className="h-64" aria-hidden />
        ) : cart.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <ShoppingBag className="size-10 text-muted-foreground" strokeWidth={1.2} aria-hidden />
            <p className="mt-5 font-display text-3xl">Your bag is empty</p>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              Explore the collection and add the pieces you like.
            </p>
            <Link to="/shop" className={`${btnPrimary} mt-7`}>
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
            <ul className="divide-y divide-border border-y border-border">
              {cart.map((line) => (
                <CartLineRow key={lineKey(line)} line={line} />
              ))}
            </ul>

            <aside className="h-fit bg-secondary p-6 lg:sticky lg:top-28" aria-label="Order summary">
              <h2 className="text-2xl">Summary</h2>
              <div className="mt-5">
                <CartSummaryRows />
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Sample demo prices. Online payment is not part of this demo — send your bag to the
                store on WhatsApp to check availability.
              </p>
              <div className="mt-6 grid gap-3">
                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noreferrer"
                  className={btnPrimary}
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Enquire on WhatsApp
                </a>
                <Link to="/shop" className={btnOutline}>
                  Continue shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
