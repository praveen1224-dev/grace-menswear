import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";

import {
  addLine,
  cartTotals,
  checkAdd,
  lineKey,
  setLineQty,
  type CartLine,
  type CartTotals,
} from "@/data/cart";
import { getProduct, type Product } from "@/data/products";

// Demo persistence only: cart and wishlist live in this browser until a backend exists.
const STORAGE_KEY = "grace-shop-v1";

interface ShopContextValue {
  hydrated: boolean;
  cart: CartLine[];
  wishlist: string[];
  totals: CartTotals;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  quickViewId: string | null;
  setQuickViewId: (id: string | null) => void;
  addToCart: (
    product: Product,
    size: string | null,
    color: string,
    qty?: number,
    options?: { openCart?: boolean },
  ) => boolean;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (id: string) => void;
  isWished: (id: string) => boolean;
}

const ShopContext = createContext<ShopContextValue | null>(null);

function readStored(): { cart: CartLine[]; wishlist: string[] } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { cart: [], wishlist: [] };
    const data = JSON.parse(raw) as { cart?: unknown; wishlist?: unknown };
    const cart = Array.isArray(data.cart)
      ? (data.cart as CartLine[]).filter(
          (l) =>
            typeof l?.productId === "string" &&
            typeof l.size === "string" &&
            typeof l.color === "string" &&
            typeof l.qty === "number" &&
            getProduct(l.productId) !== undefined,
        )
      : [];
    const wishlist = Array.isArray(data.wishlist)
      ? (data.wishlist as unknown[]).filter(
          (id): id is string => typeof id === "string" && getProduct(id) !== undefined,
        )
      : [];
    return { cart, wishlist };
  } catch {
    return { cart: [], wishlist: [] };
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewId, setQuickViewId] = useState<string | null>(null);

  useEffect(() => {
    const stored = readStored();
    setCart(stored.cart);
    setWishlist(stored.wishlist);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist }));
    } catch {
      // Storage full or blocked: the demo still works for this visit.
    }
  }, [cart, wishlist, hydrated]);

  const addToCart = useCallback<ShopContextValue["addToCart"]>(
    (product, size, color, qty = 1, options) => {
      const check = checkAdd(product, size);
      if (!check.ok) {
        toast.error(check.reason);
        return false;
      }
      setCart((lines) => addLine(lines, { productId: product.id, size: check.size, color, qty }));
      if (options?.openCart === false) {
        toast.success(`${product.name} added to your bag`);
      } else {
        setCartOpen(true);
      }
      return true;
    },
    [],
  );

  const setQty = useCallback((key: string, qty: number) => {
    setCart((lines) => setLineQty(lines, key, qty));
  }, []);

  const removeLine = useCallback((key: string) => {
    setCart((lines) => lines.filter((l) => lineKey(l) !== key));
  }, []);

  const toggleWishlist = useCallback((product: Product) => {
    setWishlist((ids) => {
      if (ids.includes(product.id)) {
        toast(`Removed from wishlist`, { description: product.name });
        return ids.filter((id) => id !== product.id);
      }
      toast.success(`Saved to wishlist`, { description: product.name });
      return [...ids, product.id];
    });
  }, []);

  const removeFromWishlist = useCallback((id: string) => {
    setWishlist((ids) => ids.filter((x) => x !== id));
  }, []);

  const value = useMemo<ShopContextValue>(
    () => ({
      hydrated,
      cart,
      wishlist,
      totals: cartTotals(cart, getProduct),
      cartOpen,
      setCartOpen,
      quickViewId,
      setQuickViewId,
      addToCart,
      setQty,
      removeLine,
      toggleWishlist,
      removeFromWishlist,
      isWished: (id: string) => wishlist.includes(id),
    }),
    [
      hydrated,
      cart,
      wishlist,
      cartOpen,
      quickViewId,
      addToCart,
      setQty,
      removeLine,
      toggleWishlist,
      removeFromWishlist,
    ],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
  return ctx;
}
