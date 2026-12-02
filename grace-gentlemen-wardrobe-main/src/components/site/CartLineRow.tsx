import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";

import { lineKey, MAX_QTY, type CartLine } from "@/data/cart";
import { formatINR, getProduct } from "@/data/products";
import { useShop } from "@/store/shop";

export function CartLineRow({ line, onNavigate }: { line: CartLine; onNavigate?: () => void }) {
  const { setQty, removeLine } = useShop();
  const product = getProduct(line.productId);
  if (!product) return null;
  const key = lineKey(line);

  return (
    <li className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 py-5">
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        {...(onNavigate ? { onClick: onNavigate } : {})}
        className="block bg-secondary"
      >
        <img
          src={product.images[0] ?? ""}
          alt={product.name}
          width={220}
          height={275}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover"
        />
      </Link>
      <div className="flex min-w-0 flex-col">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
          <div className="min-w-0">
            <p className="text-sm leading-snug">{product.name}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Size {line.size} · {line.color}
            </p>
          </div>
          <button
            type="button"
            onClick={() => removeLine(key)}
            aria-label={`Remove ${product.name}`}
            className="-mr-2 -mt-2 grid size-9 place-items-center text-muted-foreground transition-colors hover:text-primary"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <div className="flex h-9 items-center border border-border">
            <button
              type="button"
              aria-label={`Decrease quantity of ${product.name}`}
              onClick={() => setQty(key, line.qty - 1)}
              className="grid size-9 place-items-center transition-colors hover:bg-secondary"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="w-8 text-center text-sm tabular-nums">{line.qty}</span>
            <button
              type="button"
              aria-label={`Increase quantity of ${product.name}`}
              disabled={line.qty >= MAX_QTY}
              onClick={() => setQty(key, line.qty + 1)}
              className="grid size-9 place-items-center transition-colors hover:bg-secondary disabled:opacity-40"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">{formatINR(product.price * line.qty)}</p>
            {product.originalPrice !== undefined ? (
              <p className="text-xs text-muted-foreground line-through">
                {formatINR(product.originalPrice * line.qty)}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </li>
  );
}

export function CartSummaryRows() {
  const { totals } = useShop();
  return (
    <dl className="space-y-2.5 text-sm">
      <div className="flex justify-between">
        <dt className="text-muted-foreground">MRP total</dt>
        <dd className="tabular-nums">{formatINR(totals.mrpTotal)}</dd>
      </div>
      {totals.discount > 0 ? (
        <div className="flex justify-between text-primary">
          <dt>Discount</dt>
          <dd className="tabular-nums">−{formatINR(totals.discount)}</dd>
        </div>
      ) : null}
      <div className="flex justify-between border-t border-border pt-3 text-base font-medium">
        <dt>Estimated total</dt>
        <dd className="tabular-nums">{formatINR(totals.subtotal)}</dd>
      </div>
    </dl>
  );
}
