import darAttarImage from "@/assets/darattar-home.png.asset.json";
import heoMedImage from "@/assets/heomed-home.png.asset.json";

export const CONTACT_EMAIL = "hello@launchly.co";

export const brandBanner = {
  tagline: "Better traffic. Stronger stores. Faster growth.",
};

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
];

export type ServiceKey = "shopify" | "ads";

export const services: Record<
  ServiceKey,
  { tag: string; title: string; blurb: string; items: { title: string; text: string }[] }
> = {
  shopify: {
    tag: "01 — Build",
    title: "Shopify Web Development",
    blurb:
      "Fast, custom storefronts engineered to convert. From a fresh theme to complex integrations, we build the store your brand deserves.",
    items: [
      { title: "Custom themes", text: "Bespoke Online Store 2.0 themes and sections your team can edit without code." },
      { title: "Apps & integrations", text: "Custom apps, ERP, CRM and 3PL integrations, checkout extensions and Shopify Functions." },
      { title: "Conversion UX/UI", text: "Product pages, carts and navigation redesigned around how your customers actually buy." },
      { title: "Speed & performance", text: "Core Web Vitals audits, image and script optimisation, leaner theme code." },
    ],
  },
  ads: {
    tag: "02 — Grow",
    title: "Media Buying & Paid Ads",
    blurb:
      "Paid campaigns run by people who understand your store. We turn ad spend into customers, then scale what works.",
    items: [
      { title: "Campaign management", text: "Meta, TikTok and Google campaigns planned, launched and managed end to end." },
      { title: "Audience research", text: "Customer data, creative angles and testing frameworks to find who buys." },
      { title: "Budget optimisation", text: "Daily optimisation and smart budget allocation across channels and funnels." },
      { title: "Tracking & reporting", text: "Server-side tracking, clean attribution and reports focused on profit, not likes." },
    ],
  },
};

export const capabilities = [
  "Shopify Plus", "Theme development", "Meta Ads", "TikTok Ads", "Google Ads", "Checkout extensions",
  "Conversion tracking", "CRO", "Shopify Functions", "Creative testing", "Core Web Vitals", "Analytics",
];

export const workSection = {
  intro: "Selected storefronts and websites, with a closer look at the customer journey.",
  beforeLabel: "Before",
  afterLabel: "After",
  linkLabel: "Visit live site",
};

export const caseStudies = [
  {
    name: "Dar Attar",
    url: "https://darattar.com/",
    image: darAttarImage.url,
    summary: "A fragrance storefront built around discovery and a clearer path to purchase.",
    focusLabel: "Conversion rate",
    conversionResult: { before: 1.7, after: 4 },
    salesResult: null,
    conversionFocus: [
      { title: "Product discovery", text: "Discovery sets and scent collections help shoppers explore the range." },
      { title: "Path to purchase", text: "A storefront centred on moving from fragrance discovery to purchase." },
    ],
  },
  {
    name: "HeoMed",
    url: "https://heomed.com/",
    image: heoMedImage.url,
    summary: "Media buying and a bilingual website for a medical-supplies brand.",
    focusLabel: "Media buying",
    conversionResult: null,
    salesResult: { multiplier: 3, label: "Sales growth" },
    conversionFocus: [
      { title: "Paid media", text: "Media buying focused on the brand's medical-supplies offering." },
      { title: "Destination", text: "A bilingual website presenting certified equipment and technical support." },
    ],
  },
];

export const steps = [
  { n: "01", title: "Audit", text: "We review your store, tracking and ad accounts to find where revenue is leaking." },
  { n: "02", title: "Plan", text: "A clear roadmap that ties development work and campaigns to the same goals." },
  { n: "03", title: "Build & launch", text: "We ship store improvements and launch campaigns in tight, measurable sprints." },
  { n: "04", title: "Scale", text: "Weekly optimisation and reporting, then we scale the winners." },
];

export const faqs = [
  { q: "Do I need to use both services?", a: "No. Many clients start with one. The two work best together, because the store and the ads are built around the same goals and data." },
  { q: "Do you work with existing Shopify stores?", a: "Yes. We improve existing stores as often as we build new ones, from small UX fixes to full theme rebuilds." },
  { q: "Which ad platforms do you manage?", a: "Mainly Meta (Facebook and Instagram), TikTok and Google. We recommend channels based on your product and audience." },
  { q: "How do we get started?", a: "Book a free strategy call. We'll look at your store and ad accounts and suggest the highest-impact first steps." },
];

// Client logos strip. `real: false` entries are placeholder brands — replace with real clients.
export const clientLogos = [
  { name: "Dar Attar", real: true },
  { name: "HeoMed", real: true },
  { name: "Nordvik", real: false, style: "font-serif tracking-[0.3em] uppercase" },
  { name: "lumora", real: false, style: "font-display font-bold lowercase tracking-tight" },
  { name: "PEAK&CO", real: false, style: "font-mono font-semibold tracking-widest" },
  { name: "Saffra", real: false, style: "font-serif italic font-semibold" },
  { name: "Velto", real: false, style: "font-display font-semibold uppercase tracking-wide" },
  { name: "oasis home", real: false, style: "font-sans font-light tracking-[0.2em] lowercase" },
];
