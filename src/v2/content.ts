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

export interface Director { name: string; role: string; text: string; photo: string; profile?: string }
/* Name–photo mapping confirmed on the live homepage; roles as published on the live About page. */
export const DIRECTORS: Director[] = ABOUT.leaders.map((d) =>
  d.name === "Dr. Hemant Sonare" ? { ...d, profile: "/directors/hemant-sonare" } : d);

/* Director profile pages. Facts from hemantsonare.com (biography and awards pages); add the
   accomplishments document and the profile deck here when they arrive. */
export interface DirectorProfile {
  slug: string; name: string; title: string; photo: string; summary: string;
  bio: string[];
  highlights: { value: string; label: string }[];
  current: string[];
  past: string[];
  education: { degree: string; school: string; year?: string }[];
  awards: { year: string; name: string }[];
  /* The profile deck (PDF export of the PPT). Leave empty until the file is added under public/docs. */
  deck?: { href: string; label: string };
  documents: { label: string; href: string }[];
  links: { label: string; href: string }[];
}

export const PROFILES: DirectorProfile[] = [
  {
    slug: "hemant-sonare",
    name: "Dr. Hemant Shyam Sonare",
    title: "Director, Strategy & standards",
    photo: ABOUT.leaders[0].photo,
    summary: "A textile engineer, educator and first-generation entrepreneur with over two decades across education, garments, fashion, textiles and agriculture.",
    bio: [
      "Dr. Hemant Sonare guides Pratibhashyam's strategy and standards, so every export or domestic consignment meets the quality our global buyers expect.",
      "He has 22 years of experience across education, garments, fashion, textiles, media, promotion and events. As a first-generation entrepreneur he founded Texcellence Institute of Design and Texcellence Clothing International to educate and employ women from the weaker sections of society.",
      "Through Cotton Vidarbha he works on a farm-to-fashion incubation model for the region, and he has contributed to industry, youth, farmer and women's empowerment across Vidarbha.",
    ],
    highlights: [
      { value: "22", label: "Years across education, textiles and agriculture" },
      { value: "13", label: "Awards and recognitions since 2012" },
      { value: "19", label: "International universities visited for academic linkages" },
    ],
    current: [
      "President, Textile Association of India (Vidarbha)",
      "President, Maharashtra Pradesh Congress Committee (Industry Cell)",
      "Member, Chief Minister's Cotton Advisory Council, nominated by the Maharashtra State Commission for Agriculture and Prices",
      "Founder, Texcellence Institute of Design and Texcellence Clothing International",
    ],
    past: [
      "Regional Director, Maharashtra Economic Development Council",
      "Centre Exams Manager, Cambridge University",
      "Group Director, Wanjari Group of Institutions",
      "Vice President, Raisoni Group of Institutions",
      "Regional Head, Marketing and Development, ICFAI University",
      "Director, Lords Wear Pvt Ltd and Lords Academy of Fashion Technology",
      "Director, Maharashtra Chess Association",
      "Director, Maharashtra Disabled Cricket Association",
      "Vice President, Swarsadhana and Madhukarrao Bhakare Pratishthan",
    ],
    education: [
      { degree: "MBA", school: "Prof. Ram Meghe Institute of Technology & Research, Amravati University", year: "2021" },
      { degree: "PhD, Business Management", school: "Rashtrasant Tukadoji Maharaj Nagpur University", year: "2015" },
      { degree: "MBA, Marketing and HR", school: "DBACM, RTM Nagpur University" },
      { degree: "Bachelor of Textile Engineering", school: "College of Engineering & Technology, Akola" },
      { degree: "Diploma in Fashion Designing", school: "IITC, Mumbai", year: "1994" },
    ],
    awards: [
      { year: "2023", name: "Dronacharya Award" },
      { year: "2022", name: "News18 Lokmat Vidarbha Sanman Award" },
      { year: "2019", name: "Vidarbha Ratna Award" },
      { year: "2019", name: "Sakal Excellence Award" },
      { year: "2019", name: "Corona Warrior Award" },
      { year: "2018", name: "ASSOCON Social Impact Award" },
      { year: "2018", name: "Innovation in Agriculture Memento" },
      { year: "2017", name: "Nagpur Brand Leadership Award" },
      { year: "2016", name: "J. J. Randari Award, Textile Association of India" },
      { year: "2016", name: "Ginners Vision Award" },
      { year: "2015", name: "Warud Gaurav Sanman" },
      { year: "2012", name: "Krushibhushan Award" },
      { year: "2012", name: "Reality Kings Award" },
    ],
    documents: [
      { label: "Cotton Vidarbha presentation", href: "https://hemantsonare.com/assets/cotton_vidarbh_presentation.pdf" },
      { label: "Texcellence Institute of Design", href: "https://hemantsonare.com/assets/Texcellence_Institute_of_Design.pdf" },
    ],
    links: [
      { label: "hemantsonare.com", href: "https://hemantsonare.com/" },
      { label: "LinkedIn", href: "https://in.linkedin.com/in/drhemantsonare" },
      { label: "X", href: "https://x.com/DrHemantSonare" },
      { label: "YouTube", href: "https://www.youtube.com/@dr.hemantsonare8284" },
    ],
  },
];

export interface Certificate { name: string; issuer: string; image?: string; href?: string }
/* No verified certificate scans yet. Add real ones here (or via the admin panel); the section shows an empty state until then. */
export const CERTIFICATES: Certificate[] = [];

export const WHY_US = [
  { title: "Quality-assured products", text: "Every consignment is inspected and graded before dispatch, against international standards and the sample you approved." },
  { title: "Direct from farmers & FPOs", text: "We buy from farmers, FPOs and trusted manufacturers, so produce is traceable, fresh and fairly priced without extra middlemen." },
  { title: "One supplier, many categories", text: "Agriculture, grains, pulses, spices, frozen and dehydrated lines, textiles and pharmaceuticals, combined in a single order." },
  { title: "Complete export paperwork", text: "Invoices, packing lists, certificates of origin, phytosanitary certificates and customs clearance, prepared by our team." },
  { title: "Sea and air, tracked", text: "Freight booked with trusted partners on FOB, CFR or CIF terms and tracked until the container reaches you." },
  { title: "A network that answers", text: "International buyers, distributors and partners who help us read markets and respond quickly." },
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
