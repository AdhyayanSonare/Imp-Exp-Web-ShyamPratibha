/* V2 editable content. Everything a future admin panel should change lives in data, never in components:
   this file plus src/site/data/pages.ts (COMPANY, ABOUT, CONTACT_PAGE) and src/site/data/catalogue.ts. */

import { ABOUT, COMPANY } from "../site/data/pages";
import { asset } from "../site/data/catalogue";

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

export interface Director { name: string; role: string; text: string; photo: string; cutout: string; profile: string }
const SLUGS = ["hemant-sonare", "amit-bhole", "sudhir-kachore", "deepak-wankhede"];
/* Name–photo mapping confirmed on the live homepage; roles as published on the live About page.
   `cutout` is the same portrait with the backdrop removed (Apple Vision), shown on the brand gradient. */
export const DIRECTORS: Director[] = ABOUT.leaders.map((d, i) => ({
  ...d, cutout: asset(`director-${i + 1}-cut.png`), profile: `/directors/${SLUGS[i]}`,
}));

/* Director profile pages. Facts from hemantsonare.com (biography and awards pages); add the
   accomplishments document and the profile deck here when they arrive. */
export interface DirectorProfile {
  slug: string; name: string; title: string; photo: string; cutout?: string; summary: string;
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
    cutout: asset("director-1-cut.png"),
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

/* Placeholder certificates, drawn in code and marked SAMPLE. Shown only while CERTIFICATES is empty;
   replace by adding real scans to CERTIFICATES (image = the scan). `style` picks the generated artwork. */
export interface SampleCertificate { name: string; scope: string; title: string; style: "band" | "arc"; accent: string }
export const SAMPLE_CERTIFICATES: SampleCertificate[] = [
  { name: "ISO 9001:2015", scope: "Quality Management System", title: "Certificate of Registration", style: "arc", accent: "#2c6fd1" },
  { name: "ISO 22000:2018", scope: "Food Safety Management", title: "Certificate of Registration", style: "band", accent: "#2b8ec9" },
  { name: "IEC Registration", scope: "Importer–Exporter Code", title: "Certificate of Importer–Exporter Code", style: "arc", accent: "#c7652c" },
  { name: "RCMC", scope: "Agro & Processed Food Exports", title: "Registration-cum-Membership Certificate", style: "band", accent: "#3a8f5a" },
  { name: "FSSAI Licence", scope: "Food Business Operator", title: "Licence to Operate", style: "arc", accent: "#5a6fb8" },
  { name: "Spices Registration", scope: "Exporter of Spices", title: "Certificate of Registration", style: "band", accent: "#b8442c" },
  { name: "GST Registration", scope: "Goods and Services Tax", title: "Registration Certificate", style: "arc", accent: "#6a5acd" },
];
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

/* The other three directors: only their published name, role and description, until fuller bios are supplied. */
PROFILES.push(...ABOUT.leaders.slice(1).map((d, i) => ({
  slug: SLUGS[i + 1], name: d.name, title: `Director, ${d.role}`, photo: d.photo, cutout: asset(`director-${i + 2}-cut.png`),
  summary: d.text, bio: [d.text], highlights: [], current: [], past: [], education: [], awards: [], documents: [], links: [],
})));
