import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";

import logo from "@/assets/grace-logo.png.asset.json";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { matchesQuery } from "@/data/catalog";
import { formatINR, GROUPS, PRODUCTS } from "@/data/products";
import { ANNOUNCEMENT } from "@/data/site";
import { useShop } from "@/store/shop";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/collections", label: "Collections" },
  { to: "/new-arrivals", label: "New Arrivals" },
  { to: "/offers", label: "Offers" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const POPULAR = ["Linen shirt", "Polo", "Jeans", "Kurta", "Formal", "Oversized"];

export function Brand({ onInk = false, onClick }: { onInk?: boolean; onClick?: () => void }) {
  return (
    <Link
      to="/"
      {...(onClick ? { onClick } : {})}
      className="flex items-center gap-3"
      aria-label="GRACE Men's Wear – home"
    >
      <img
        src={logo.url}
        alt="GRACE Men's Wear logo"
        width={96}
        height={96}
        className="size-11 rounded-full sm:size-12"
      />
      <span className="hidden flex-col leading-none min-[380px]:flex">
        <span className="font-display text-xl font-semibold tracking-[0.18em]">GRACE</span>
        <span
          className={`mt-1 text-[0.55rem] uppercase tracking-[0.34em] ${
            onInk ? "text-ink-muted" : "text-muted-foreground"
          }`}
        >
          Men's Wear
        </span>
      </span>
    </Link>
  );
}

function CountBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span
      key={count}
      className="absolute -right-0.5 -top-0.5 grid min-w-[1.15rem] place-items-center rounded-full bg-primary px-1 text-[0.62rem] font-medium leading-[1.15rem] text-primary-foreground animate-in zoom-in-50 duration-300"
    >
      {count}
    </span>
  );
}

function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const trimmed = q.trim();

  const results = useMemo(
    () =>
      trimmed.length < 2
        ? []
        : PRODUCTS.filter((p) => matchesQuery(p, trimmed))
            .sort((a, b) => b.popularity - a.popularity)
            .slice(0, 6),
    [trimmed],
  );
  const groups = useMemo(
    () =>
      trimmed.length < 2
        ? []
        : GROUPS.filter((g) =>
            [g.label, ...g.categories].join(" ").toLowerCase().includes(trimmed.toLowerCase()),
          ),
    [trimmed],
  );

  const close = () => {
    onOpenChange(false);
    setQ("");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!trimmed) return;
    void navigate({ to: "/shop", search: { q: trimmed } });
    close();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? onOpenChange(true) : close())}>
      <DialogContent className="top-0 max-h-[92dvh] max-w-2xl translate-y-0 gap-0 overflow-y-auto p-0 sm:top-[8%]">
        <DialogTitle className="sr-only">Search the collection</DialogTitle>
        <DialogDescription className="sr-only">
          Type to see matching products and categories
        </DialogDescription>
        <form onSubmit={submit} className="flex items-center gap-3 border-b border-border px-5 py-4 pr-12">
          <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden />
          <input
            autoFocus
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search shirts, jeans, kurtas…"
            aria-label="Search products"
            className="h-11 w-full min-w-0 bg-transparent text-lg outline-hidden placeholder:text-muted-foreground"
          />
        </form>

        <div className="px-5 py-5">
          {trimmed.length < 2 ? (
            <div>
              <p className="eyebrow text-muted-foreground">Popular searches</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {POPULAR.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQ(term)}
                    className="border border-border px-4 py-2.5 text-sm transition-colors hover:border-foreground"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 && groups.length === 0 ? (
            <p className="py-6 text-center text-muted-foreground">
              Nothing matches “{trimmed}”. Try another word.
            </p>
          ) : (
            <div className="space-y-5">
              {groups.length > 0 ? (
                <div>
                  <p className="eyebrow text-muted-foreground">Categories</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {groups.map((g) => (
                      <Link
                        key={g.id}
                        to="/shop"
                        search={{ group: g.id }}
                        onClick={close}
                        className="border border-border px-4 py-2.5 text-sm transition-colors hover:border-foreground"
                      >
                        {g.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
              {results.length > 0 ? (
                <div>
                  <p className="eyebrow text-muted-foreground">Products</p>
                  <ul className="mt-2 divide-y divide-border">
                    {results.map((p) => (
                      <li key={p.id}>
                        <Link
                          to="/product/$id"
                          params={{ id: p.id }}
                          onClick={close}
                          className="grid grid-cols-[3.25rem_minmax(0,1fr)_auto] items-center gap-4 py-3 transition-colors hover:bg-secondary"
                        >
                          <img
                            src={p.images[0] ?? ""}
                            alt=""
                            width={104}
                            height={130}
                            className="aspect-[4/5] w-full bg-secondary object-cover"
                          />
                          <span className="min-w-0">
                            <span className="block truncate text-sm">{p.name}</span>
                            <span className="block text-xs text-muted-foreground">{p.category}</span>
                          </span>
                          <span className="text-sm font-medium">{formatINR(p.price)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={submit}
                    className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] hover:text-primary"
                  >
                    See all results <ArrowRight className="size-4" aria-hidden />
                  </button>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function SiteHeader() {
  const { totals, wishlist, setCartOpen, hydrated } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const iconBtn =
    "relative grid size-11 place-items-center transition-colors hover:text-primary";

  return (
    <>
      <div className="bg-ink text-ink-foreground">
        <p className="shell py-2 text-center text-[0.62rem] uppercase tracking-[0.2em] sm:text-[0.68rem] sm:tracking-[0.26em]">
          {ANNOUNCEMENT}
        </p>
      </div>

      <header data-ready={hydrated} className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="shell grid h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 sm:h-[4.5rem] lg:gap-8">
          <div className="flex items-center gap-1">
            <button
              type="button"
              className={`${iconBtn} -ml-2 lg:hidden`}
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="size-5" />
            </button>
            <Brand />
          </div>

          <nav aria-label="Main" className="hidden justify-center lg:flex">
            <ul className="flex items-center gap-6 xl:gap-8">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    activeOptions={{ exact: item.to === "/", includeSearch: false }}
                    className="link-underline py-2 text-[0.72rem] uppercase tracking-[0.2em] text-foreground/80 transition-colors hover:text-foreground"
                    activeProps={{ className: "text-primary" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-start-3 flex items-center justify-end">
            <button
              type="button"
              className={iconBtn}
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="size-5" />
            </button>
            <Link to="/wishlist" className={iconBtn} aria-label={`Wishlist, ${wishlist.length} items`}>
              <Heart className="size-5" />
              <CountBadge count={wishlist.length} />
            </Link>
            <button
              type="button"
              className={`${iconBtn} -mr-2`}
              aria-label={`Open bag, ${totals.itemCount} items`}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag className="size-5" />
              <CountBadge count={totals.itemCount} />
            </button>
          </div>
        </div>
      </header>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="flex w-[88%] max-w-sm flex-col gap-0 overflow-y-auto p-0 sm:max-w-sm">
          <div className="border-b border-border px-5 py-4">
            <Brand onClick={() => setMenuOpen(false)} />
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">Site navigation</SheetDescription>
          </div>
          <nav aria-label="Mobile" className="px-5 py-3">
            <ul>
              {NAV.map((item) => (
                <li key={item.to} className="border-b border-border">
                  <Link
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    activeOptions={{ exact: item.to === "/", includeSearch: false }}
                    className="flex items-center justify-between py-4 font-display text-2xl"
                    activeProps={{ className: "text-primary" }}
                  >
                    {item.label}
                    <ArrowRight className="size-4 text-muted-foreground" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="px-5 pb-6">
            <p className="eyebrow mt-3 text-muted-foreground">Shop by category</p>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {GROUPS.map((g) => (
                <li key={g.id}>
                  <Link
                    to="/shop"
                    search={{ group: g.id }}
                    onClick={() => setMenuOpen(false)}
                    className="block border border-border px-3 py-3 text-sm transition-colors hover:border-foreground"
                  >
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/wishlist"
              onClick={() => setMenuOpen(false)}
              className="mt-5 flex items-center gap-3 text-sm"
            >
              <Heart className="size-4" aria-hidden /> Wishlist ({wishlist.length})
            </Link>
          </div>
        </SheetContent>
      </Sheet>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
