import { img } from "./images";

/*
 * GRACE sample catalogue.
 * Every price, stock level and description here is DEMO data for the client presentation.
 * Replace this file's contents (or swap it for an API call) when real inventory is available.
 */

export const CATEGORIES = [
  "Casual Shirts",
  "Formal Shirts",
  "Printed Shirts",
  "Oversized Shirts",
  "Polo T-Shirts",
  "Regular T-Shirts",
  "Graphic T-Shirts",
  "Jeans",
  "Formal Trousers",
  "Casual Pants",
  "Chinos",
  "Traditional Wear",
  "Accessories",
] as const;
export type Category = (typeof CATEGORIES)[number];

export type GroupId =
  | "casual-shirts"
  | "formal-shirts"
  | "t-shirts"
  | "jeans"
  | "trousers"
  | "traditional"
  | "accessories";

export interface Group {
  id: GroupId;
  label: string;
  blurb: string;
  image: string;
  categories: Category[];
}

export const GROUPS: Group[] = [
  {
    id: "casual-shirts",
    label: "Casual Shirts",
    blurb: "Checks, prints, linens and easy oversized fits for every day.",
    image: img["cat-casual"],
    categories: ["Casual Shirts", "Printed Shirts", "Oversized Shirts"],
  },
  {
    id: "formal-shirts",
    label: "Formal Shirts",
    blurb: "Crisp collars and clean lines for office and occasions.",
    image: img["cat-formal"],
    categories: ["Formal Shirts"],
  },
  {
    id: "t-shirts",
    label: "T-Shirts",
    blurb: "Polos, everyday crews and graphic tees.",
    image: img["cat-tees"],
    categories: ["Polo T-Shirts", "Regular T-Shirts", "Graphic T-Shirts"],
  },
  {
    id: "jeans",
    label: "Jeans",
    blurb: "Slim, tapered and relaxed denim in lasting washes.",
    image: img["cat-jeans"],
    categories: ["Jeans"],
  },
  {
    id: "trousers",
    label: "Trousers",
    blurb: "Tailored formals, chinos, cargos and relaxed pants.",
    image: img["cat-trousers"],
    categories: ["Formal Trousers", "Casual Pants", "Chinos"],
  },
  {
    id: "traditional",
    label: "Traditional Wear",
    blurb: "Kurtas and veshti sets for festivals and functions.",
    image: img["cat-traditional"],
    categories: ["Traditional Wear"],
  },
  {
    id: "accessories",
    label: "Accessories",
    blurb: "Belts, wallets, watches and sunglasses to finish the look.",
    image: img["cat-accessories"],
    categories: ["Accessories"],
  },
];

export type SizeKind = "tops" | "bottoms" | "traditional" | "none";
export type Stock = "in" | "low" | "out";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  group: GroupId;
  images: string[];
  /** Demo price in INR. */
  price: number;
  /** Demo MRP in INR, present only when the product is discounted. */
  originalPrice?: number;
  description: string;
  material: string;
  sizes: string[];
  sizeKind: SizeKind;
  colors: ProductColor[];
  stock: Stock;
  tags: string[];
  isNew: boolean;
  isBestseller: boolean;
  /** 0–100, used for the "Popularity" sort. */
  popularity: number;
  /** ISO date, used for the "Newest" sort. */
  addedOn: string;
}

export const APPAREL_SIZES = ["S", "M", "L", "XL", "XXL", "3XL"];
const ALL = APPAREL_SIZES;
const ONE = ["One Size"];

const C = {
  mint: { name: "Mint", hex: "#9fd0bd" },
  indigo: { name: "Indigo", hex: "#3a4f86" },
  olive: { name: "Olive", hex: "#5f6440" },
  khaki: { name: "Khaki", hex: "#b59f77" },
  sky: { name: "Sky Blue", hex: "#a9c4e2" },
  white: { name: "White", hex: "#f6f4ef" },
  blue: { name: "Light Blue", hex: "#bcd0e6" },
  burgundy: { name: "Burgundy", hex: "#6b1420" },
  black: { name: "Black", hex: "#1b1a19" },
  navy: { name: "Navy", hex: "#1f2a44" },
  beige: { name: "Beige", hex: "#d9c8a9" },
  ivory: { name: "Ivory", hex: "#efe8d8" },
  rust: { name: "Rust", hex: "#9a4f2c" },
  green: { name: "Forest Green", hex: "#2c4a37" },
  grey: { name: "Grey", hex: "#a6a6a3" },
  charcoal: { name: "Charcoal", hex: "#3a3a3c" },
  stone: { name: "Stone", hex: "#b9b3a6" },
  maroon: { name: "Maroon", hex: "#5c1a23" },
  brown: { name: "Brown", hex: "#6f4526" },
  silver: { name: "Silver", hex: "#c4c6c9" },
  lightwash: { name: "Light Wash", hex: "#9db7d1" },
} satisfies Record<string, ProductColor>;

const GROUP_OF: Record<Category, GroupId> = {
  "Casual Shirts": "casual-shirts",
  "Printed Shirts": "casual-shirts",
  "Oversized Shirts": "casual-shirts",
  "Formal Shirts": "formal-shirts",
  "Polo T-Shirts": "t-shirts",
  "Regular T-Shirts": "t-shirts",
  "Graphic T-Shirts": "t-shirts",
  Jeans: "jeans",
  "Formal Trousers": "trousers",
  "Casual Pants": "trousers",
  Chinos: "trousers",
  "Traditional Wear": "traditional",
  Accessories: "accessories",
};

const KIND_OF: Record<GroupId, SizeKind> = {
  "casual-shirts": "tops",
  "formal-shirts": "tops",
  "t-shirts": "tops",
  jeans: "bottoms",
  trousers: "bottoms",
  traditional: "traditional",
  accessories: "none",
};

interface Seed {
  id: string;
  image: string;
  name: string;
  category: Category;
  price: number;
  mrp?: number;
  colors: ProductColor[];
  description: string;
  material: string;
  tags: string[];
  sizes?: string[];
  stock?: Stock;
  isNew?: boolean;
  best?: boolean;
  popularity: number;
  addedOn: string;
}

function make(s: Seed): Product {
  const group = GROUP_OF[s.category];
  const sizeKind = KIND_OF[group];
  return {
    id: s.id,
    name: s.name,
    category: s.category,
    group,
    images: [s.image],
    price: s.price,
    ...(s.mrp !== undefined && s.mrp > s.price ? { originalPrice: s.mrp } : {}),
    description: s.description,
    material: s.material,
    sizes: s.sizes ?? (sizeKind === "none" ? ONE : ALL),
    sizeKind,
    colors: s.colors,
    stock: s.stock ?? "in",
    tags: s.tags,
    isNew: s.isNew ?? false,
    isBestseller: s.best ?? false,
    popularity: s.popularity,
    addedOn: s.addedOn,
  };
}

export const PRODUCTS: Product[] = [
  // Casual Shirts
  make({ id: "GR-101", image: img.p01, name: "Mint Leaf Embroidered Linen Shirt", category: "Casual Shirts", price: 1299, mrp: 1799, colors: [C.mint], description: "Our signature festive shirt: a soft mint linen-blend with a hand-finished gold leaf motif on the chest. Light, breathable and made to stand out at every celebration.", material: "55% linen, 45% cotton · Gold thread embroidery · Regular fit", tags: ["linen", "embroidered", "festive", "diwali", "shirt"], isNew: true, best: true, popularity: 98, addedOn: "2026-11-06" }),
  make({ id: "GR-102", image: img.p02, name: "Indigo Gingham Check Shirt", category: "Casual Shirts", price: 899, mrp: 1199, colors: [C.indigo, C.burgundy], description: "A weekend classic in bold indigo gingham. Soft brushed cotton with a single chest pocket — wear it tucked, untucked or open over a tee.", material: "100% cotton · Yarn-dyed checks · Slim fit", tags: ["checks", "cotton", "weekend", "shirt"], best: true, popularity: 91, addedOn: "2026-08-12" }),
  make({ id: "GR-103", image: img.p03, name: "Olive Twill Utility Shirt", category: "Casual Shirts", price: 999, mrp: 1399, colors: [C.olive, C.khaki], description: "Sturdy cotton twill with twin flap pockets. Works as a shirt or a light overshirt on cooler evenings.", material: "100% cotton twill · Regular fit", tags: ["utility", "twill", "overshirt", "shirt"], sizes: ["M", "L", "XL", "XXL"], popularity: 72, addedOn: "2026-07-20" }),
  make({ id: "GR-104", image: img.p04, name: "Sky Oxford Button-Down Shirt", category: "Casual Shirts", price: 849, colors: [C.sky, C.white], description: "The everyday oxford in a fresh sky blue. A button-down collar keeps it sharp from office to dinner.", material: "100% cotton oxford · Regular fit", tags: ["oxford", "smart casual", "shirt"], isNew: true, popularity: 80, addedOn: "2026-10-18" }),

  // Formal Shirts
  make({ id: "GR-201", image: img.p05, name: "Classic White Poplin Formal Shirt", category: "Formal Shirts", price: 799, mrp: 999, colors: [C.white], description: "The shirt every wardrobe starts with. Smooth, easy-iron poplin with a structured collar that sits well under a blazer.", material: "100% cotton poplin · Easy iron · Slim fit", tags: ["office", "white", "formal", "shirt"], best: true, popularity: 95, addedOn: "2026-06-02" }),
  make({ id: "GR-202", image: img.p06, name: "Blue Pinstripe Formal Shirt", category: "Formal Shirts", price: 899, mrp: 1199, colors: [C.blue], description: "Fine pinstripes on a light blue ground. A quiet, confident choice for meetings and interviews.", material: "Cotton-rich blend · Slim fit", tags: ["office", "stripes", "formal", "shirt"], popularity: 78, addedOn: "2026-07-05" }),
  make({ id: "GR-203", image: img.p07, name: "Burgundy Satin-Finish Formal Shirt", category: "Formal Shirts", price: 1099, mrp: 1499, colors: [C.burgundy, C.black], description: "A deep burgundy shirt with a subtle sheen, cut for receptions and evening functions.", material: "Cotton sateen · Slim fit", tags: ["party", "evening", "formal", "shirt"], isNew: true, popularity: 86, addedOn: "2026-11-01" }),

  // Printed Shirts
  make({ id: "GR-301", image: img.p08, name: "Navy Ditsy Floral Shirt", category: "Printed Shirts", price: 849, mrp: 1099, colors: [C.navy], description: "Tiny white florals scattered over deep navy — a print that feels dressed up without trying.", material: "100% cotton · Regular fit", tags: ["floral", "print", "shirt"], popularity: 74, addedOn: "2026-08-28" }),
  make({ id: "GR-302", image: img.p09, name: "Palm Leaf Resort Shirt", category: "Printed Shirts", price: 749, mrp: 999, colors: [C.beige], description: "A relaxed cuban-collar shirt with a muted palm print. Made for holidays, beach days and long lunches.", material: "Viscose-cotton blend · Relaxed fit · Half sleeves", tags: ["resort", "holiday", "print", "shirt"], isNew: true, popularity: 83, addedOn: "2026-10-25" }),
  make({ id: "GR-303", image: img.p10, name: "Midnight Paisley Shirt", category: "Printed Shirts", price: 949, mrp: 1299, colors: [C.black], description: "Tonal maroon paisley on black. A party shirt with depth that shows up under evening lights.", material: "Cotton sateen · Slim fit", tags: ["paisley", "party", "print", "shirt"], stock: "low", sizes: ["S", "M", "L", "XL"], popularity: 69, addedOn: "2026-09-10" }),

  // Oversized Shirts
  make({ id: "GR-401", image: img.p11, name: "Ivory Drop-Shoulder Oversized Shirt", category: "Oversized Shirts", price: 999, mrp: 1299, colors: [C.ivory, C.black], description: "A roomy drop-shoulder cut in washed ivory cotton. Layer it open over a tee for an easy street look.", material: "100% washed cotton · Oversized fit", tags: ["oversized", "street", "layering", "shirt"], isNew: true, popularity: 88, addedOn: "2026-11-10" }),
  make({ id: "GR-402", image: img.p12, name: "Rust Corduroy Oversized Shirt", category: "Oversized Shirts", price: 1199, mrp: 1599, colors: [C.rust, C.olive], description: "Soft fine-wale corduroy in a warm rust. Wear it as a shirt or as a light jacket.", material: "100% cotton corduroy · Oversized fit", tags: ["corduroy", "oversized", "winter", "shirt"], sizes: ["M", "L", "XL", "XXL", "3XL"], popularity: 70, addedOn: "2026-09-22" }),

  // Polo T-Shirts
  make({ id: "GR-501", image: img.p13, name: "Navy Tipped Polo", category: "Polo T-Shirts", price: 649, mrp: 899, colors: [C.navy, C.white], description: "A classic piqué polo finished with white tipping on the collar and cuffs.", material: "100% cotton piqué · Regular fit", tags: ["polo", "smart casual", "t-shirt"], best: true, popularity: 92, addedOn: "2026-06-18" }),
  make({ id: "GR-502", image: img.p14, name: "Burgundy Piqué Polo", category: "Polo T-Shirts", price: 599, mrp: 799, colors: [C.burgundy], description: "Our house colour in a breathable piqué knit. Holds its shape wash after wash.", material: "100% cotton piqué · Regular fit", tags: ["polo", "t-shirt"], popularity: 76, addedOn: "2026-07-14" }),
  make({ id: "GR-503", image: img.p15, name: "Forest Green Polo", category: "Polo T-Shirts", price: 599, colors: [C.green, C.black], description: "A rich forest green polo that pairs with chinos and denim alike.", material: "100% cotton piqué · Regular fit", tags: ["polo", "t-shirt"], isNew: true, popularity: 71, addedOn: "2026-10-30" }),

  // Regular T-Shirts
  make({ id: "GR-601", image: img.p16, name: "Essential White Crew Tee", category: "Regular T-Shirts", price: 299, mrp: 399, colors: [C.white], description: "A clean white crew neck in soft combed cotton. The tee you will reach for most.", material: "100% combed cotton · 180 GSM · Regular fit", tags: ["basic", "crew neck", "t-shirt"], best: true, popularity: 96, addedOn: "2026-05-20" }),
  make({ id: "GR-602", image: img.p17, name: "Essential Black Crew Tee", category: "Regular T-Shirts", price: 299, mrp: 399, colors: [C.black], description: "Deep black that stays black. A soft, medium-weight tee for daily wear.", material: "100% combed cotton · 180 GSM · Regular fit", tags: ["basic", "crew neck", "t-shirt"], popularity: 90, addedOn: "2026-05-20" }),
  make({ id: "GR-603", image: img.p18, name: "Heather Grey Crew Tee", category: "Regular T-Shirts", price: 349, colors: [C.grey], description: "A soft heather grey melange tee with a clean ribbed neckline.", material: "Cotton melange · 180 GSM · Regular fit", tags: ["basic", "crew neck", "t-shirt"], popularity: 67, addedOn: "2026-06-25" }),

  // Graphic T-Shirts
  make({ id: "GR-701", image: img.p19, name: "Summit Line-Art Graphic Tee", category: "Graphic T-Shirts", price: 499, mrp: 699, colors: [C.black], description: "A minimal mountain-and-sun line drawing printed on soft black cotton.", material: "100% cotton · Soft-hand print · Regular fit", tags: ["graphic", "print", "t-shirt"], isNew: true, popularity: 82, addedOn: "2026-11-04" }),
  make({ id: "GR-702", image: img.p20, name: "Orbit Oversized Graphic Tee", category: "Graphic T-Shirts", price: 549, mrp: 749, colors: [C.ivory], description: "An oversized off-white tee with an abstract burgundy orbit print in the brand's colours.", material: "100% cotton · 220 GSM · Oversized fit", tags: ["graphic", "oversized", "street", "t-shirt"], best: true, popularity: 89, addedOn: "2026-09-15" }),

  // Jeans
  make({ id: "GR-801", image: img.p21, name: "Indigo Slim Fit Jeans", category: "Jeans", price: 1199, mrp: 1699, colors: [C.indigo], description: "Dark indigo stretch denim in a clean slim cut. Dressy enough for a shirt, easy enough for a tee.", material: "98% cotton, 2% elastane · Slim fit · Mid rise", tags: ["denim", "slim", "pants"], best: true, popularity: 94, addedOn: "2026-06-10" }),
  make({ id: "GR-802", image: img.p22, name: "Light Wash Relaxed Jeans", category: "Jeans", price: 1099, mrp: 1499, colors: [C.lightwash], description: "A relaxed straight leg in a faded light wash for an easy, off-duty look.", material: "100% cotton denim · Relaxed fit", tags: ["denim", "relaxed", "pants"], isNew: true, popularity: 84, addedOn: "2026-10-22" }),
  make({ id: "GR-803", image: img.p23, name: "Black Tapered Jeans", category: "Jeans", price: 1299, mrp: 1799, colors: [C.black], description: "Jet black denim that tapers neatly to the ankle. Sharp with boots or sneakers.", material: "98% cotton, 2% elastane · Tapered fit", tags: ["denim", "tapered", "pants"], sizes: ["S", "M", "L", "XL", "XXL"], popularity: 79, addedOn: "2026-08-05" }),

  // Formal Trousers
  make({ id: "GR-901", image: img.p24, name: "Charcoal Tailored Trousers", category: "Formal Trousers", price: 999, mrp: 1399, colors: [C.charcoal, C.black], description: "Sharp-creased formal trousers in versatile charcoal with a comfortable stretch waistband.", material: "Poly-viscose blend · Slim fit · Flat front", tags: ["office", "formal", "pants"], best: true, popularity: 93, addedOn: "2026-06-06" }),
  make({ id: "GR-902", image: img.p25, name: "Navy Tailored Trousers", category: "Formal Trousers", price: 999, mrp: 1399, colors: [C.navy], description: "Deep navy formal trousers that pair naturally with white and light blue shirts.", material: "Poly-viscose blend · Slim fit · Flat front", tags: ["office", "formal", "pants"], popularity: 77, addedOn: "2026-07-01" }),
  make({ id: "GR-903", image: img.p26, name: "Light Grey Tailored Trousers", category: "Formal Trousers", price: 1099, colors: [C.grey], description: "A lighter grey for daytime functions and summer office wear.", material: "Poly-viscose blend · Regular fit · Flat front", tags: ["office", "formal", "pants"], isNew: true, popularity: 68, addedOn: "2026-10-28" }),

  // Casual Pants
  make({ id: "GR-1001", image: img.p27, name: "Olive Cargo Pants", category: "Casual Pants", price: 1099, mrp: 1499, colors: [C.olive, C.black], description: "Six-pocket cargos in tough cotton twill with a relaxed tapered leg.", material: "100% cotton twill · Relaxed fit", tags: ["cargo", "street", "pants"], best: true, popularity: 90, addedOn: "2026-08-18" }),
  make({ id: "GR-1002", image: img.p28, name: "Beige Linen-Blend Drawstring Pants", category: "Casual Pants", price: 899, mrp: 1199, colors: [C.beige], description: "Airy linen-blend pants with a drawstring waist. Made for warm days.", material: "Linen-cotton blend · Relaxed fit", tags: ["linen", "summer", "pants"], isNew: true, popularity: 75, addedOn: "2026-10-12" }),

  // Chinos
  make({ id: "GR-1101", image: img.p29, name: "Khaki Slim Chinos", category: "Chinos", price: 949, mrp: 1299, colors: [C.khaki, C.navy], description: "Classic khaki chinos in soft stretch twill. The smart-casual all-rounder.", material: "97% cotton, 3% elastane · Slim fit", tags: ["chinos", "smart casual", "pants"], popularity: 85, addedOn: "2026-07-25" }),
  make({ id: "GR-1102", image: img.p30, name: "Stone Slim Chinos", category: "Chinos", price: 949, mrp: 1299, colors: [C.stone], description: "A cool stone shade that lightens up darker shirts and polos.", material: "97% cotton, 3% elastane · Slim fit", tags: ["chinos", "smart casual", "pants"], stock: "out", popularity: 62, addedOn: "2026-07-25" }),

  // Traditional Wear
  make({ id: "GR-1201", image: img.p31, name: "Ivory Cotton Kurta Set", category: "Traditional Wear", price: 1499, mrp: 1999, colors: [C.ivory], description: "A simple, elegant ivory kurta with matching churidar. Comfortable for long festive days.", material: "100% cotton · Kurta with churidar", tags: ["kurta", "festive", "ethnic"], best: true, popularity: 87, addedOn: "2026-09-01" }),
  make({ id: "GR-1202", image: img.p32, name: "Maroon Embroidered Silk-Blend Kurta", category: "Traditional Wear", price: 2199, mrp: 2999, colors: [C.maroon], description: "A rich maroon kurta with gold thread work along the placket, paired with ivory pyjama. Made for weddings.", material: "Silk blend · Gold thread embroidery · Kurta with pyjama", tags: ["kurta", "wedding", "festive", "ethnic", "embroidered"], isNew: true, popularity: 81, addedOn: "2026-11-08" }),
  make({ id: "GR-1203", image: img.p33, name: "Classic Veshti & Shirt Set", category: "Traditional Wear", price: 1099, mrp: 1399, colors: [C.white], description: "A crisp white cotton veshti with gold zari border and a matching shirt. The timeless choice for temple visits and family functions.", material: "100% cotton · Zari border veshti with shirt", tags: ["veshti", "dhoti", "pongal", "festive", "ethnic"], popularity: 73, addedOn: "2026-08-30" }),

  // Accessories
  make({ id: "GR-1301", image: img.p34, name: "Brown Leather Belt", category: "Accessories", price: 499, mrp: 699, colors: [C.brown, C.black], description: "A full-grain leather belt with a brushed silver buckle. Cut to fit on request in store.", material: "Genuine leather · 35 mm width", tags: ["belt", "leather"], best: true, popularity: 78, addedOn: "2026-06-15" }),
  make({ id: "GR-1302", image: img.p35, name: "Black Leather Bifold Wallet", category: "Accessories", price: 449, mrp: 599, colors: [C.black, C.brown], description: "A slim bifold with six card slots and a full-length note sleeve.", material: "Genuine leather", tags: ["wallet", "leather", "gift"], popularity: 66, addedOn: "2026-07-08" }),
  make({ id: "GR-1303", image: img.p36, name: "Steel Analog Watch", category: "Accessories", price: 1499, mrp: 2199, colors: [C.silver], description: "A clean black dial on a brushed steel bracelet. Dressy enough for formals, tough enough for daily wear.", material: "Stainless steel case and bracelet · Quartz movement", tags: ["watch", "gift"], isNew: true, popularity: 80, addedOn: "2026-11-02" }),
  make({ id: "GR-1304", image: img.p37, name: "Square Black Sunglasses", category: "Accessories", price: 399, mrp: 599, colors: [C.black], description: "Classic square frames with UV-protected dark lenses.", material: "Acetate frame · UV400 lenses", tags: ["sunglasses", "summer"], popularity: 64, addedOn: "2026-06-28" }),
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id.toLowerCase() === id.toLowerCase());
}

export function discountPercent(p: Pick<Product, "price" | "originalPrice">): number {
  if (p.originalPrice === undefined || p.originalPrice <= p.price) return 0;
  return Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
}

export function relatedProducts(p: Product, count = 4): Product[] {
  const same = PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category);
  const group = PRODUCTS.filter(
    (x) => x.id !== p.id && x.group === p.group && x.category !== p.category,
  );
  const rest = PRODUCTS.filter((x) => x.id !== p.id && x.group !== p.group).sort(
    (a, b) => b.popularity - a.popularity,
  );
  return [...same, ...group, ...rest].slice(0, count);
}

export const ALL_COLORS: ProductColor[] = (() => {
  const seen = new Map<string, ProductColor>();
  for (const p of PRODUCTS) for (const c of p.colors) if (!seen.has(c.name)) seen.set(c.name, c);
  return [...seen.values()].sort((a, b) => a.name.localeCompare(b.name));
})();

export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;
