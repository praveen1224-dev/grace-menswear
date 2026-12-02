import { Link } from "@tanstack/react-router";
import { Eye, Heart, ShoppingBag } from "lucide-react";

import { needsSize } from "@/data/cart";
import { discountPercent, formatINR, type Product } from "@/data/products";
import { useShop } from "@/store/shop";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { toggleWishlist, isWished, setQuickViewId, addToCart } = useShop();
  const wished = isWished(product.id);
  const off = discountPercent(product);
  const soldOut = product.stock === "out";
  const image = product.images[0] ?? "";

  const quickAdd = () => {
    if (needsSize(product)) setQuickViewId(product.id);
    else addToCart(product, null, product.colors[0]?.name ?? "", 1);
  };

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative overflow-hidden bg-secondary">
        <Link
          to="/product/$id"
          params={{ id: product.id }}
          className="block aspect-[4/5]"
          aria-label={product.name}
        >
          <img
            src={image}
            alt={product.name}
            width={1000}
            height={1250}
            loading={priority ? "eager" : "lazy"}
            className={`size-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05] ${
              soldOut ? "opacity-60" : ""
            }`}
          />
        </Link>

        <div className="pointer-events-none absolute left-0 top-3 flex flex-col items-start gap-1.5">
          {soldOut ? (
            <span className="bg-foreground px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-background">
              Sold out
            </span>
          ) : null}
          {product.isNew ? (
            <span className="bg-background px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-foreground">
              New
            </span>
          ) : null}
          {product.isBestseller && !product.isNew ? (
            <span className="bg-ink px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-ink-foreground">
              Bestseller
            </span>
          ) : null}
          {off > 0 ? (
            <span className="bg-primary px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-primary-foreground">
              −{off}%
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={wished}
          className="absolute right-2 top-2 grid size-10 place-items-center rounded-full bg-background/90 text-foreground transition-transform duration-300 hover:scale-110 active:scale-90"
        >
          <Heart className={`size-[1.1rem] ${wished ? "fill-primary text-primary" : ""}`} />
        </button>

        <div className="absolute bottom-2 right-2 flex gap-2">
          <button
            type="button"
            onClick={() => setQuickViewId(product.id)}
            aria-label={`Quick view ${product.name}`}
            className="grid size-10 place-items-center bg-background/95 text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            <Eye className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={quickAdd}
            disabled={soldOut}
            aria-label={`Add ${product.name} to bag`}
            className="grid size-10 place-items-center bg-primary text-primary-foreground transition-colors hover:bg-foreground disabled:opacity-50"
          >
            <ShoppingBag className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-3.5">
        <p className="text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
          {product.category}
        </p>
        <h3 className="mt-1.5 font-sans text-[0.95rem] font-normal leading-snug tracking-normal">
          <Link to="/product/$id" params={{ id: product.id }} className="link-underline">
            {product.name}
          </Link>
        </h3>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-base font-medium">{formatINR(product.price)}</span>
          {product.originalPrice !== undefined ? (
            <span className="text-sm text-muted-foreground line-through">
              {formatINR(product.originalPrice)}
            </span>
          ) : null}
        </div>
        <p className="mt-1.5 text-xs tracking-wide text-muted-foreground">
          {product.sizes.join(" · ")}
        </p>
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
