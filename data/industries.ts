import {
  Building2,
  Coffee,
  Compass,
  HeartPulse,
  House,
  Landmark,
  ShoppingBasket,
  Utensils,
  type LucideIcon,
} from "lucide-react";

export type Industry = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  solutions: string[];
  icon: LucideIcon;
  imageClass: string;
  accent: string;
};

export const industries: Industry[] = [
  {
    slug: "hotels-resorts",
    title: "Hotels & Resorts",
    shortTitle: "Stay a little longer.",
    description: "Make it easy for guests to discover your property, explore their stay and start a booking conversation.",
    solutions: ["Hotel website and room showcases", "Reservation and enquiry flows", "WhatsApp booking enquiries", "Hotel operations and digital marketing"],
    icon: Building2,
    imageClass: "scene-hotel",
    accent: "lime",
  },
  {
    slug: "restaurants-cafes",
    title: "Restaurants & Cafés",
    shortTitle: "Good food. Better discovery.",
    description: "Turn a first look at your menu into an inviting reason to visit, order or come back.",
    solutions: ["QR menus and online ordering", "Restaurant and café websites", "POS and table workflows", "Social content and local campaigns"],
    icon: Coffee,
    imageClass: "scene-cafe",
    accent: "violet",
  },
  {
    slug: "bars-food-businesses",
    title: "Bars & Food Businesses",
    shortTitle: "Make every visit count.",
    description: "Create memorable digital touchpoints for food, beverage and experience-led businesses.",
    solutions: ["Digital menus and promotions", "Event and reservation enquiries", "Brand and campaign creative", "Social media planning"],
    icon: Utensils,
    imageClass: "scene-food",
    accent: "lime",
  },
  {
    slug: "pharmacies-medical-shops",
    title: "Pharmacies & Medical Shops",
    shortTitle: "Keep the essentials in reach.",
    description: "Bring clarity to your services, product discovery and the stock workflows your team relies on.",
    solutions: ["Inventory and expiry tracking", "Billing and stock reports", "Business website and listings", "Customer enquiry setup"],
    icon: HeartPulse,
    imageClass: "scene-pharmacy",
    accent: "violet",
  },
  {
    slug: "retail-shopping",
    title: "Retail & Shopping",
    shortTitle: "From storefront to everywhere.",
    description: "Connect your in-store business with a catalogue and customer experience that works online too.",
    solutions: ["E-commerce and online catalogues", "Inventory and billing tools", "Order management", "Local discovery and campaigns"],
    icon: ShoppingBasket,
    imageClass: "scene-retail",
    accent: "lime",
  },
  {
    slug: "travel-tourism",
    title: "Travel & Tourism",
    shortTitle: "Make the next trip easy to plan.",
    description: "Help travellers explore packages, understand the details and send an enquiry with confidence.",
    solutions: ["Travel websites and tour packages", "Booking enquiry systems", "Destination content", "Lead generation and local SEO"],
    icon: Compass,
    imageClass: "scene-travel",
    accent: "violet",
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    shortTitle: "Give every property its space.",
    description: "Present listings clearly and give interested buyers a direct path to the next conversation.",
    solutions: ["Property listing websites", "Lead capture and enquiry flows", "Digital brochures", "Local visibility campaigns"],
    icon: House,
    imageClass: "scene-realestate",
    accent: "lime",
  },
  {
    slug: "startups-enterprises",
    title: "Startups & Enterprises",
    shortTitle: "Build what comes next.",
    description: "Create a strong digital foundation and practical technology that can evolve with your business.",
    solutions: ["Product and company websites", "Custom apps and dashboards", "Brand systems", "Growth and launch campaigns"],
    icon: Landmark,
    imageClass: "scene-startup",
    accent: "violet",
  },
];
