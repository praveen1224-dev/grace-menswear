import type { Category, GroupId, Product } from "./products";

export type SortKey = "popular" | "newest" | "price-asc" | "price-desc" | "discount";

export interface CatalogFilters {
  q?: string;
  group?: string;
  category?: string;
  sizes?: string[];
  colors?: string[];
  minPrice?: number;
  maxPrice?: number;
  onlyNew?: boolean;
  onlyBest?: boolean;
  onlyDiscounted?: boolean;
  inStock?: boolean;
}

/** Words of the query must each appear somewhere in the product's searchable text. */
export function matchesQuery(p: Product, q: string): boolean {
  const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const hay = [p.name, p.category, p.id, ...p.tags, ...p.colors.map((c) => c.name)]
    .join(" ")
    .toLowerCase();
  return words.every((w) => hay.includes(w));
}

export function filterProducts(list: Product[], f: CatalogFilters): Product[] {
  return list.filter((p) => {
    if (f.q && !matchesQuery(p, f.q)) return false;
    if (f.group && p.group !== (f.group as GroupId)) return false;
    if (f.category && p.category !== (f.category as Category)) return false;
    if (f.sizes && f.sizes.length > 0 && !f.sizes.some((s) => p.sizes.includes(s))) return false;
    if (f.colors && f.colors.length > 0 && !p.colors.some((c) => f.colors!.includes(c.name)))
      return false;
    if (f.minPrice !== undefined && p.price < f.minPrice) return false;
    if (f.maxPrice !== undefined && p.price > f.maxPrice) return false;
    if (f.onlyNew && !p.isNew) return false;
    if (f.onlyBest && !p.isBestseller) return false;
    if (f.onlyDiscounted && p.originalPrice === undefined) return false;
    if (f.inStock && p.stock === "out") return false;
    return true;
  });
}

function discount(p: Product): number {
  return p.originalPrice === undefined ? 0 : (p.originalPrice - p.price) / p.originalPrice;
}

export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const out = [...list];
  switch (sort) {
    case "newest":
      return out.sort((a, b) => b.addedOn.localeCompare(a.addedOn));
    case "price-asc":
      return out.sort((a, b) => a.price - b.price);
    case "price-desc":
      return out.sort((a, b) => b.price - a.price);
    case "discount":
      return out.sort((a, b) => discount(b) - discount(a));
    case "popular":
    default:
      return out.sort((a, b) => b.popularity - a.popularity);
  }
}
