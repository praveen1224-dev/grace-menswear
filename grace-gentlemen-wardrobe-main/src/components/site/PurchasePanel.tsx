import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";

import { MAX_QTY, needsSize } from "@/data/cart";
import { APPAREL_SIZES, discountPercent, formatINR, type Product } from "@/data/products";
import { useShop } from "@/store/shop";

import { guideFor, SizeGuide } from "./SizeGuide";
import { btnPrimary } from "./ui";

export function StockNote({ product }: { product: Product }) {
  const map = {
    in: { text: "In stock", dot: "bg-emerald-600" },
    low: { text: "Only a few left", dot: "bg-amber-500" },
    out: { text: "Out of stock", dot: "bg-destructive" },
  } as const;
  const s = map[product.stock];
  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      <span className={`size-2 rounded-full ${s.dot}`} aria-hidden />
      {s.text}
    </p>
  );
}

export function PriceBlock({ product, large = false }: { product: Product; large?: boolean }) {
  const off = discountPercent(product);
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className={`font-display font-medium ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
        {formatINR(product.price)}
      </span>
      {product.originalPrice !== undefined ? (
        <>
          <span className="text-base text-muted-foreground line-through">
            {formatINR(product.originalPrice)}
          </span>
          <span className="text-sm font-medium uppercase tracking-wider text-primary">
            {off}% off
          </span>
        </>
      ) : null}
    </div>
  );
}

/** Colour, size, quantity and the add-to-bag / wishlist actions for one product. */
export function PurchasePanel({ product, onAdded }: { product: Product; onAdded?: () => void }) {
  const { addToCart, toggleWishlist, isWished } = useShop();
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const sized = needsSize(product);
  const soldOut = product.stock === "out";
  const wished = isWished(product.id);

  const add = () => {
    if (sized && !size) {
      setError("Please select a size to continue.");
      return;
    }
    if (addToCart(product, size, color, qty)) {
      setError("");
      onAdded?.();
    }
  };

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Colour: <span className="text-foreground">{color}</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          {product.colors.map((c) => (
            <button
              key={c.name}
              type="button"
              aria-label={`Colour ${c.name}`}
              aria-pressed={c.name === color}
              onClick={() => setColor(c.name)}
              className={`grid size-11 place-items-center rounded-full border transition-colors ${
                c.name === color ? "border-foreground" : "border-transparent hover:border-border"
              }`}
            >
              <span
                className="size-8 rounded-full border border-border"
                style={{ backgroundColor: c.hex }}
              />
            </button>
          ))}
        </div>
      </div>

      {sized ? (
        <div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Size: <span className="text-foreground">{size ?? "Select"}</span>
            </p>
            <SizeGuide initial={guideFor(product)} />
          </div>
          <div className="mt-3 grid grid-cols-6 gap-2">
            {APPAREL_SIZES.map((s) => {
              const available = product.sizes.includes(s) && !soldOut;
              return (
                <button
                  key={s}
                  type="button"
                  disabled={!available}
                  aria-label={`Size ${s}`}
                  aria-pressed={s === size}
                  onClick={() => {
                    setSize(s);
                    setError("");
                  }}
                  className={`h-12 border text-sm font-medium transition-colors ${
                    s === size
                      ? "border-foreground bg-foreground text-background"
                      : available
                        ? "border-border hover:border-foreground"
                        : "border-border text-muted-foreground/50 line-through"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
          {error ? (
            <p role="alert" className="mt-3 text-sm font-medium text-destructive">
              {error}
            </p>
          ) : null}
        </div>
      ) : (
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Size: <span className="text-foreground">One Size</span>
        </p>
      )}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="flex h-12 items-center border border-border">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={qty <= 1}
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="grid size-12 place-items-center transition-colors hover:bg-secondary disabled:opacity-40"
          >
            <Minus className="size-4" />
          </button>
          <span className="w-10 text-center text-sm tabular-nums" aria-label="Quantity">
            {qty}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={qty >= MAX_QTY}
            onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
            className="grid size-12 place-items-center transition-colors hover:bg-secondary disabled:opacity-40"
          >
            <Plus className="size-4" />
          </button>
        </div>
        <StockNote product={product} />
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
        <button type="button" onClick={add} disabled={soldOut} className={btnPrimary}>
          <ShoppingBag className="size-4" aria-hidden />
          {soldOut ? "Sold out" : "Add to bag"}
        </button>
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          className="grid size-12 place-items-center border border-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          <Heart className={`size-5 ${wished ? "fill-primary text-primary" : ""}`} />
        </button>
      </div>
    </div>
  );
}
