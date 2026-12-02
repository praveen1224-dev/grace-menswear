/*
 * Editable shop content. Everything here is sample copy for the demo:
 * replace the placeholders with the store's confirmed details before going live.
 */

export const ANNOUNCEMENT = "Opening celebration offers in store · New festive arrivals now online";

export interface Offer {
  id: string;
  quantity: string;
  item: string;
  price: number;
  note: string;
  /** Shop link target: a group id from the catalogue. */
  group: "casual-shirts" | "trousers" | "t-shirts";
}

/** Sample opening offers taken from the shop's advert. Edit or remove freely. */
export const OFFERS: Offer[] = [
  { id: "shirts", quantity: "3", item: "Shirts", price: 999, note: "Pick any three from the offer rail", group: "casual-shirts" },
  { id: "pants", quantity: "3", item: "Pants", price: 999, note: "Mix formals and casuals", group: "trousers" },
  { id: "tees", quantity: "1", item: "T-Shirt", price: 99, note: "Everyday tees, starting price", group: "t-shirts" },
];

export const OFFER_DISCLAIMER =
  "Sample opening offers shown for demonstration. Available in store on selected styles while stocks last; prices and terms may change.";

export const CONTACT = {
  addressLines: ["[Shop address line 1]", "[Area, Town – PIN code]", "Tamil Nadu, India"],
  phone: "[+91 00000 00000]",
  whatsappNumber: "", // digits only with country code, e.g. 919999999999
  email: "[shop email address]",
  hours: [
    { days: "Monday – Saturday", time: "[9:30 am – 9:30 pm]" },
    { days: "Sunday", time: "[10:00 am – 9:00 pm]" },
  ],
  instagramHandle: "grace_mens._wear",
  instagramUrl: "https://www.instagram.com/",
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
