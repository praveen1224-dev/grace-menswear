import { Ruler } from "lucide-react";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Product } from "@/data/products";
import { SIZE_ORDER, SIZE_TABLES, type GuideId } from "@/data/size-guide";

export function guideFor(product: Pick<Product, "sizeKind" | "group">): GuideId {
  if (product.sizeKind === "bottoms") return "trousers";
  if (product.sizeKind === "traditional") return "traditional";
  if (product.group === "t-shirts") return "tshirts";
  return "shirts";
}

export function SizeGuide({ initial = "shirts" }: { initial?: GuideId }) {
  const [tab, setTab] = useState<GuideId>(initial);
  const table = SIZE_TABLES.find((t) => t.id === tab) ?? SIZE_TABLES[0]!;

  return (
    <Dialog onOpenChange={(open) => open && setTab(initial)}>
      <DialogTrigger className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground underline underline-offset-4 transition-colors hover:text-primary">
        <Ruler className="size-4" aria-hidden />
        Size guide
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] max-w-2xl overflow-y-auto p-5 sm:p-8">
        <DialogHeader>
          <p className="eyebrow text-primary">Find your fit</p>
          <DialogTitle className="font-display text-3xl font-medium">Size guide</DialogTitle>
          <DialogDescription>
            All measurements are in inches. Sample sizing for this demo — to be replaced with the
            store's actual measurements.
          </DialogDescription>
        </DialogHeader>

        <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1" role="tablist">
          {SIZE_TABLES.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === tab}
              onClick={() => setTab(t.id)}
              className={`shrink-0 border px-4 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors ${
                t.id === tab
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[26rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-foreground text-left">
                <th className="py-3 pr-4 font-medium">Size</th>
                {table.columns.map((c) => (
                  <th key={c} className="py-3 pr-4 font-medium">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SIZE_ORDER.map((size) => (
                <tr key={size} className="border-b border-border">
                  <th className="py-3 pr-4 text-left font-display text-lg font-medium">{size}</th>
                  {(table.rows[size] ?? []).map((v, i) => (
                    <td key={i} className="py-3 pr-4 tabular-nums text-muted-foreground">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted-foreground">{table.tip}</p>
      </DialogContent>
    </Dialog>
  );
}
