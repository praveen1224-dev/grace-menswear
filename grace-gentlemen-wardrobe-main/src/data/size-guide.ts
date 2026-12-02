/*
 * SAMPLE sizing only. These measurements are placeholders for the demo and must be
 * replaced with the store's real garment measurements before launch.
 */
export type GuideId = "shirts" | "tshirts" | "trousers" | "traditional";

export interface SizeTable {
  id: GuideId;
  label: string;
  columns: string[];
  rows: Record<string, (string | number)[]>;
  tip: string;
}

export const SIZE_ORDER = ["S", "M", "L", "XL", "XXL", "3XL"];

export const SIZE_TABLES: SizeTable[] = [
  {
    id: "shirts",
    label: "Shirts",
    columns: ["Chest", "Shoulder", "Length", "Sleeve"],
    rows: {
      S: [38, 17, 27.5, 24.5],
      M: [40, 17.5, 28.5, 25],
      L: [42, 18.5, 29.5, 25.5],
      XL: [44, 19.5, 30.5, 26],
      XXL: [46, 20.5, 31, 26.5],
      "3XL": [48, 21.5, 31.5, 27],
    },
    tip: "Measure around the fullest part of your chest and choose the size with 2–3 inches of ease.",
  },
  {
    id: "tshirts",
    label: "T-Shirts",
    columns: ["Chest", "Shoulder", "Length", "Sleeve"],
    rows: {
      S: [36, 16, 26, 7.5],
      M: [38, 17, 27, 8],
      L: [40, 18, 28, 8.5],
      XL: [42, 19, 29, 9],
      XXL: [44, 20, 30, 9.5],
      "3XL": [46, 21, 31, 10],
    },
    tip: "For oversized styles, pick your usual size — the relaxed cut is already built in.",
  },
  {
    id: "trousers",
    label: "Trousers & Jeans",
    columns: ["Waist", "Hip", "Thigh", "Length"],
    rows: {
      S: ["28–30", 37, 22, 39],
      M: ["30–32", 39, 23, 40],
      L: ["32–34", 41, 24, 40.5],
      XL: ["34–36", 43, 25, 41],
      XXL: ["36–38", 45, 26, 41.5],
      "3XL": ["38–40", 47, 27, 42],
    },
    tip: "Measure your waist where you normally wear your trousers. Lengths can be altered in store.",
  },
  {
    id: "traditional",
    label: "Kurtas & Sets",
    columns: ["Chest", "Shoulder", "Kurta length", "Sleeve"],
    rows: {
      S: [38, 17, 38, 24],
      M: [40, 17.5, 39, 24.5],
      L: [42, 18.5, 40, 25],
      XL: [44, 19.5, 41, 25.5],
      XXL: [46, 20.5, 42, 26],
      "3XL": [48, 21.5, 43, 26.5],
    },
    tip: "Kurtas are cut with a comfortable straight fit. Veshtis are free size.",
  },
];
