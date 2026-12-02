import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, X } from "lucide-react";
import { useState } from "react";

import { pageMeta } from "@/components/site/meta";
import { PageIntro } from "@/components/site/SectionHeading";
import { btnDark, btnPrimary } from "@/components/site/ui";
import { needsSize } from "@/data/cart";
import { formatINR, getProduct, type Product } from "@/data/products";
import { useShop } from "@/store/shop";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: pageMeta("Your Wishlist", "The GRACE styles you have saved for later."),
  }),
  component: WishlistPage,
});

function WishlistItem({ product }: { product: Product }) {
  const { addToCart, removeFromWishlist } = useShop();
  const [size, setSize] = useState<string | null>(null);
  const [error, setError] = useState("");
  const sized = needsSize(product);
  const soldOut = product.stock === "out";

  const move = () => {
    if (sized && !size) {
      setError("Select a size to move this to your bag.");
      return;
    }
    if (addToCart(product, size, product.colors[0]?.name ?? "", 1, { openCart: false })) {
      removeFromWishlist(product.id);
    }
  };

  return (
    <li className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-b border-border py-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
      <Link to="/product/$id" params={{ id: product.id }} className="block bg-secondary">
        <img
          src={product.images[0] ?? ""}
          alt={product.name}
          width={300}
          height={375}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover"
        />
      </Link>
      <div className="flex min-w-0 flex-col">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
          <div className="min-w-0">
            <p className="text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
              {product.category}
            </p>
            <h2 className="mt-1 font-sans text-base font-normal tracking-normal sm:text-lg">
              <Link to="/product/$id" params={{ id: product.id }} className="link-underline">
                {product.name}
              </Link>
            </h2>
            <p className="mt-1.5 flex flex-wrap items-baseline gap-2">
              <span className="font-medium">{formatINR(product.price)}</span>
              {product.originalPrice !== undefined ? (
                <span className="text-sm text-muted-foreground line-through">
                  {formatINR(product.originalPrice)}
                </span>
              ) : null}
            </p>
          </div>
          <button
            type="button"
            onClick={() => removeFromWishlist(product.id)}
            aria-label={`Remove ${product.name} from wishlist`}
            className="-mr-2 -mt-2 grid size-10 place-items-center text-muted-foreground hover:text-primary"
          >
            <X className="size-4" />
          </button>
        </div>

        {sized && !soldOut ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-label={`Size ${s} for ${product.name}`}
                aria-pressed={s === size}
                onClick={() => {
                  setSize(s);
                  setError("");
                }}
                className={`h-10 min-w-10 border px-2 text-xs transition-colors ${
                  s === size
                    ? "border-foreground bg-foreground text-background"
                    : "border-border hover:border-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        ) : null}
        {error ? (
          <p role="alert" className="mt-2 text-sm text-destructive">
            {error}
          </p>
        ) : null}

        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={move}
            disabled={soldOut}
            className={`${btnDark} h-11 w-full sm:w-auto`}
          >
            {soldOut ? "Sold out" : "Move to bag"}
          </button>
        </div>
      </div>
    </li>
  );
}

function WishlistPage() {
  const { wishlist, hydrated } = useShop();
  const products = wishlist.map(getProduct).filter((p): p is Product => p !== undefined);

  return (
    <>
      <PageIntro eyebrow="Saved for later" title="Wishlist">
        {products.length > 0
          ? `${products.length} saved ${products.length === 1 ? "style" : "styles"}. Pick a size and move them to your bag when you're ready.`
          : "Tap the heart on any product to keep it here."}
      </PageIntro>
      <div className="shell py-8 lg:py-12">
        {!hydrated ? (
          <div className="h-64" aria-hidden />
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Heart className="size-10 text-muted-foreground" strokeWidth={1.2} aria-hidden />
            <p className="mt-5 font-display text-3xl">Nothing saved yet</p>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              Browse the collection and save the pieces you love.
            </p>
            <Link to="/shop" className={`${btnPrimary} mt-7`}>
              Explore collection
            </Link>
          </div>
        ) : (
          <ul className="mx-auto max-w-3xl border-t border-border">
            {products.map((p) => (
              <WishlistItem key={p.id} product={p} />
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
