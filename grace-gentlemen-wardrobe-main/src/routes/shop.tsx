import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";

import { pageMeta } from "@/components/site/meta";
import { ProductGrid } from "@/components/site/ProductCard";
import { PageIntro } from "@/components/site/SectionHeading";
import { btnDark, btnOutline } from "@/components/site/ui";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { filterProducts, sortProducts, type SortKey } from "@/data/catalog";
import { ALL_COLORS, APPAREL_SIZES, GROUPS, PRODUCTS } from "@/data/products";

interface ShopSearch {
  q: string;
  group: string;
  category: string;
  sizes: string[];
  colors: string[];
  price: string;
  sort: string;
  tag: string;
  sale: boolean;
}

const defaults: ShopSearch = {
  q: "",
  group: "",
  category: "",
  sizes: [],
  colors: [],
  price: "",
  sort: "popular",
  tag: "",
  sale: false,
};

const str = (v: unknown) => (typeof v === "string" ? v : "");
const list = (v: unknown) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

/** Keeps only non-default values, so URLs stay short and every field is optional on links. */
function validateSearch(raw: Record<string, unknown>): Partial<ShopSearch> {
  const out: Partial<ShopSearch> = {};
  const q = str(raw["q"]);
  const group = str(raw["group"]);
  const category = str(raw["category"]);
  const sizes = list(raw["sizes"]);
  const colors = list(raw["colors"]);
  const price = str(raw["price"]);
  const sort = str(raw["sort"]);
  const tag = str(raw["tag"]);
  if (q) out.q = q;
  if (group) out.group = group;
  if (category) out.category = category;
  if (sizes.length > 0) out.sizes = sizes;
  if (colors.length > 0) out.colors = colors;
  if (price) out.price = price;
  if (sort && sort !== defaults.sort) out.sort = sort;
  if (tag) out.tag = tag;
  if (raw["sale"] === true) out.sale = true;
  return out;
}

export const Route = createFileRoute("/shop")({
  validateSearch,
  head: () => ({
    meta: pageMeta(
      "Shop Men's Clothing",
      "Browse the full GRACE catalogue: shirts, T-shirts, jeans, trousers, traditional wear and accessories. Filter by size, colour and price.",
    ),
  }),
  component: ShopPage,
});

const PRICE_BUCKETS = [
  { id: "u500", label: "Under ₹500", min: 0, max: 499 },
  { id: "500-999", label: "₹500 – ₹999", min: 500, max: 999 },
  { id: "1000-1499", label: "₹1,000 – ₹1,499", min: 1000, max: 1499 },
  { id: "1500p", label: "₹1,500 and above", min: 1500, max: Number.MAX_SAFE_INTEGER },
];

const SORTS: { id: SortKey; label: string }[] = [
  { id: "popular", label: "Popularity" },
  { id: "newest", label: "Newest first" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "discount", label: "Biggest discount" },
];

const toggle = (list: string[], value: string) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-b border-border py-5">
      <legend className="eyebrow float-left mb-4 w-full text-foreground">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

function Check({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex min-h-10 cursor-pointer items-center gap-3 text-sm">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="size-4 shrink-0 accent-primary"
      />
      {label}
    </label>
  );
}

function Filters({
  search,
  update,
}: {
  search: ShopSearch;
  update: (patch: Partial<ShopSearch>) => void;
}) {
  const activeGroup = GROUPS.find((g) => g.id === search.group);
  return (
    <div>
      <FilterGroup title="Category">
        <ul className="space-y-1">
          <li>
            <button
              type="button"
              onClick={() => update({ group: "", category: "" })}
              aria-pressed={!search.group}
              className={`min-h-10 text-left text-sm ${!search.group ? "font-medium text-primary" : "hover:text-primary"}`}
            >
              All products
            </button>
          </li>
          {GROUPS.map((g) => (
            <li key={g.id}>
              <button
                type="button"
                onClick={() => update({ group: g.id, category: "" })}
                aria-pressed={search.group === g.id}
                className={`min-h-10 text-left text-sm ${search.group === g.id ? "font-medium text-primary" : "hover:text-primary"}`}
              >
                {g.label}
              </button>
              {activeGroup?.id === g.id && g.categories.length > 1 ? (
                <ul className="mb-2 ml-3 border-l border-border pl-3">
                  {g.categories.map((c) => (
                    <li key={c}>
                      <button
                        type="button"
                        onClick={() => update({ category: search.category === c ? "" : c })}
                        aria-pressed={search.category === c}
                        className={`min-h-9 text-left text-sm ${search.category === c ? "font-medium text-foreground underline underline-offset-4" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        {c}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup title="Highlights">
        <Check
          label="New arrivals"
          checked={search.tag === "new"}
          onChange={() => update({ tag: search.tag === "new" ? "" : "new" })}
        />
        <Check
          label="Best sellers"
          checked={search.tag === "best"}
          onChange={() => update({ tag: search.tag === "best" ? "" : "best" })}
        />
        <Check label="On discount" checked={search.sale} onChange={() => update({ sale: !search.sale })} />
      </FilterGroup>

      <FilterGroup title="Price">
        {PRICE_BUCKETS.map((b) => (
          <Check
            key={b.id}
            label={b.label}
            checked={search.price === b.id}
            onChange={() => update({ price: search.price === b.id ? "" : b.id })}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Size">
        <div className="grid grid-cols-6 gap-1.5 lg:grid-cols-3">
          {APPAREL_SIZES.map((s) => {
            const on = search.sizes.includes(s);
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                aria-label={`Filter size ${s}`}
                onClick={() => update({ sizes: toggle(search.sizes, s) })}
                className={`h-11 border text-sm transition-colors ${on ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"}`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Colour">
        <div className="flex flex-wrap gap-2">
          {ALL_COLORS.map((c) => {
            const on = search.colors.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                title={c.name}
                aria-label={`Filter colour ${c.name}`}
                aria-pressed={on}
                onClick={() => update({ colors: toggle(search.colors, c.name) })}
                className={`grid size-10 place-items-center rounded-full border transition-colors ${on ? "border-foreground" : "border-transparent hover:border-border"}`}
              >
                <span
                  className="size-7 rounded-full border border-border"
                  style={{ backgroundColor: c.hex }}
                />
              </button>
            );
          })}
        </div>
      </FilterGroup>
    </div>
  );
}

function ShopPage() {
  const search: ShopSearch = { ...defaults, ...Route.useSearch() };
  const navigate = Route.useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const update = (patch: Partial<ShopSearch>) => {
    void navigate({
      to: ".",
      search: (prev) => ({ ...prev, ...patch }),
      replace: true,
      resetScroll: false,
    });
  };
  const clearAll = () => {
    void navigate({ to: ".", search: { sort: search.sort }, replace: true, resetScroll: false });
  };

  const bucket = PRICE_BUCKETS.find((b) => b.id === search.price);
  const sort = (SORTS.find((s) => s.id === search.sort)?.id ?? "popular") as SortKey;
  const products = sortProducts(
    filterProducts(PRODUCTS, {
      q: search.q,
      group: search.group,
      category: search.category,
      sizes: search.sizes,
      colors: search.colors,
      ...(bucket ? { minPrice: bucket.min, maxPrice: bucket.max } : {}),
      onlyNew: search.tag === "new",
      onlyBest: search.tag === "best",
      onlyDiscounted: search.sale,
    }),
    sort,
  );

  const group = GROUPS.find((g) => g.id === search.group);
  const chips: { label: string; clear: () => void }[] = [];
  if (search.q) chips.push({ label: `“${search.q}”`, clear: () => update({ q: "" }) });
  if (group) chips.push({ label: group.label, clear: () => update({ group: "", category: "" }) });
  if (search.category) chips.push({ label: search.category, clear: () => update({ category: "" }) });
  if (search.tag === "new") chips.push({ label: "New arrivals", clear: () => update({ tag: "" }) });
  if (search.tag === "best") chips.push({ label: "Best sellers", clear: () => update({ tag: "" }) });
  if (search.sale) chips.push({ label: "On discount", clear: () => update({ sale: false }) });
  if (bucket) chips.push({ label: bucket.label, clear: () => update({ price: "" }) });
  for (const s of search.sizes)
    chips.push({ label: `Size ${s}`, clear: () => update({ sizes: toggle(search.sizes, s) }) });
  for (const c of search.colors)
    chips.push({ label: c, clear: () => update({ colors: toggle(search.colors, c) }) });

  return (
    <>
      <PageIntro eyebrow="The catalogue" title={group ? group.label : "Shop all"}>
        {group
          ? group.blurb
          : "Every piece in the GRACE collection. Filter by category, size, colour and price to find yours."}
      </PageIntro>

      <div className="shell grid gap-x-12 py-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:py-12">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
            <Filters search={search} update={update} />
          </div>
        </aside>

        <div className="min-w-0">
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <label className="flex h-12 items-center gap-3 border border-border bg-card px-4 focus-within:border-foreground">
              <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              <input
                type="search"
                value={search.q}
                onChange={(e) => update({ q: e.target.value })}
                placeholder="Search this catalogue"
                aria-label="Search this catalogue"
                className="h-full w-full min-w-0 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
              />
            </label>
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="flex h-12 items-center justify-center gap-2 border border-foreground px-4 text-xs uppercase tracking-[0.18em] lg:hidden"
              >
                <SlidersHorizontal className="size-4" aria-hidden />
                Filters{chips.length > 0 ? ` (${chips.length})` : ""}
              </button>
              <select
                value={sort}
                onChange={(e) => update({ sort: e.target.value })}
                aria-label="Sort products"
                className="h-12 min-w-0 border border-border bg-card px-3 text-sm outline-hidden focus:border-foreground"
              >
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <p className="mr-2 text-sm text-muted-foreground" aria-live="polite">
              <span className="font-medium text-foreground">{products.length}</span>{" "}
              {products.length === 1 ? "product" : "products"}
            </p>
            {chips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.clear}
                aria-label={`Remove filter ${chip.label}`}
                className="inline-flex h-9 items-center gap-1.5 bg-secondary px-3 text-xs transition-colors hover:bg-accent"
              >
                {chip.label} <X className="size-3.5" aria-hidden />
              </button>
            ))}
            {chips.length > 0 ? (
              <button
                type="button"
                onClick={clearAll}
                className="h-9 px-2 text-xs uppercase tracking-[0.16em] text-primary underline underline-offset-4"
              >
                Clear filters
              </button>
            ) : null}
          </div>

          <div className="mt-8">
            {products.length > 0 ? (
              <ProductGrid products={products} />
            ) : (
              <div className="border border-dashed border-border px-6 py-20 text-center">
                <p className="font-display text-3xl">No products match</p>
                <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">
                  Try removing a filter or searching for something else.
                </p>
                <button type="button" onClick={clearAll} className={`${btnDark} mt-6`}>
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent side="bottom" className="flex max-h-[88dvh] flex-col gap-0 p-0">
          <SheetHeader className="border-b border-border px-5 py-4 text-left">
            <SheetTitle className="font-display text-2xl font-medium">Filters</SheetTitle>
            <SheetDescription className="sr-only">Narrow down the catalogue</SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-5">
            <Filters search={search} update={update} />
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-border p-4">
            <button type="button" onClick={clearAll} className={btnOutline}>
              Clear
            </button>
            <button type="button" onClick={() => setDrawerOpen(false)} className={btnDark}>
              Show {products.length}
            </button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
