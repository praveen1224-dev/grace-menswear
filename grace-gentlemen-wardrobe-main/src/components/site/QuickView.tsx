import { Link } from "@tanstack/react-router";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { getProduct } from "@/data/products";
import { useShop } from "@/store/shop";

import { PriceBlock, PurchasePanel } from "./PurchasePanel";

export function QuickView() {
  const { quickViewId, setQuickViewId } = useShop();
  const product = quickViewId ? getProduct(quickViewId) : undefined;

  return (
    <Dialog open={product !== undefined} onOpenChange={(open) => !open && setQuickViewId(null)}>
      <DialogContent className="max-h-[92dvh] max-w-4xl gap-0 overflow-y-auto p-0">
        {product ? (
          <div className="grid md:grid-cols-2">
            <div className="bg-secondary">
              <img
                src={product.images[0] ?? ""}
                alt={product.name}
                width={1000}
                height={1250}
                className="aspect-[4/3] size-full object-cover object-top md:aspect-[4/5]"
              />
            </div>
            <div className="space-y-6 p-5 sm:p-8">
              <div>
                <p className="eyebrow text-primary">{product.category}</p>
                <DialogTitle className="mt-2 font-display text-2xl font-medium leading-tight sm:text-3xl">
                  {product.name}
                </DialogTitle>
                <DialogDescription className="mt-3 text-sm leading-relaxed">
                  {product.description}
                </DialogDescription>
              </div>
              <PriceBlock product={product} />
              <PurchasePanel
                key={product.id}
                product={product}
                onAdded={() => setQuickViewId(null)}
              />
              <Link
                to="/product/$id"
                params={{ id: product.id }}
                onClick={() => setQuickViewId(null)}
                className="inline-block text-xs uppercase tracking-[0.2em] underline underline-offset-4 hover:text-primary"
              >
                View full details
              </Link>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
