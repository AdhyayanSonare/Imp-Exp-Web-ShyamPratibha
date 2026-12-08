/* V2 editable content. Everything a future admin panel should change lives in data, never in components:
   this file plus src/site/data/pages.ts (COMPANY, ABOUT, CONTACT_PAGE) and src/site/data/catalogue.ts. */

import { ABOUT, COMPANY } from "../site/data/pages";

export { COMPANY };

/* Published on the live homepage; approved for reuse (PRODUCT.md › Evidence). */
export const STATS = [
  { value: 5000, suffix: "+", label: "Farmers and FPOs connected to our sourcing" },
  { value: 15, suffix: "+", label: "Countries we export to" },
  { value: 20, suffix: "+", label: "Commodities across four export categories" },
  { value: 10, suffix: "+", label: "Years in Indian agri and export trade" },
];

/* One statement: the lead reads bright, the rest steps back in a muted tone. */
export const ABOUT_INTRO = {
  label: "Who we are",
  lead: "Rooted in India, trusted by buyers worldwide.",
  text: "We source from farmers, FPOs and manufacturers, and handle inspection, paperwork and freight in-house, so importers deal with one team from enquiry to delivery.",
  link: { label: "Our story", to: "/about-us" },
};

export interface Director { name: string; role: string; text: string; photo: string }
/* Name–photo mapping confirmed on the live homepage; roles as published on the live About page. */
export const DIRECTORS: Director[] = ABOUT.leaders;

export interface Certificate { name: string; issuer: string; image?: string; href?: string }
/* No verified certificate scans yet. Add real ones here (or via the admin panel); the section shows an empty state until then. */
export const CERTIFICATES: Certificate[] = [];

export const WHY_US = [
  { title: "Quality-assured products", text: "Every consignment is inspected and graded against international standards and your approved sample." },
  { title: "Direct from farmers & FPOs", text: "Traceable, fresh and fairly priced, with no extra middlemen." },
  { title: "One supplier, many categories", text: "Agro, frozen, dehydrated, textiles and pharma in a single order." },
  { title: "Complete export paperwork", text: "Every document prepared by our team." },
  { title: "Sea and air, tracked", text: "Booked with trusted partners and tracked until it reaches you." },
  { title: "A network that answers", text: "Buyers and partners worldwide who help us read markets and respond fast." },
];

export const PRESENCE = [
  { title: "Nagpur, India", text: "Head office", lon: 79.09, lat: 21.15 },
  { title: "Dubai, UAE", text: "Office", lon: 55.27, lat: 25.2 },
];

export const QUOTE = {
  title: "Share your requirement. *Get a customised quote.*",
  text: "Tell us the product, grade, quantity and destination port, and our team will come back with a quotation.",
  points: ["Customised quotation", "Reliable support and assistance", "FOB, CFR or CIF terms"],
  products: ["Agriculture", "Fruits & Vegetables", "Dry Spices", "Grains, Pulses & Cereals", "Frozen Vegetables", "Dried & Dehydrated", "Cocopeat", "Makhana", "Nuts & Seeds", "Textile", "Pharmaceuticals", "EXIM Training"],
  whatsapp: "917249604373",
};
