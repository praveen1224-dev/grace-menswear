import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { lineKey } from "@/data/cart";
import { useShop } from "@/store/shop";

import { CartLineRow, CartSummaryRows } from "./CartLineRow";
import { btnOutline, btnPrimary } from "./ui";

export function CartDrawer() {
  const { cart, totals, cartOpen, setCartOpen } = useShop();
  const close = () => setCartOpen(false);

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex w-full max-w-md flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-5 py-5 text-left">
          <SheetTitle className="font-display text-2xl font-medium">
            Your bag{totals.itemCount > 0 ? ` (${totals.itemCount})` : ""}
          </SheetTitle>
          <SheetDescription className="sr-only">Items in your shopping bag</SheetDescription>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <ShoppingBag className="size-10 text-muted-foreground" strokeWidth={1.2} aria-hidden />
            <p className="font-display text-2xl">Your bag is empty</p>
            <p className="text-sm text-muted-foreground">
              Explore the collection and add the pieces you like.
            </p>
            <Link to="/shop" onClick={close} className={btnPrimary}>
              Start shopping
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {cart.map((line) => (
                <CartLineRow key={lineKey(line)} line={line} onNavigate={close} />
              ))}
            </ul>
            <div className="space-y-4 border-t border-border bg-secondary/60 px-5 py-5">
              <CartSummaryRows />
              <div className="grid gap-2.5">
                <Link to="/cart" onClick={close} className={btnPrimary}>
                  View bag
                </Link>
                <button type="button" onClick={close} className={btnOutline}>
                  Continue shopping
                </button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
