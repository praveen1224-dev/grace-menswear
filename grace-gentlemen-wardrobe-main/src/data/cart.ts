import type { Product } from "./products";

export interface CartLine {
  productId: string;
  size: string;
  color: string;
  qty: number;
}

export const MAX_QTY = 10;

export const lineKey = (l: Pick<CartLine, "productId" | "size" | "color">) =>
  `${l.productId}__${l.size}__${l.color}`;

/** Clothing needs a chosen size; one-size accessories do not. */
export function needsSize(p: Pick<Product, "sizeKind">): boolean {
  return p.sizeKind !== "none";
}

export type AddCheck = { ok: true; size: string } | { ok: false; reason: string };

export function checkAdd(p: Product, size: string | null): AddCheck {
  if (p.stock === "out") return { ok: false, reason: "This item is currently out of stock." };
  if (!needsSize(p)) return { ok: true, size: p.sizes[0] ?? "One Size" };
  if (!size) return { ok: false, reason: "Please select a size first." };
  if (!p.sizes.includes(size)) return { ok: false, reason: "That size is not available." };
  return { ok: true, size };
}

export function addLine(lines: CartLine[], line: CartLine): CartLine[] {
  const key = lineKey(line);
  const existing = lines.find((l) => lineKey(l) === key);
  if (existing) {
    return lines.map((l) =>
      lineKey(l) === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + line.qty) } : l,
    );
  }
  return [...lines, { ...line, qty: Math.min(MAX_QTY, Math.max(1, line.qty)) }];
}

export function setLineQty(lines: CartLine[], key: string, qty: number): CartLine[] {
  if (qty <= 0) return lines.filter((l) => lineKey(l) !== key);
  return lines.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(MAX_QTY, qty) } : l));
}

export interface CartTotals {
  itemCount: number;
  /** Sum of MRPs (original prices) before product discounts. */
  mrpTotal: number;
  /** Total saved through product discounts. */
  discount: number;
  /** What the customer pays for the items: mrpTotal − discount. */
  subtotal: number;
}

export function cartTotals(
  lines: CartLine[],
  lookup: (id: string) => Pick<Product, "price" | "originalPrice"> | undefined,
): CartTotals {
  let itemCount = 0;
  let mrpTotal = 0;
  let subtotal = 0;
  for (const l of lines) {
    const p = lookup(l.productId);
    if (!p) continue;
    itemCount += l.qty;
    mrpTotal += (p.originalPrice ?? p.price) * l.qty;
    subtotal += p.price * l.qty;
  }
  return { itemCount, mrpTotal, discount: mrpTotal - subtotal, subtotal };
}
