import { Shield, Zap, Heart, Mail, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// 1. SITE — Brand identity, global URLs, and metadata
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
  /** Brand display name (uppercase in logo, used as-is elsewhere) */
  name: "TECHNYON",

  /** Short marketing tagline shown in footer and meta */
  tagline: "Engineered for Excellence",

  /** <title> tag — keep under 60 characters */
  title: "Technyon — Engineered for Excellence",

  /** Meta description — keep under 160 characters */
  description:
    "Technyon crafts premium projectors and massage guns that combine cutting-edge technology with exceptional build quality. Shop on Amazon and experience the difference.",

  /** Meta keywords — comma-separated */
  keywords:
    "Technyon, projectors, massage guns, 1080P projector, percussion massager, premium tech",

  /** Open Graph title */
  ogTitle: "Technyon — Engineered for Excellence",

  /** Open Graph description */
  ogDescription:
    "Premium projectors and massage guns engineered for those who refuse to compromise on quality.",

  /** Amazon storefront URL — update once your real store is live */
  amazonStoreUrl:
    "https://www.amazon.co.uk/s?me=A161RUNEUG288T&marketplaceID=A1F83G8C2ARO7P",

  /**
   * Resend "from" address.
   * Use onboarding@resend.dev while testing.
   * After verifying your domain in Resend, change to: "Technyon <hello@yourdomain.com>"
   */
  emailFrom: "Technyon Contact <onboarding@resend.dev>",

  /** Email address that receives contact form submissions */
  contactEmail: "argrouplondon7@gmail.com",

  /** Phone number displayed in the Contact section */
  phone: "+1 (800) TECHNYON",

  /** tel: href for the phone link */
  phoneHref: "tel:+18008324669",

  /** Location shown in the Contact section */
  location: "London, United Kingdom",

  /** Footer bottom-bar copyright text */
  copyright: "© 2026 Technyon. All rights reserved.",

  /** Footer bottom-bar secondary tagline */
  bottomTagline: "Engineered for Excellence — Built for You.",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 2. HERO SECTION
// ─────────────────────────────────────────────────────────────────────────────

export const HERO = {
  /** Badge chip above the headline */
  badge: "Premium Tech Brand",

  headline: {
    /** First line — plain text */
    line1: "Engineered for",
    /** Second line — rendered in gold italic */
    highlight: "Excellence.",
    /** Third line — rendered with gradient */
    line3: "Built for You.",
  },

  /** Paragraph below the headline */
  subheadline:
    "Technyon redefines what premium means — from cinema-grade 1080P projectors to precision-engineered massage guns. Trusted by thousands of Amazon customers who refuse to compromise on quality.",

  cta: {
    /** Primary (filled maroon) button */
    primary: "Shop on Amazon",
    /** Primary button destination */
    primaryHref: SITE.amazonStoreUrl,
    /** Ghost button label */
    secondary: "Explore Products",
    /** Ghost button anchor — points to the products section */
    secondaryHref: "#products",
  },

  /** Floating chips on the 3-D projector mockup */
  featureChips: ["1080P Full HD", "Smart Projection"],

  /** Scroll-indicator label at the bottom of the hero */
  scrollLabel: "Scroll",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 3. ABOUT SECTION
// ─────────────────────────────────────────────────────────────────────────────

export interface AboutFeature {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Icon and accent colour (hex) */
  color: string;
  /** Icon container background — semi-transparent version of color */
  iconBg: string;
  /** Icon container border colour */
  iconBorder: string;
  /** Card bottom-line gradient start colour */
  glow: string;
}

export const ABOUT_FEATURES: AboutFeature[] = [
  {
    icon: Shield,
    title: "Premium Engineering",
    description:
      "Every Technyon product passes a 47-point quality inspection before it reaches you. We use aerospace-grade materials and precision-tested components to ensure durability that outlasts the competition.",
    color: "#800020",
    iconBg: "rgba(128,0,32,0.15)",
    iconBorder: "#80002040",
    glow: "rgba(128,0,32,0.4)",
  },
  {
    icon: Zap,
    title: "Cutting-Edge Technology",
    description:
      "We don't follow trends — we set them. From advanced optical systems in our projectors to whisper-quiet motors in our massage guns, Technyon integrates the latest innovations into every product.",
    color: "#c8003a",
    iconBg: "rgba(200,0,58,0.15)",
    iconBorder: "#c8003a40",
    glow: "rgba(200,0,58,0.4)",
  },
  {
    icon: Heart,
    title: "Customer First",
    description:
      "A 99% satisfaction rate doesn't happen by accident. Our 1-year warranty, responsive support team, and hassle-free returns policy are a direct reflection of how much we value the people who choose Technyon.",
    color: "#d4a843",
    iconBg: "rgba(212,168,67,0.15)",
    iconBorder: "#d4a84340",
    glow: "rgba(212,168,67,0.4)",
  },
];

export const ABOUT = {
  /** Eyebrow badge */
  badge: "Our Promise",
  /** Section heading — "Stands Apart" renders in gold italic */
  heading: "Why Technyon Stands Apart",

  story: {
    /** Story block label */
    label: "Our Story",
    /** Story paragraph text */
    text: "Technyon was born from a belief that everyday tech should feel extraordinary. Frustrated by products that promised premium but delivered mediocre, our founders set out to build a brand where engineering integrity is non-negotiable. Every projector we ship delivers the cinematic clarity we obsessed over. Every massage gun we produce delivers the deep-tissue relief our athletes demanded. We don't cut corners, and we never will — because our customers deserve better.",
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 4. PRODUCTS SECTION
// ─────────────────────────────────────────────────────────────────────────────

export interface Product {
  id: number;
  name: string;
  /** Category ID used for filtering on the /products page */
  categoryId: "projector" | "massagegun";
  category: string;
  tagline: string;
  description: string;
  /** Short feature pills — keep to 4 items max */
  features: string[];
  /** Star rating out of 5 */
  rating: number;
  /** Display string shown next to rating — e.g. "2,847" */
  reviewCount: string;
  /** Full Amazon product URL */
  amazonUrl: string;
  /** CSS gradient string for the card image background */
  gradient: string;
  /** Hex accent colour for borders, highlights, and category badge */
  accentColor: string;
  /**
   * Path to the product image relative to /public.
   * Place your file at public/<image> and update this path.
   * Example: "/images/products/probeam-x1.jpg"
   */
  image: string;
  /** Show on homepage featured Products section */
  featured: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Technyon - HY300 Pro+",
    categoryId: "projector",
    category: "Smart Projector",
    tagline: "Portable home theater & outdoor projector with Android 11",
    description:
      "1080P Full HD WiFi projector with Android 11.0 and 12000 ANSI lumens. Screen mirroring for iOS and Android, plus HDMI and gaming compatibility for versatile home theater and outdoor entertainment.",
    features: [
      "1080P Full HD",
      "12000 ANSI Lumens",
      "Android 11.0",
      "Screen Mirroring",
    ],
    rating: 3.7,
    reviewCount: "668",
    amazonUrl:
      "https://www.amazon.co.uk/Technyon-1080P-Ultra-FHD-Compatible/dp/B0F7GJ1PBH/ref=sr_1_1?crid=9L5UY9K7TC92&dib=eyJ2IjoiMSJ9.jOaHaeLjDClb9Fp-6csa6Q.R1zVEuXDVSOXWs0l57j92sD9tHZcbyky4TA8bGXmlWM&dib_tag=se&keywords=technyon&qid=1747642535&sprefix=%2Caps%2C543&sr=8-1",
    gradient:
      "linear-gradient(135deg, rgba(128,0,32,0.4) 0%, rgba(10,0,5,0.95) 60%, rgba(200,0,58,0.2) 100%)",
    accentColor: "#c8003a",
    image: "/images/products/hy300pro.png",
    featured: true,
  },
  {
    id: 2,
    name: "Technyon - Massage Gun",
    categoryId: "massagegun",
    category: "Massage Gun",
    tagline: "Quiet percussion therapy for muscle recovery & pain relief",
    description:
      "99 speed settings and 8 interchangeable massage heads for targeted deep tissue recovery. Portable handheld design with quiet percussion technology and a carrying case — built for athletes and everyday pain relief.",
    features: [
      "99 Speed Settings",
      "8 Massage Heads",
      "Carrying Case",
      "Deep Tissue",
    ],
    rating: 4.5,
    reviewCount: "11",
    amazonUrl:
      "https://www.amazon.co.uk/Technyon-Massage-Gun-Deep-Tissue/dp/B0FFPKCYH5/ref=sr_1_1?dib=eyJ2IjoiMSJ9.lOREdyDrzwAnBW3MrA-tBg.SB1UASKhf8xM1iYWmQZnCJv-UJ0skjMIbBVmWUuS0ew&dib_tag=se&keywords=Technyon&qid=1765540518&s=computers&search-type=ss&sr=1-1-catcorr",
    gradient:
      "linear-gradient(135deg, rgba(212,168,67,0.2) 0%, rgba(10,0,5,0.95) 50%, rgba(128,0,32,0.35) 100%)",
    accentColor: "#d4a843",
    image: "/images/products/massagegun.png",
    featured: true,
  },
  {
    id: 3,
    name: "Technyon - HY300 Ultra",
    categoryId: "projector",
    category: "Smart Projector",
    tagline:
      "1080P Full HD WiFi projector for theater, outdoor movies & gaming",
    description:
      "1080P Full HD projector with 12000 lumens and Android 11.0. WiFi connectivity with screen mirroring for iOS and Android. Portable design for home theater, outdoor movies, and gaming with HDMI compatibility.",
    features: [
      "1080P Full HD",
      "12000 Lumens",
      "Android 11.0",
      "Portable Design",
    ],
    rating: 3.7,
    reviewCount: "178",
    amazonUrl:
      "https://www.amazon.co.uk/Technyon-Projector-Theater-Outdoor-Gaming/dp/B0F9VWG3DW/ref=sr_1_2?dib=eyJ2IjoiMSJ9.5MA7-XLtOebKO79Dvqr010E8PETF7NpSDZOAHK93GLc.lev0oGMXLR9LNMgBu0BIxxA6dYZ0nSXY7DJbNeXR2Qc&dib_tag=se&m=A161RUNEUG288T&marketplaceID=A1F83G8C2ARO7P&qid=1748608034&s=merchant-items&sr=1-2",
    gradient:
      "linear-gradient(135deg, rgba(128,0,32,0.3) 0%, rgba(10,0,5,0.95) 50%, rgba(212,168,67,0.15) 100%)",
    accentColor: "#800020",
    image: "/images/products/hy300ultra.png",
    featured: true,
  },
  {
    id: 4,
    name: "Technyon - HY260 Pro",
    categoryId: "projector",
    category: "1080P Smart Projector",
    tagline: "Android 14.0 smart projector with 12000 lumens for home theater & gaming",
    description:
      "Native 1080P Full HD with 4K support and 12000 lumens, running Android 14.0 with 5000+ built-in apps. Dual-band WiFi, Bluetooth 5.0, auto-focus, and ultra-portable design — HDMI, USB and AV compatible for home cinema, gaming, and business.",
    features: ["Android 14.0", "12000 Lumens", "1080P + 4K Support", "Auto Focus"],
    rating: 3.9,
    reviewCount: "17",
    amazonUrl:
      "https://www.amazon.co.uk/Projector-Android-Portable-Mirroring-Compatible/dp/B0FP9QG7NJ/ref=sr_1_6?dib=eyJ2IjoiMSJ9.5MA7-XLtOebKO79Dvqr01zurK3B61sNC80pYAjvXJQrGjHj071QN20LucGBJIEps.O4gd_2fBWDukrDgFv03nKNNqN21voIMMeUZX5BffsAY&dib_tag=se&keywords=Technyon&qid=1765540518&s=computers&search-type=ss&sr=1-6&th=1",
    gradient:
      "linear-gradient(135deg, rgba(200,0,58,0.35) 0%, rgba(10,0,5,0.95) 55%, rgba(128,0,32,0.25) 100%)",
    accentColor: "#c8003a",
    image: "/images/products/hy260pro.png",
    featured: false,
  },
  {
    id: 5,
    name: "Technyon - Massage Gun Heat & Cold",
    categoryId: "massagegun",
    category: "Heat & Cold Massage Gun",
    tagline: "Full-metal heat & cold therapy gun for deep tissue muscle relief",
    description:
      "5-level pressure-adaptive motor reaches 6mm deep with heat and cold therapy for enhanced recovery. Full-metal aluminium body, 4 waterproof silicone heads, 8-hour USB-C battery — 0.47kg with carry case included.",
    features: [
      "Heat & Cold Therapy",
      "5 Speed Levels",
      "4 Silicone Heads",
      "8hr Battery",
    ],
    rating: 5,
    reviewCount: "6",
    amazonUrl:
      "https://www.amazon.co.uk/Massage-Technyon-Full-Metal-Powerful-Massager/dp/B0GGDM2RJ5/ref=sr_1_3?dib=eyJ2IjoiMSJ9.5MA7-XLtOebKO79Dvqr01_WUIskbEhRkgzHXyMJ84qvGjHj071QN20LucGBJIEps.LuQtc-jD6LgVVfEi39fwZK5onB1u7XQjDti8vhIrok4&dib_tag=se&m=A161RUNEUG288T&marketplaceID=A1F83G8C2ARO7P&qid=1779104058&s=merchant-items&sr=1-3",
    gradient:
      "linear-gradient(135deg, rgba(212,168,67,0.25) 0%, rgba(10,0,5,0.95) 55%, rgba(200,0,58,0.2) 100%)",
    accentColor: "#d4a843",
    image: "/images/products/massagegunhc.png",
    featured: false,
  },
  {
    id: 6,
    name: "Technyon - Massage Gun",
    categoryId: "massagegun",
    category: "Portable Massage Gun",
    tagline: "Pressure-adaptive deep tissue relief in an ultra-portable package",
    description:
      "5-level pressure-adaptive motor reaches 6mm deep into muscles at under 45dB. Four waterproof silicone heads, 8-hour USB-C rechargeable battery, and a 0.47kg aluminium body — includes carry bag for gym, office, or travel.",
    features: [
      "5 Speed Levels",
      "4 Silicone Heads",
      "8hr Battery",
      "45dB Quiet Motor",
    ],
    rating: 5,
    reviewCount: "6",
    amazonUrl: "https://amzn.eu/d/0bLOwDCp",
    gradient:
      "linear-gradient(135deg, rgba(128,0,32,0.3) 0%, rgba(10,0,5,0.95) 50%, rgba(212,168,67,0.15) 100%)",
    accentColor: "#800020",
    image: "/images/products/massagegundt.png",
    featured: false,
  },
];

export const PRODUCTS_SECTION = {
  badge: "Product Line",
  heading: "Our Flagship Products",
  subheading:
    "Each product in the Technyon lineup is the result of months of engineering, testing, and refinement — built for people who expect the best.",
  /** "View All Products" button — points to /products page */
  viewAllLabel: "View All Products",
  viewAllHref: "/products",
} as const;

export const PRODUCT_CATEGORIES = [
  { id: "all", label: "All Products" },
  { id: "projector", label: "Projectors" },
  { id: "massagegun", label: "Massage Guns" },
] as const;

export const PRODUCTS_PAGE = {
  title: "Technyon Products — Full Lineup",
  description:
    "Browse the complete Technyon catalog. Premium projectors and percussion massage guns engineered for those who demand the best.",
  badge: "Full Lineup",
  heading: "All Products",
  subheading:
    "Every product in the Technyon catalog — filter by category to find your perfect match.",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 5. TESTIMONIALS SECTION
// ─────────────────────────────────────────────────────────────────────────────

export interface Testimonial {
  id: number;
  /** Star rating out of 5 */
  rating: number;
  /** The review body — plain text, no HTML entities needed */
  quote: string;
  /** Customer display name */
  name: string;
  /** Verification badge label */
  badge: string;
  /** Product they purchased — shown at the bottom of the card */
  product: string;
  /** Two-letter initials for the avatar placeholder */
  initials: string;
  /** Hex accent colour for avatar/quote icon */
  accentColor: string;
  /** Semi-transparent avatar background */
  bgColor: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    rating: 5,
    quote:
      "So this arrived this evening, took me a bit of time to set up. When i first plugged in, I couldn't see the screen well, turns out I just needed to adjust the leads. I wanted one to lay in bed at night, while waiting for my ASD children to go to sleep so I'm upstairs. Picture quality seems good, able to log in to Netflix and Disney so is a bonus. Can see quite well on my walls, good quality sound and picture. I'm quite happy with it.",
    name: "Caroline",
    badge: "Verified Purchase",
    product: "HY300 Pro+ — Smart Projector",
    initials: "C",
    accentColor: "#c8003a",
    bgColor: "rgba(200,0,58,0.15)",
  },
  {
    id: 2,
    rating: 5,
    quote:
      "Brilliant. Only downside is it runs outs of battery quick when used on the highest setting but other than that I can\u2019t fault. It relieves my aches in my muscles in my legs after being on my feet for a long time.",
    name: "Ml",
    badge: "Verified Purchase",
    product: "Massage Gun",
    initials: "M",
    accentColor: "#d4a843",
    bgColor: "rgba(212,168,67,0.15)",
  },
  {
    id: 3,
    rating: 4,
    quote:
      "Very good screen quality, the auto correction didn\u2019t work very well for me however it\u2019s easy to set a manual one, the speaker at 100 is very functional. The Bluetooth connection didn\u2019t work for my Sony over ear headphones however worked well with my Bluetooth IEMS with a slight glitch every hour or so. The item is heavy enough to resist being moved around and the build quality feels strong and high quality. Can\u2019t go wrong for \u00a350.",
    name: "Luke Wade",
    badge: "Verified Purchase",
    product: "HY300 Ultra — Smart Projector",
    initials: "LW",
    accentColor: "#800020",
    bgColor: "rgba(128,0,32,0.25)",
  },
];

export const TESTIMONIALS_SECTION = {
  badge: "Customer Reviews",
  heading: "What Our Customers Say",
  subheading:
    "Real words from real people who trust Technyon in their homes and daily lives.",
  /** Rating shown in the trust badge below the cards */
  averageRating: "4.8",
  /** Review count shown in the trust badge */
  totalReviews: "1,000+",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 6. STATS SECTION
// ─────────────────────────────────────────────────────────────────────────────

export interface Stat {
  /** The numeric target the count-up animation ends at */
  value: number;
  /** Text appended immediately after the number — e.g. "+", "%", "★" */
  suffix: string;
  /** Optional text prepended before the number */
  prefix?: string;
  /** Label shown below the number */
  label: string;
  /** Decimal places to show (default 0) */
  decimals?: number;
}

export const STATS: Stat[] = [
  { value: 10000, suffix: "+", label: "Units Sold" },
  { value: 4.8, suffix: "★", label: "Average Rating", decimals: 1 },
  { value: 99, suffix: "%", label: "Customer Satisfaction" },
  { value: 1, suffix: "-Year", label: "Warranty" },
];

// ─────────────────────────────────────────────────────────────────────────────
// 7. CONTACT SECTION
// ─────────────────────────────────────────────────────────────────────────────

export interface ContactInfoRow {
  icon: LucideIcon;
  label: string;
  value: string;
  /** Full href including scheme — null if not linkable */
  href: string | null;
}

export const CONTACT_INFO: ContactInfoRow[] = [
  {
    icon: Mail,
    label: "Email Us",
    value: SITE.contactEmail,
    href: `mailto:${SITE.contactEmail}`,
  },

  {
    icon: MapPin,
    label: "Location",
    value: SITE.location,
    href: null,
  },
];

export const CONTACT_SECTION = {
  badge: "Contact",
  heading: "Get In Touch",
  subheading:
    "Have a question about our products or just want to say hello? We'd love to hear from you.",

  /** Left column heading — "Every Question" renders in gold italic */
  leftHeading: {
    line1: "We're Here for",
    highlight: "Every Question",
  },

  /** Left column paragraph */
  leftDescription:
    "Whether you need help choosing the right product, have a warranty inquiry, or simply want to share your experience — our team is ready to assist. We typically respond within 24 hours on business days.",

  responseTime: {
    /** Bold prefix of the response-time note */
    boldText: "Fast response guaranteed.",
    /** Rest of the response-time note */
    body: "Our average reply time is under 24 hours during business hours (Mon–Fri, 9AM–6PM GMT).",
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 8. NAVBAR
// ─────────────────────────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
  /** Set true to open the link in a new tab */
  external?: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Products", href: "/#products" },
  { label: "Contact", href: "/#contact" },
];

export const NAVBAR = {
  /** CTA button shown on the right of the desktop navbar */
  cta: {
    label: "Shop on Amazon",
    href: SITE.amazonStoreUrl,
  },
  /** Accessible label for the hamburger button */
  menuOpenLabel: "Open menu",
  menuCloseLabel: "Close menu",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 9. FOOTER
// ─────────────────────────────────────────────────────────────────────────────

export interface SocialLink {
  /** Maps to an icon component in Footer.tsx — add new keys there too */
  key: "facebook" | "instagram" | "tiktok";
  label: string;
  href: string;
}

export const FOOTER_NAV = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Products", href: "/#products" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavLink[],

  products: [
    { label: "HY300 Pro+", href: "/#products" },
    { label: "HY300 Ultra", href: "/#products" },
    { label: "Massage Gun", href: "/#products" },
  ] satisfies NavLink[],

  support: [
    { label: "FAQ", href: "/faq" },
    { label: "Warranty", href: "/warranty" },
    { label: "Returns", href: "/returns" },
    { label: "Amazon Store", href: SITE.amazonStoreUrl, external: true },
  ] satisfies NavLink[],
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    key: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/share/1PoTqxTLgu/?mibextid=wwXIfr",
  },
  {
    key: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/technyon?igsh=Mmk2eGdmaXB4dHRj",
  },
  {
    key: "tiktok",
    label: "TikTok",
    href: "https://vt.tiktok.com/ZNdAujAY3/?page=TikTokShop",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// 10. FAQ PAGE
// ─────────────────────────────────────────────────────────────────────────────

export const FAQ_CATEGORIES = [
  "Products",
  "Orders & Amazon",
  "Support & Warranty",
  "Usage",
] as const;

export type FaqCategory = (typeof FAQ_CATEGORIES)[number];

export interface FaqItem {
  id: number;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  // Products
  {
    id: 1,
    category: "Products",
    question: "What products does Technyon make?",
    answer:
      "Technyon makes two premium product lines: cinema-grade projectors (HY300 Pro+, HY300 Ultra, HY260 Pro) and percussion massage guns (Technyon Massage Gun, Massage Gun Heat & Cold). Every product passes a 47-point quality inspection before it ships.",
  },
  {
    id: 2,
    category: "Products",
    question: "What resolution do Technyon projectors support?",
    answer:
      "All Technyon projectors output crisp 1080P Full HD. The HY300 Pro+ and HY300 Ultra deliver 12,000 lumens with Android 11.0, while the HY260 Pro runs Android 14.0 and also accepts 4K input signals for the sharpest possible downscaled picture.",
  },
  {
    id: 3,
    category: "Products",
    question: "How long do massage gun batteries last?",
    answer:
      "Battery life depends on the model and speed setting. The Technyon Massage Gun lasts up to 6 hours, the Massage Gun Heat & Cold up to 8 hours on a single charge. All models charge via USB-C.",
  },
  {
    id: 4,
    category: "Products",
    question: "Do Technyon projectors work in a lit room?",
    answer:
      "All Technyon projectors perform best in a darkened room. The HY300 Pro+ and HY300 Ultra (12,000 ANSI lumens) handle moderate ambient light well. For bright living rooms or daytime use, we recommend the HY260 Pro.",
  },
  // Orders & Amazon
  {
    id: 5,
    category: "Orders & Amazon",
    question: "Where can I buy Technyon products?",
    answer:
      'All Technyon products are sold exclusively through our official Amazon storefront. Shopping on Amazon gives you buyer protection, fast Prime shipping, and straightforward returns. Click "View on Amazon" on any product card to go directly to the listing.',
  },
  {
    id: 6,
    category: "Orders & Amazon",
    question: "How long does delivery take?",
    answer:
      "Standard delivery is 3–5 business days. Amazon Prime members typically receive orders in 1–2 business days. Expedited and same-day options may be available depending on your location.",
  },
  {
    id: 7,
    category: "Orders & Amazon",
    question: "Can I track my order?",
    answer:
      'Yes. Once your order ships, Amazon sends a tracking number via email. You can also track your order at any time in the "Returns & Orders" section of your Amazon account.',
  },
  // Support & Warranty
  {
    id: 8,
    category: "Support & Warranty",
    question: "What warranty comes with Technyon products?",
    answer:
      "Every Technyon product includes a 1-year limited warranty from the date of purchase, covering manufacturing defects and hardware failures under normal use. See our Warranty page for full coverage details and how to make a claim.",
  },
  {
    id: 9,
    category: "Support & Warranty",
    question: "My product arrived damaged — what do I do?",
    answer:
      "Contact us within 48 hours of delivery at " +
      SITE.contactEmail +
      " with your Amazon order number and photos of the damage. We will arrange an immediate replacement at no cost to you.",
  },
  {
    id: 10,
    category: "Support & Warranty",
    question: "How quickly does your support team respond?",
    answer:
      "Our average response time is under 24 hours during business hours (Mon–Fri, 9 AM–6 PM GMT). Emails received outside these hours are answered the next business day.",
  },
  // Usage
  {
    id: 11,
    category: "Usage",
    question: "What surface should I project onto?",
    answer:
      "Any flat, light-coloured wall works well. For the best picture quality, a dedicated projection screen (1.0–1.2 gain) is recommended. Textured or coloured walls will reduce contrast and colour accuracy.",
  },
  {
    id: 12,
    category: "Usage",
    question: "How often should I use a massage gun?",
    answer:
      "For general recovery, 10–15 minutes per muscle group per session is recommended. Daily use on sore or tight muscles is safe when applied at moderate intensity. Avoid direct contact with bones, joints, or injured tissue.",
  },
];

export const FAQ_PAGE = {
  title: "FAQ — Technyon",
  description:
    "Answers to the most common questions about Technyon projectors, massage guns, orders, warranty, and support.",
  badge: "Help Center",
  heading: "Frequently Asked",
  headingHighlight: "Questions",
  subheading:
    "Everything you need to know about Technyon products, orders, and support — all in one place.",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 11. WARRANTY PAGE
// ─────────────────────────────────────────────────────────────────────────────

export const WARRANTY_PAGE = {
  title: "Warranty Policy — Technyon",
  description:
    "Technyon's 1-year limited warranty. Learn what's covered, what's not, and how to make a claim.",
  badge: "1-Year Coverage",
  heading: "Warranty",
  headingHighlight: "Policy",
  subheading:
    "We stand behind every product we make. Here is exactly what our 1-year limited warranty covers and how to use it.",
  period: "1 Year",
  periodNote: "from the original purchase date on Amazon",
  covered: [
    "Manufacturing defects in materials and workmanship",
    "Hardware failures under normal, intended use",
    "Defective components (lens, motor, battery cells) present at delivery",
    "Firmware failures caused by factory software",
  ],
  notCovered: [
    "Physical damage from drops, impacts, or misuse",
    "Water or liquid damage",
    "Unauthorised modifications or third-party repairs",
    "Normal cosmetic wear such as scratches and scuffs",
    "Damage from using non-approved accessories or power sources",
    "Loss or theft",
  ],
  claimSteps: [
    {
      step: "01",
      title: "Contact Support",
      description:
        "Email " +
        SITE.contactEmail +
        " with your Amazon order number, a description of the fault, and clear photos or a short video.",
    },
    {
      step: "02",
      title: "Claim Review",
      description:
        "Our team reviews your claim within 2 business days and confirms whether the issue falls within warranty coverage.",
    },
    {
      step: "03",
      title: "Resolution",
      description:
        "Approved claims receive a free replacement unit or full refund, dispatched within 3–5 business days. In most cases you do not need to return the original.",
    },
  ],
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 12. RETURNS PAGE
// ─────────────────────────────────────────────────────────────────────────────

export const RETURNS_PAGE = {
  title: "Returns & Refunds — Technyon",
  description:
    "Technyon's 30-day hassle-free return policy. Learn how to initiate a return, what qualifies, and when to expect your refund.",
  badge: "30-Day Returns",
  heading: "Returns &",
  headingHighlight: "Refunds",
  subheading:
    "Not completely satisfied? We make returns simple and stress-free. Here is everything you need to know.",
  window: "30 Days",
  windowNote: "from the date of delivery",
  conditions: [
    {
      title: "Unopened / Unused Items",
      description:
        "Items returned in original, sealed packaging within 30 days qualify for a full refund with no questions asked.",
      eligible: true,
    },
    {
      title: "Defective or Damaged on Arrival",
      description:
        "Items that arrived defective or were damaged in transit qualify for a full refund or free replacement regardless of when the issue is reported, subject to warranty terms.",
      eligible: true,
    },
    {
      title: "Opened / Used Non-Defective Items",
      description:
        "Items that have been opened and used but are not defective are eligible for return within 30 days. A restocking fee of up to 15% may apply.",
      eligible: true,
    },
    {
      title: "Outside the 30-Day Window",
      description:
        "Returns requested after 30 days from delivery are not accepted unless covered under the 1-year warranty. See our Warranty page for details.",
      eligible: false,
    },
  ],
  steps: [
    {
      step: "01",
      title: "Contact Us",
      description:
        "Email " +
        SITE.contactEmail +
        " with your Amazon order number and the reason for your return. We respond within 4 business hours.",
    },
    {
      step: "02",
      title: "Ship the Item",
      description:
        "We provide a prepaid return label for defective items. For non-defective returns, return shipping costs are the buyer's responsibility.",
    },
    {
      step: "03",
      title: "Receive Your Refund",
      description:
        "Once we receive and inspect the return, your refund is processed within 2 business days. Funds appear in your account within 5–7 business days depending on your bank.",
    },
  ],
} as const;
