export type MoodId = "default" | "calm" | "bold" | "playful" | "luxurious";

export interface ServiceCategory {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  cardSummary: string;
  heading: string;
  intro: string;
  included: string[];
  whyItMatters?: string;
  deliverables?: string;
  specialFocus?: string;
  subDisciplines?: { name: string; description: string }[];
  accentHex: string;
  iconName: string;
  inHomeRing?: boolean;
}

export const SITE_META = {
  name: "Chromafolks & Co",
  shortName: "ChromaFolks",
  tagline: "Where Color Takes Flight.",
  altTaglines: [
    "Design with wings.",
    "Bold ideas. Beautifully built.",
    "Crafted in color. Built in 3D.",
    "Creative folks. Colorful results.",
  ],
  title: "Chromafolks & Co | Creative Design, 3D & Digital Agency",
  description:
    "Chromafolks & Co is a creative studio offering branding, web and app development, product and package design, 3D design, social media, and marketing design. Where color takes flight.",
  keywords: [
    "creative agency",
    "branding agency",
    "website design",
    "app development",
    "3D design studio",
    "package design",
    "product design",
    "social media design",
    "poster design",
    "billboard design",
  ],
  url: "https://chromafolks.com",
  email: "chromafolks@gmail.com",
  phone: "+91 00000 00000",
  location: "[City, Country]",
  workingHours: "Mon – Fri, 10:00 AM – 7:00 PM",
  availability: "Available · Next Slot Q1 2027",
};

export const BRAND_COLORS = {
  canvasLight: "#EFEFEF",
  rose: "#F76B9E",
  orchid: "#E98BD0",
  butter: "#FFF3A8",
  lavenderMist: "#FDEFFA",
  periwinkle: "#C9B8EA",
  peach: "#FFC4A8",
  skyBlue: "#74A9F0",
  blush: "#FFE4EE",
};

export const NAV_ITEMS = [
  { label: "HOME", href: "/" },
  { label: "SERVICES", href: "/services/" },
  { label: "PROCESS", href: "/process/" },
  { label: "FAQ", href: "/faq/" },
  { label: "ABOUT", href: "/about/" },
  { label: "CONTACT", href: "/contact/" },
];

export const HOME_SERVICES_RING: ServiceCategory[] = [
  {
    id: "brand-identity",
    slug: "brand-identity",
    title: "Brand & Identity",
    shortTitle: "Brand",
    cardSummary:
      "Strategy, logos, and visual systems that make you instantly recognizable.",
    heading: "Brands people remember.",
    intro:
      "Your brand is more than a logo. It's the feeling people get when they meet you. We help you define who you are, then express it with clarity and style.",
    included: [
      "Brand strategy and positioning",
      "Naming and taglines",
      "Logo design and logo systems",
      "Color palettes and typography",
      "Brand guidelines and style books",
      "Brand voice and messaging direction",
      "Stationery and collateral design",
      "Brand refresh and rebranding",
    ],
    whyItMatters:
      "A strong identity builds trust, sets you apart, and makes every future design decision easier.",
    deliverables:
      "Logo suite, brand guidelines document, color and type system, brand asset library.",
    accentHex: "#ec4899",
    iconName: "Sparkles",
    inHomeRing: true,
  },
  {
    id: "web-app",
    slug: "web-development",
    title: "Web & App Development",
    shortTitle: "Web & App",
    cardSummary:
      "Fast, beautiful, interactive digital products built to perform.",
    heading: "Websites that look incredible and perform even better.",
    intro:
      "Your website is your busiest salesperson and your most visible storefront. We design and build sites that are fast, intuitive, responsive, and memorable.",
    included: [
      "UI/UX design and wireframing",
      "Custom website design",
      "Responsive development (mobile, tablet, desktop)",
      "Interactive and 3D web experiences",
      "Landing pages and microsites",
      "E-commerce websites",
      "CMS integration",
      "Speed, accessibility, and SEO-friendly builds",
      "Maintenance and ongoing support",
    ],
    specialFocus:
      "Immersive web: we craft interactive, motion-rich, and 3D-enabled websites that turn visitors into engaged explorers.",
    accentHex: "#3b82f6",
    iconName: "Globe",
    inHomeRing: true,
  },
  {
    id: "product-package",
    slug: "product-package",
    title: "Product & Package Design",
    shortTitle: "Product & Package",
    cardSummary:
      "Designs that win attention on the shelf and in the hand.",
    heading: "Packaging that wins in the first three seconds.",
    intro:
      "On a crowded shelf or a busy screen, your package has seconds to make an impression. We design packaging and physical/digital products that tell your story and connect with users.",
    included: [
      "Product concept design and ideation",
      "Digital product and UI design",
      "Industrial and physical product visualization",
      "Packaging concept and structure design",
      "Label, wrap, box, bottle, pouch, and sleeve design",
      "Unboxing experience design",
      "3D packaging mockups, renders, and print-ready production files",
    ],
    accentHex: "#f59e0b",
    iconName: "Package",
    inHomeRing: true,
  },
  {
    id: "3d-studio",
    slug: "3d-studio",
    title: "3D Design Studio",
    shortTitle: "3D Studio",
    cardSummary:
      "Realistic assets, environments, and characters brought to life.",
    heading: "Bring your ideas into the third dimension.",
    intro:
      "Our 3D team creates assets, worlds, and characters with realism, personality, and technical precision.",
    subDisciplines: [
      {
        name: "3D Asset Design",
        description:
          "Props, products, and objects modeled, textured, and optimized for rendering, games, AR/VR, or the web.",
      },
      {
        name: "3D Realistic Environment Design",
        description:
          "Immersive interiors, exteriors, landscapes, and scenes with realistic lighting, materials, and atmosphere.",
      },
      {
        name: "3D Character Design",
        description:
          "Stylized or realistic characters, from concept and sculpt to rig-ready models, built to carry your brand's personality.",
      },
    ],
    included: [
      "Product visualization and animation",
      "Architectural and spatial visualization",
      "Web-optimized 3D models",
      "AR/VR-ready assets",
      "Motion graphics and 3D animation",
    ],
    accentHex: "#8b5cf6",
    iconName: "Box",
    inHomeRing: true,
  },
  {
    id: "social-marketing",
    slug: "social-marketing",
    title: "Social & Marketing Design",
    shortTitle: "Social & Marketing",
    cardSummary: "Content, campaigns, and ads that stop the scroll.",
    heading: "Campaigns and social presence that work as hard as you do.",
    intro:
      "Good advertising grabs attention. Great advertising earns action. We handle the creative side of your social presence and create campaign visuals that are bold, clear, and built to convert.",
    included: [
      "Social media strategy and content planning",
      "Post, carousel, reel, and story design",
      "Brand-consistent templates & content calendars",
      "Digital ad creatives (social, display, video)",
      "Campaign concepts, landing pages & visual direction",
      "Marketing collateral: brochures, flyers, decks, email designs",
    ],
    accentHex: "#10b981",
    iconName: "Megaphone",
    inHomeRing: true,
  },
  {
    id: "print-outdoor",
    slug: "print-outdoor",
    title: "Print & Outdoor Design",
    shortTitle: "Print & Outdoor",
    cardSummary:
      "Posters, billboards, and print media with real-world impact.",
    heading: "Make a real-world impact.",
    intro:
      "Digital is vital, but print and outdoor still command attention. We design pieces that stand out in the physical world.",
    included: [
      "Poster design",
      "Billboard and outdoor advertising design",
      "Brochures, catalogues, and flyers",
      "Business cards and stationery",
      "Banners, standees, and signage",
      "Event and exhibition graphics",
      "Print-ready production files",
    ],
    accentHex: "#ef4444",
    iconName: "Layers",
    inHomeRing: true,
  },
];

export const ALL_SERVICES_DETAILED: ServiceCategory[] = [
  HOME_SERVICES_RING[0],
  HOME_SERVICES_RING[1],
  {
    id: "app-development",
    slug: "app-development",
    title: "App Development",
    shortTitle: "App Dev",
    cardSummary: "Mobile and web applications built around real people.",
    heading: "Apps designed around real people.",
    intro:
      "We design and develop mobile and web applications with clean interfaces, smooth interactions, and solid engineering underneath.",
    included: [
      "App concept and product strategy",
      "UX research and user flows",
      "UI design and prototyping",
      "iOS, Android, and cross-platform development",
      "Web applications and dashboards",
      "API integration and backend support",
      "Testing, launch, and updates",
    ],
    accentHex: "#06b6d4",
    iconName: "Smartphone",
  },
  {
    id: "product-design",
    slug: "product-design",
    title: "Product Design",
    shortTitle: "Product",
    cardSummary: "Products worth picking up, balancing form and function.",
    heading: "Products worth picking up.",
    intro:
      "Great products balance form, function, and feeling. We help you visualize, refine, and present products that connect with users.",
    included: [
      "Product concept design and ideation",
      "Digital product and UI design",
      "Industrial and physical product visualization",
      "3D product modeling and rendering",
      "Prototype visualization and presentation assets",
    ],
    accentHex: "#f59e0b",
    iconName: "Cpu",
  },
  {
    id: "package-design",
    slug: "package-design",
    title: "Package Design",
    shortTitle: "Packaging",
    cardSummary: "Packaging that wins in the first three seconds.",
    heading: "Packaging that wins in the first three seconds.",
    intro:
      "On a crowded shelf or a busy screen, your package has seconds to make an impression. We design packaging that tells your story and drives the purchase.",
    included: [
      "Packaging concept and structure design",
      "Label and wrap design",
      "Box, bottle, pouch, and sleeve design",
      "Unboxing experience design",
      "3D packaging mockups and renders",
      "Print-ready production files",
    ],
    accentHex: "#d97706",
    iconName: "Package",
  },
  HOME_SERVICES_RING[3],
  {
    id: "social-media",
    slug: "social-media",
    title: "Social Media Management & Design",
    shortTitle: "Social Media",
    cardSummary: "A social presence that works as hard as you do.",
    heading: "A social presence that works as hard as you do.",
    intro:
      "We handle the creative side of your social presence so you can focus on running your business.",
    included: [
      "Social media strategy and content planning",
      "Post, carousel, reel, and story design",
      "Brand-consistent templates",
      "Content calendars",
      "Community engagement guidance",
      "Performance review and optimization",
    ],
    accentHex: "#10b981",
    iconName: "Share2",
  },
  {
    id: "advertisement-marketing",
    slug: "advertisement-marketing",
    title: "Advertisement & Marketing Design",
    shortTitle: "Advertising",
    cardSummary: "Campaigns that stop the scroll and earn action.",
    heading: "Campaigns that stop the scroll.",
    intro:
      "Good advertising grabs attention. Great advertising earns action. We create campaign visuals that are bold, clear, and built to convert.",
    included: [
      "Digital ad creatives (social, display, video)",
      "Campaign concepts and visual direction",
      "Marketing collateral: brochures, flyers, decks, email designs",
      "Landing page design for campaigns",
      "Brand marketing kits",
    ],
    accentHex: "#f43f5e",
    iconName: "Megaphone",
  },
  HOME_SERVICES_RING[5],
  {
    id: "other-2d-3d",
    slug: "custom-creative",
    title: "All Other 2D & 3D Creative Work",
    shortTitle: "Custom 2D/3D",
    cardSummary: "Illustrations, icons, motion graphics, and custom assets.",
    heading: "Have something unique in mind?",
    intro:
      "If it's creative, visual, or digital, chances are we can build it. Illustrations, icons, infographics, presentations, motion graphics, custom digital assets, and more. Tell us what you need.",
    included: [
      "Custom illustrations & editorial art",
      "Iconography & visual systems",
      "Infographics & pitch presentations",
      "Motion graphics & animated explainers",
      "Bespoke 2D and 3D digital assets",
    ],
    accentHex: "#6366f1",
    iconName: "Wand2",
  },
];

export const WHY_CHROMAFOLKS = [
  {
    title: "One team, every discipline.",
    description:
      "Branding, 3D, development, and marketing under one roof means consistency and speed.",
  },
  {
    title: "Design with purpose.",
    description:
      "Every choice ties back to your goals, your audience, and your business.",
  },
  {
    title: "Future-ready craft.",
    description:
      "We work in 2D and 3D, on screens and in print, so your brand is ready wherever it appears.",
  },
  {
    title: "Collaboration, not black boxes.",
    description:
      "You'll see progress at every stage and have a voice throughout.",
  },
  {
    title: "Detail obsession.",
    description:
      "We sweat the small stuff so your audience feels the big picture.",
  },
  {
    title: "Built to perform.",
    description:
      "Beautiful isn't enough. We design for clarity, conversion, and long-term growth.",
  },
];

export const PROCESS_STAGES = [
  {
    step: "01",
    name: "Discover",
    summary:
      "We start by listening. We learn about your business, audience, goals, competitors, and ambitions through a kickoff call and a detailed brief.",
    deliverable: "You receive: a project summary and clear scope.",
  },
  {
    step: "02",
    name: "Define",
    summary:
      "We turn insights into direction through strategy, moodboards, creative concepts, and a project roadmap.",
    deliverable: "You receive: a creative direction and timeline.",
  },
  {
    step: "03",
    name: "Design",
    summary:
      "Our designers and artists bring the direction to life with concepts, layouts, 3D explorations, and prototypes. You review, and we refine together.",
    deliverable: "You receive: design presentations and revision rounds.",
  },
  {
    step: "04",
    name: "Develop",
    summary:
      "For web, app, and 3D projects, we build, texture, code, test, and optimize.",
    deliverable: "You receive: working builds, staging links, and previews.",
  },
  {
    step: "05",
    name: "Deliver",
    summary:
      "We finalize, hand over files, train your team if needed, and launch. We stay available afterward.",
    deliverable:
      "You receive: final assets, source files, documentation, and post-launch support.",
  },
];

export const WHO_WE_CREATE_FOR = [
  "Startups launching with a strong identity from day one.",
  "Growing businesses that have outgrown their original look.",
  "Established companies ready to modernize or expand digitally.",
  "Entrepreneurs and creators building personal or product brands.",
  "Agencies and studios needing a reliable creative or technical partner.",
];

export const OUR_PROMISE = [
  "Honest communication, always.",
  "Original work, never recycled templates.",
  "Clear timelines and transparent pricing.",
  "Revisions built into every project.",
  "Your vision, elevated.",
];

export const STUDIO_CONCEPTS = [
  {
    id: "solis-roast",
    tag: "Studio Concept",
    category: "Brand Identity",
    title: "Solis Botanical Coffee",
    description:
      "A fictional specialty coffee identity exploring warm earth gradients, custom wordmark geometry, and tactile cup sleeves.",
    palette: ["#2A1B14", "#D97706", "#FDE68A", "#FAF7F2"],
  },
  {
    id: "aether-elixir",
    tag: "Studio Concept",
    category: "Packaging & 3D",
    title: "Aether Glass Elixir",
    description:
      "Iridescent glass bottle packaging concept with embossed typography and studio-lit 3D render exploration.",
    palette: ["#1E1B4B", "#818CF8", "#F472B6", "#F5F3FF"],
  },
  {
    id: "kinetic-type",
    tag: "Studio Concept",
    category: "Poster Series",
    title: "Chromatic Type Series",
    description:
      "Experimental print and outdoor poster explorations pushing tight brutalist display type against soft prism gradients.",
    palette: ["#141418", "#EC4899", "#3B82F6", "#F4F4F5"],
  },
  {
    id: "pulse-flow",
    tag: "Studio Concept",
    category: "Concept App UI",
    title: "Pulse Creative OS",
    description:
      "A minimal spatial workspace interface concept for creative teams managing 3D assets, moodboards, and sprint reviews.",
    palette: ["#0F172A", "#2DD4BF", "#38BDF8", "#F8FAFC"],
  },
];

export const MOOD_PALETTES: {
  id: MoodId;
  name: string;
  vibe: string;
  swatches: string[];
  recommendedFor: string;
}[] = [
  {
    id: "default",
    name: "Prism Studio",
    vibe: "Luminous, fresh, balanced spectrum",
    swatches: ["#141418", "#60A5FA", "#C084FC", "#F472B6", "#FBBF24"],
    recommendedFor: "Creative studios, modern SaaS, digital-first brands",
  },
  {
    id: "calm",
    name: "Calm Horizon",
    vibe: "Airy teal, sea-glass & soft sky",
    swatches: ["#0F1F24", "#38BDF8", "#2DD4BF", "#818CF8", "#A7F3D0"],
    recommendedFor: "Wellness, fintech, clean tech, mindful products",
  },
  {
    id: "bold",
    name: "Bold Electric",
    vibe: "High-energy coral, tangerine & violet",
    swatches: ["#1A0B10", "#FB7185", "#F97316", "#A855F7", "#FACC15"],
    recommendedFor: "Disruptor startups, streetwear, entertainment, campaigns",
  },
  {
    id: "playful",
    name: "Playful Pop",
    vibe: "Warm buttercream, mint & bubblegum",
    swatches: ["#1B1626", "#F472B6", "#FBBF24", "#34D399", "#60A5FA"],
    recommendedFor: "Consumer apps, food & beverage, creator brands",
  },
  {
    id: "luxurious",
    name: "Luxurious Gold",
    vibe: "Champagne gold, amber & deep espresso",
    swatches: ["#181512", "#D4AF37", "#B45309", "#9333EA", "#FCD34D"],
    recommendedFor: "Hospitality, fine fragrance, architectural & bespoke goods",
  },
];

export const PRICING_MODELS = [
  {
    title: "Project-Based",
    badge: "Fixed Scope",
    description:
      "Fixed scope, fixed timeline, fixed price. Best for branding, websites, packaging, and 3D projects.",
    highlights: [
      "Clear milestone schedule",
      "Defined revision rounds",
      "Full source file ownership upon completion",
    ],
  },
  {
    title: "Monthly Creative Partnership",
    badge: "Retainer",
    description:
      "A dedicated creative team on retainer for ongoing design, social media, marketing, and development needs.",
    highlights: [
      "Priority turnaround & weekly syncs",
      "Cross-discipline access (2D, 3D & code)",
      "Flexible monthly creative queue",
    ],
  },
  {
    title: "Custom Packages",
    badge: "Tailored Bundle",
    description:
      'Combine services into a tailored bundle, such as "Launch Package" (brand + website + social kit).',
    highlights: [
      "Cohesive launch from day one",
      "Unified creative direction",
      "Bundled timeline & transparent quote",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: "What services does Chromafolks & Co offer?",
    a: "Branding, web and app development, product and package design, 3D design, social media, advertising, marketing design, and print and outdoor media.",
  },
  {
    q: "Do you work with startups and small businesses?",
    a: "Yes. We love helping new brands launch with a strong foundation.",
  },
  {
    q: "How long does a typical project take?",
    a: "Logos and identity usually take 2–4 weeks. Websites take 4–10 weeks. 3D and app projects vary by complexity. We'll give a clear timeline in your proposal.",
  },
  {
    q: "Do I own the final designs?",
    a: "Yes. Upon full payment, you receive full rights and source files.",
  },
  {
    q: "How many revisions are included?",
    a: "Each project includes defined revision rounds, outlined in your proposal.",
  },
  {
    q: "Can you handle both design and development?",
    a: "Absolutely. That's our core strength: one team, start to finish.",
  },
  {
    q: "Do you create 3D and interactive websites?",
    a: "Yes. Immersive web design is one of our specialties.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes, through maintenance and monthly partnership plans.",
  },
  {
    q: "How do we get started?",
    a: "Fill out the contact form or book a call. We'll respond within 24 hours.",
  },
];
