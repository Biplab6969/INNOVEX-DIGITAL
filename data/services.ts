import {
  AppWindow,
  BadgeIndianRupee,
  Blocks,
  BriefcaseBusiness,
  Brush,
  Camera,
  ChartNoAxesCombined,
  CodeXml,
  MapPin,
  Megaphone,
  Server,
  ShoppingBag,
  Smartphone,
  Store,
  Utensils,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  shortTitle?: string;
  description: string;
  icon: LucideIcon;
  category: string;
  outcomes: string[];
  features: string[];
  forWho: string[];
  process: string[];
};

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    description:
      "Distinctive, fast websites that make it easier for the right customers to discover and choose your business.",
    icon: AppWindow,
    category: "Digital experiences",
    outcomes: ["A clearer first impression", "A smoother path to enquiry", "A foundation that can grow"],
    features: ["Business and corporate websites", "Landing and campaign pages", "Responsive, accessible design", "Search-friendly foundations"],
    forWho: ["Hotels and resorts", "Restaurants and cafés", "Local businesses", "Growing brands"],
    process: ["Understand your offer and audience", "Shape the structure and visual direction", "Build, test and refine", "Launch with a clear handover"],
  },
  {
    slug: "full-stack-development",
    title: "Full-Stack Development",
    description:
      "Purpose-built web platforms and tools that bring useful workflows into one reliable digital home.",
    icon: CodeXml,
    category: "Technology",
    outcomes: ["Less repetitive work", "Clearer operational workflows", "Software shaped around your team"],
    features: ["Custom web applications", "Admin dashboards and portals", "Business automation", "Integrations scoped to your needs"],
    forWho: ["Startups", "Service businesses", "Multi-location teams", "Businesses with manual workflows"],
    process: ["Map the workflow", "Define a practical first release", "Develop and validate", "Iterate from real use"],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    description:
      "Online storefronts designed to make browsing, buying and managing orders feel straightforward.",
    icon: ShoppingBag,
    category: "Digital experiences",
    outcomes: ["A consistent shopping experience", "Better product discovery", "Simpler order management"],
    features: ["Online catalogues", "Product and collection pages", "Cart and checkout flows", "Order management foundations"],
    forWho: ["Retail stores", "Product brands", "Local makers", "Businesses expanding online"],
    process: ["Plan your catalogue", "Design the shopping journey", "Build and test key flows", "Prepare for launch"],
  },
  {
    slug: "digital-marketing",
    title: "SEO & Digital Marketing",
    description:
      "Build lasting visibility through SEO and reach the right audiences with focused digital marketing campaigns.",
    icon: ChartNoAxesCombined,
    category: "Growth",
    outcomes: ["A stronger organic and local presence", "More focused campaigns and audience targeting", "A practical way to measure growth"],
    features: ["Technical and on-page SEO", "Local search and Google Business Profile guidance", "Content and keyword recommendations", "Campaign and lead-generation planning"],
    forWho: ["Hotels and restaurants", "Shops and pharmacies", "Local service providers", "Tourism and retail businesses"],
    process: ["Review your goals and search presence", "Prioritize SEO and campaign opportunities", "Make improvements and launch campaigns", "Track results and refine the approach"],
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    description:
      "Consistent, on-brand social content that gives customers a reason to notice and remember you.",
    icon: Camera,
    category: "Growth",
    outcomes: ["A more consistent presence", "Content with a clear purpose", "A recognizable brand voice"],
    features: ["Content calendars", "Social media management", "Reels and short-form editing", "Campaign creative"],
    forWho: ["Hotels and resorts", "Cafés and restaurants", "Retail brands", "Businesses building local awareness"],
    process: ["Find your voice and themes", "Plan a realistic calendar", "Create and publish content", "Review and refine"],
  },
  {
    slug: "business-digital-setup",
    title: "Business Digital Setup",
    description:
      "Get the essential digital touchpoints in place so customers can find, contact and remember your business.",
    icon: Store,
    category: "Foundations",
    outcomes: ["Consistent business information", "Easier ways for customers to connect", "A stronger digital foundation"],
    features: ["Google Business Profile setup", "WhatsApp Business guidance", "Business email setup", "QR codes and digital menus"],
    forWho: ["New businesses", "Independent shops", "Hospitality teams", "Businesses bringing channels together"],
    process: ["Gather accurate business details", "Set up priority channels", "Check links and listings", "Share a simple upkeep guide"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description:
      "Useful mobile experiences for customers and teams, starting with the problem worth solving.",
    icon: Smartphone,
    category: "Technology",
    outcomes: ["A focused mobile experience", "Convenient customer journeys", "A sensible path from idea to release"],
    features: ["Customer applications", "Booking and enquiry apps", "Business applications", "Product planning and prototyping"],
    forWho: ["Hospitality businesses", "Booking-based services", "Startups", "Teams with a clear mobile use case"],
    process: ["Validate the need", "Map essential screens", "Build and test the core experience", "Plan release and next steps"],
  },
  {
    slug: "business-management-software",
    title: "Business Management Software",
    description:
      "Practical management tools for the everyday work behind hotels, resorts, restaurants, cafés, bars and shops.",
    icon: Blocks,
    category: "Technology",
    outcomes: ["A clearer view of daily operations", "Fewer disconnected processes", "Tools shaped for your business"],
    features: ["Hotel and resort reservations and operations", "Restaurant, café and bar POS and order workflows", "Table, menu and inventory management", "Billing and operational reporting"],
    forWho: ["Hotels and resorts", "Restaurants and cafés", "Bars and pubs", "Pharmacies, retail and distribution teams"],
    process: ["Understand current operations", "Prioritize essential workflows", "Prototype and build in stages", "Train, launch and improve"],
  },
  {
    slug: "branding-graphic-design",
    title: "Branding & Graphic Design",
    description:
      "A distinct and consistent visual identity, from the first brand impression to everyday campaign creative.",
    icon: Brush,
    category: "Creative",
    outcomes: ["A more recognizable identity", "Consistent visual communication", "Flexible creative assets"],
    features: ["Logo and identity design", "Brand guidelines", "Promotional posters and banners", "Digital marketing creatives"],
    forWho: ["New businesses", "Growing local brands", "Hospitality and food businesses", "Teams refreshing their identity"],
    process: ["Explore your audience and point of view", "Develop visual directions", "Refine a cohesive identity", "Prepare practical brand assets"],
  },
  {
    slug: "google-business-profile-setup",
    title: "Google Business Profile Setup",
    description:
      "Help nearby customers find accurate information about your business on Google Search and Maps.",
    icon: MapPin,
    category: "Foundations",
    outcomes: ["A complete local business profile", "Clear, consistent business details", "An easier path from discovery to contact"],
    features: ["Profile creation or setup support", "Business details, hours and categories", "Photos, services and contact links", "Guidance for reviews and ongoing updates"],
    forWho: ["Hotels and resorts", "Restaurants, cafés and bars", "Local shops and service providers", "New businesses building local visibility"],
    process: ["Confirm your business information", "Set up or improve your profile", "Review links, categories and details", "Share guidance for keeping it current"],
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance",
    description:
      "Keep your website current, reliable and ready to support your business after launch.",
    icon: Wrench,
    category: "Digital experiences",
    outcomes: ["A website that stays up to date", "Issues spotted before they disrupt visitors", "Ongoing support as your business changes"],
    features: ["Routine content and image updates", "Link, form and page checks", "Performance and security checks", "Backup and update coordination"],
    forWho: ["Businesses with an existing website", "Hotels, restaurants and cafés", "Growing local brands", "Teams without in-house web support"],
    process: ["Review your website and priorities", "Agree on a practical maintenance scope", "Make updates and run regular checks", "Share progress and next steps"],
  },
  {
    slug: "web-hosting-domain",
    title: "Web Hosting & Domain",
    description:
      "Get the essential hosting and domain services in place to keep your business website accessible online.",
    icon: Server,
    category: "Foundations",
    outcomes: ["A clear, reliable home for your website", "A domain that represents your business", "Support with the essentials behind your online presence"],
    features: ["Domain selection and registration guidance", "Website hosting setup", "SSL and domain connection", "Renewal and hosting support"],
    forWho: ["New businesses launching a website", "Businesses moving an existing website", "Hotels and hospitality teams", "Teams that want help managing web essentials"],
    process: ["Review your website and domain needs", "Choose suitable hosting and domain options", "Configure and test the setup", "Explain renewals and ongoing support"],
  },
  {
    slug: "google-meta-ads",
    title: "Google Ads & Meta Ads",
    description:
      "Plan and manage paid campaigns across Google, Facebook and Instagram to reach the audiences that matter to your business.",
    icon: Megaphone,
    category: "Growth",
    outcomes: ["Campaigns connected to clear business goals", "More focused audience and keyword targeting", "A practical way to measure campaign performance"],
    features: ["Google Search and display campaign setup", "Facebook and Instagram ad campaigns", "Audience, keyword and creative planning", "Conversion tracking and performance optimization"],
    forWho: ["Hospitality businesses", "Local service providers", "Retail and e-commerce brands", "Businesses ready to invest in paid campaigns"],
    process: ["Set goals and review your audience", "Choose platforms and campaign structure", "Launch with tracking in place", "Review results and optimize"],
  },
];

export const homepageServices = [
  services[0],
  services[1],
  services[3],
  services[4],
  services[5],
  services[6],
  services[7],
  services[8],
  services[9],
  services[10],
  services[11],
  services[12],
];

export const solutionIconMap = {
  app: BriefcaseBusiness,
  food: Utensils,
  billing: BadgeIndianRupee,
  creative: Brush,
} satisfies Record<string, LucideIcon>;
