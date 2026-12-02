import { describe, expect, it } from "vitest";

import { addLine, cartTotals, checkAdd, setLineQty, lineKey } from "@/data/cart";
import { filterProducts, sortProducts } from "@/data/catalog";
import { CATEGORIES, getProduct, PRODUCTS } from "@/data/products";

const shirt = getProduct("GR-101")!; // ₹1,299, MRP ₹1,799
const belt = getProduct("GR-1301")!; // accessory, one size

describe("adding to the bag", () => {
  it("refuses clothing until a size is selected", () => {
    expect(checkAdd(shirt, null).ok).toBe(false);
    expect(checkAdd(shirt, "M")).toEqual({ ok: true, size: "M" });
  });

  it("lets one-size accessories be added without choosing a size", () => {
    expect(checkAdd(belt, null).ok).toBe(true);
  });

  it("refuses out-of-stock products", () => {
    const soldOut = PRODUCTS.find((p) => p.stock === "out")!;
    expect(checkAdd(soldOut, "M").ok).toBe(false);
  });

  it("merges the same product, size and colour into one line", () => {
    const line = { productId: shirt.id, size: "M", color: "Mint", qty: 1 };
    const lines = addLine(addLine([], line), line);
    expect(lines).toHaveLength(1);
    expect(lines[0]?.qty).toBe(2);
    expect(addLine(lines, { ...line, size: "L" })).toHaveLength(2);
  });
});

describe("bag totals", () => {
  it("adds up MRP, discount and estimated total", () => {
    const lines = [
      { productId: shirt.id, size: "M", color: "Mint", qty: 2 },
      { productId: belt.id, size: "One Size", color: "Brown", qty: 1 },
    ];
    expect(cartTotals(lines, getProduct)).toEqual({
      itemCount: 3,
      mrpTotal: 1799 * 2 + 699,
      discount: 500 * 2 + 200,
      subtotal: 1299 * 2 + 499,
    });
  });

  it("removes a line when its quantity drops to zero", () => {
    const line = { productId: shirt.id, size: "M", color: "Mint", qty: 1 };
    expect(setLineQty([line], lineKey(line), 0)).toEqual([]);
  });
});

describe("catalogue", () => {
  it("has at least 30 products with unique ids, covering every category", () => {
    expect(PRODUCTS.length).toBeGreaterThanOrEqual(30);
    expect(new Set(PRODUCTS.map((p) => p.id)).size).toBe(PRODUCTS.length);
    for (const c of CATEGORIES) expect(PRODUCTS.some((p) => p.category === c)).toBe(true);
  });

  it("filters by category group, size and price together", () => {
    const out = filterProducts(PRODUCTS, { group: "jeans", sizes: ["3XL"], maxPrice: 1199 });
    expect(out.map((p) => p.id).sort()).toEqual(["GR-801", "GR-802"]);
  });

  it("finds products by search words", () => {
    expect(filterProducts(PRODUCTS, { q: "mint linen" }).map((p) => p.id)).toEqual(["GR-101"]);
  });

  it("sorts by price low to high", () => {
    const prices = sortProducts(PRODUCTS, "price-asc").map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});
