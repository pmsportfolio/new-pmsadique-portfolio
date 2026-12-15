export type BoardFilter =
  | "Social Media Creatives"
  | "Branding & Logos"
  | "Web Development"
  | "SEO & Ads";

export interface BoardWorkItem {
  id: string;
  title: string;
  subtitle: string;
  companyName?: string;
  description: string;
  fullDetails?: string;
  image: string;
  imageAlt: string;
  galleryImages?: string[];
  liveUrl?: string;
  deliverables: string[];
  tools: string[];
  isPlaceholder: boolean;
}

export interface PortfolioBoard {
  id: BoardFilter;
  titleWhite: string;
  titleAccent: string;
  aspectClass: "aspect-[4/5]" | "aspect-[4/3]";
  items: BoardWorkItem[];
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName:
    | "Palette"
    | "Film"
    | "Megaphone"
    | "Code2"
    | "SearchCheck"
    | "Share2";
}

export interface SkillTool {
  name: string;
  category: "Design" | "Motion" | "Development" | "Growth";
  summary: string;
  shortCode: string;
}

export interface AgencyExperience {
  name: string;
  focus: string;
  summary: string;
  highlights: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: "SEO" | "Digital Marketing" | "Web Development" | "Design";
  datePublished: string;
  readTime: string;
  summary: string;
  sections: { heading: string; body: string }[];
  isDraftPlaceholder: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

/**
 * Editable portfolio configuration.
 * Update personal contact details, WhatsApp number, social URLs,
 * and showcase image paths from this single file.
 */
export const siteConfig = {
  brandName: "SADiQUE.",
  fullName: "Muhammed Sadique",
  roleTitle: "Creative Designer, Web Developer & Digital Marketer",
  tagline: "Creative Digital Professional.",
  domain: "pmsadique.in",
  siteUrl: "https://pmsadique.in",
  heroBadgeTop: "PORTFOLIO",
  heroDisplayTitle: "Muhammed Sadique",
  heroBottomBadge: "MUHAMMED SADIQUE",
  heroDescription:
    "I create meaningful digital experiences through creative design, modern websites and strategic marketing.",
  heroImage: "/images/profile-placeholder.svg",
  heroImageAlt: "Muhammed Sadique — Creative portrait placeholder",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@pmsadique.in",
    whatsappNumber:
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "910000000000",
    whatsappDisplay:
      process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "+91 00000 00000 (Editable)",
    whatsappPrefill:
      "Hi Muhammed Sadique, I visited pmsadique.in and would like to discuss a project.",
    location: "Manjeri, Malappuram, Kerala · Available Worldwide",
    availability: "Open for freelance & agency collaborations",
    responseTime: "Typically replies within 24 hours",
  },
  socialLinks: [
    {
      label: "Instagram",
      href: "https://instagram.com/your-handle",
      handle: "@your-handle",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/your-profile",
      handle: "linkedin.com/in/your-profile",
    },
    {
      label: "Behance",
      href: "https://behance.net/your-portfolio",
      handle: "behance.net/your-portfolio",
    },
    {
      label: "GitHub",
      href: "https://github.com/your-username",
      handle: "github.com/your-username",
    },
  ] satisfies SocialLink[],
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Service", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const boardFilters: BoardFilter[] = [
  "Web Development",
  "Branding & Logos",
  "Social Media Creatives",
  "SEO & Ads",
];

/**
 * Framed Behance-style portfolio boards.
 * Replace images in /public/images/boards/ with your poster, branding, web, or campaign artwork.
 */
export const portfolioBoards: PortfolioBoard[] = [
  {
    id: "Web Development",
    titleWhite: "WEB DEVELOPMENT",
    titleAccent: "& UI/UX",
    aspectClass: "aspect-[4/3]",
    items: [
      {
        id: "web-showcase-01",
        title: "Editorial Landing Architecture",
        subtitle: "Next.js Frontend",
        companyName: "Studio Flagship",
        description:
          "Replaceable dark-mode landing page concept engineered for clarity, rapid load times, and high-conversion user flows.",
        image: "/images/boards/web-01.svg",
        imageAlt: "Modern dark web landing UI placeholder 01",
        deliverables: ["UI Architecture", "Next.js App", "Motion Transitions"],
        tools: ["Next.js", "SEO"],
        isPlaceholder: true,
      },
      {
        id: "web-showcase-02",
        title: "Multi-Device Experience",
        subtitle: "Responsive Web UI",
        companyName: "Commerce Client",
        description:
          "Replaceable desktop and mobile interface showcase demonstrating cohesive responsive layouts across viewports.",
        image: "/images/boards/web-02.svg",
        imageAlt: "Responsive desktop and mobile UI placeholder 02",
        deliverables: ["Responsive UI", "Mobile-First Flow", "Interactive Cards"],
        tools: ["Next.js", "WordPress"],
        isPlaceholder: true,
      },
      {
        id: "web-showcase-03",
        title: "Analytics & Dashboard UI",
        subtitle: "Product Interface",
        companyName: "SaaS Platform",
        description:
          "Replaceable clean dark interface component library designed for readability, sharp hierarchy, and structured data views.",
        image: "/images/boards/web-03.svg",
        imageAlt: "Dark mode dashboard interface placeholder 03",
        deliverables: ["Design System", "Component Library", "Frontend Build"],
        tools: ["Next.js"],
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "Branding & Logos",
    titleWhite: "BRANDING &",
    titleAccent: "LOGO DESIGN",
    aspectClass: "aspect-[4/3]",
    items: [
      {
        id: "brand-identity-01",
        title: "Geometric Monogram Grid",
        subtitle: "Mark Construction",
        companyName: "RETRO CREATIVE",
        description:
          "Replaceable logo geometry showcase illustrating balanced proportion, grid construction, and scalable icon marks.",
        image: "/images/boards/branding-01.svg",
        imageAlt: "Geometric logo construction grid placeholder 01",
        deliverables: ["Primary Mark", "Grid Specs", "Vector Package"],
        tools: ["Illustrator"],
        isPlaceholder: true,
      },
      {
        id: "brand-identity-02",
        title: "Stationery & Print Suite",
        subtitle: "Brand Collateral",
        companyName: "Atelier Concept",
        description:
          "Replaceable tactile brand collateral showcase covering business cards, packaging sleeves, and dark-mode finishes.",
        image: "/images/boards/branding-02.svg",
        imageAlt: "Dark luxury brand stationery mockup placeholder 02",
        deliverables: ["Stationery Suite", "Packaging Print", "Foil Spec"],
        tools: ["Illustrator", "Adobe Photoshop"],
        isPlaceholder: true,
      },
      {
        id: "brand-identity-03",
        title: "Visual Identity Guidelines",
        subtitle: "Typography & Color",
        companyName: "Identity System",
        description:
          "Replaceable brand book spread defining color palettes, typographic hierarchy, and digital usage rules.",
        image: "/images/boards/branding-03.svg",
        imageAlt: "Brand identity guidelines spread placeholder 03",
        deliverables: ["Brand Book", "Color Tokens", "Type System"],
        tools: ["Illustrator", "Canva"],
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "Social Media Creatives",
    titleWhite: "SOCIAL MEDIA",
    titleAccent: "CREATIVES",
    aspectClass: "aspect-[4/5]",
    items: [
      {
        id: "social-poster-01",
        title: "Campaign Key Visual 01",
        subtitle: "Editorial Poster Frame",
        companyName: "gab.ads",
        description:
          "Replaceable 4:5 social media creative frame built for high-contrast feed stopping power and brand recall.",
        image: "/images/boards/social-01.svg",
        imageAlt: "Social media creative poster placeholder 01",
        deliverables: ["Key Visual", "Feed Post (4:5)", "Ad Variant"],
        tools: ["Adobe Photoshop", "Illustrator"],
        isPlaceholder: true,
      },
      {
        id: "social-poster-02",
        title: "Modular Carousel System",
        subtitle: "Swiss Grid Campaign",
        companyName: "RETRO CREATIVE",
        description:
          "Replaceable multi-slide storytelling layout structured for product launches, announcements, and educational carousels.",
        image: "/images/boards/social-02.svg",
        imageAlt: "Social media carousel creative placeholder 02",
        deliverables: ["Carousel System", "Visual Grid", "Typography Rules"],
        tools: ["Adobe Photoshop", "Canva"],
        isPlaceholder: true,
      },
      {
        id: "social-poster-03",
        title: "Performance Ad Creative",
        subtitle: "Meta Ads Visual",
        companyName: "gab.ads",
        description:
          "Replaceable conversion-focused Meta Ads poster layout pairing bold product framing with crisp callout hierarchy.",
        image: "/images/boards/social-03.svg",
        imageAlt: "Social media performance ad placeholder 03",
        deliverables: ["Meta Ad Creative", "Hook Framing", "Story Adaptations"],
        tools: ["Adobe Photoshop", "Meta Ads"],
        isPlaceholder: true,
      },
    ],
  },
  {
    id: "SEO & Ads",
    titleWhite: "SEO &",
    titleAccent: "PERFORMANCE MARKETING",
    aspectClass: "aspect-[4/3]",
    items: [
      {
        id: "seo-growth-01",
        title: "Technical & Local SEO",
        subtitle: "Search Architecture",
        companyName: "Regional Growth",
        description:
          "Replaceable organic search strategy board covering semantic heading structure, schema markup, and regional keyword visibility.",
        image: "/images/boards/seo-01.svg",
        imageAlt: "Technical and local SEO architecture placeholder 01",
        deliverables: ["Technical Audit", "On-Page SEO", "Local Search"],
        tools: ["SEO", "Next.js", "WordPress"],
        isPlaceholder: true,
      },
      {
        id: "seo-growth-02",
        title: "Meta Ads Creative Testing",
        subtitle: "Paid Social Matrix",
        companyName: "gab.ads",
        description:
          "Replaceable A/B creative testing showcase pairing strong visual hooks with structured audience segmentation.",
        image: "/images/boards/seo-02.svg",
        imageAlt: "Meta Ads creative split test placeholder 02",
        deliverables: ["Ad Variations", "Audience Setup", "Creative Iteration"],
        tools: ["Meta Ads", "Adobe Photoshop"],
        isPlaceholder: true,
      },
      {
        id: "seo-growth-03",
        title: "Full-Funnel Growth System",
        subtitle: "Conversion Strategy",
        companyName: "pmsadique.in",
        description:
          "Replaceable performance marketing architecture connecting search visibility, paid social reach, and landing page conversion.",
        image: "/images/boards/seo-03.svg",
        imageAlt: "Full funnel performance marketing placeholder 03",
        deliverables: ["Funnel Mapping", "Landing Alignment", "Campaign Reporting"],
        tools: ["SEO", "Meta Ads"],
        isPlaceholder: true,
      },
    ],
  },
];

export const aboutContent = {
  eyebrow: "ABOUT ME",
  shortTitle:
    "Creative Designer, Web Developer & Digital Marketer in Manjeri, Malappuram.",
  shortSummary:
    "Working across brand design, motion, modern Next.js websites, SEO, and performance marketing—including agency experience with gab.ads and RETRO CREATIVE—I craft cohesive digital systems built to stand out and convert.",
  heading: "Crafting visual systems, modern web & search growth from Manjeri.",
  paragraphs: [
    "I'm Muhammed Sadique, a multidisciplinary creative designer, web developer, and digital marketer based in Manjeri, Malappuram, Kerala. My work sits at the intersection of high-craft visual communication, clean frontend engineering, and measurable search and paid growth.",
    "Through hands-on agency collaborations with gab.ads and RETRO CREATIVE alongside independent freelance partnerships, I bridge strategy and execution—turning raw brand ideas into cohesive identities, responsive websites, motion assets, and targeted campaigns.",
  ],
  pillars: [
    {
      title: "Creativity with Intent",
      description:
        "Visual systems, typography, and motion crafted to stand out cleanly without sacrificing legibility or brand coherence.",
    },
    {
      title: "Design Thinking",
      description:
        "User-first exploration that maps audience friction points before committing to layouts, interfaces, or campaign angles.",
    },
    {
      title: "Digital Problem Solving",
      description:
        "Bridging design, modern frontend engineering, and search/paid distribution so every deliverable works as a unified engine.",
    },
  ],
};

export const agencyExperience: AgencyExperience[] = [
  {
    name: "gab.ads",
    focus: "Performance Marketing, SEO & Campaign Creatives",
    summary:
      "Collaborated on growth-focused digital campaigns, combining strategic Meta Ads creative direction, search optimization, and conversion-oriented web experiences.",
    highlights: [
      "Performance Ad Creatives",
      "SEO & Search Visibility",
      "Campaign Funnel Alignment",
    ],
  },
  {
    name: "RETRO CREATIVE",
    focus: "Brand Identity, Graphic Design & Motion Direction",
    summary:
      "Contributed across visual storytelling, brand identity systems, social media creative direction, and rhythmic video/motion deliverables.",
    highlights: [
      "Branding & Visual Systems",
      "Social Media Direction",
      "Graphic & Motion Design",
    ],
  },
];

export const coreExpertise = [
  {
    title: "SEO",
    description:
      "Technical site health, semantic HTML, schema, and regional/organic search optimization.",
  },
  {
    title: "Performance Marketing",
    description:
      "Meta Ads strategy, creative split testing, and audience-focused conversion funnels.",
  },
  {
    title: "Graphic Design",
    description:
      "Brand marks, social media creatives, editorial posters, and cohesive visual systems.",
  },
  {
    title: "Motion Graphics",
    description:
      "Rhythmic cuts, brand reels, color grading, and dynamic visual storytelling.",
  },
  {
    title: "Web Development",
    description:
      "Fast, responsive, accessible websites crafted with Next.js and WordPress.",
  },
];

export const servicesList: ServiceItem[] = [
  {
    id: "graphic-design",
    index: "01",
    title: "Graphic Design",
    description:
      "High-impact visual communication, brand collateral, editorial layouts, and campaign graphics built with precision.",
    deliverables: ["Brand Visuals", "Print & Digital", "Typography Systems"],
    iconName: "Palette",
  },
  {
    id: "video-editing",
    index: "02",
    title: "Video Editing & Motion",
    description:
      "Rhythmic cuts, crisp motion graphics pacing, color grading, and storytelling tailored for digital platforms.",
    deliverables: ["Motion Graphics", "Brand Reels", "Color & Sound"],
    iconName: "Film",
  },
  {
    id: "digital-marketing",
    index: "03",
    title: "Digital Marketing",
    description:
      "Performance-focused Meta Ads and full-funnel campaign strategies built to reach the right audience with clear messaging.",
    deliverables: ["Meta Ads", "Campaign Strategy", "Conversion Funnels"],
    iconName: "Megaphone",
  },
  {
    id: "website-development",
    index: "04",
    title: "Website Development",
    description:
      "Fast, responsive, and modern websites crafted with Next.js and WordPress—engineered for speed, accessibility, and clarity.",
    deliverables: ["Next.js Apps", "WordPress Sites", "Responsive UI"],
    iconName: "Code2",
  },
  {
    id: "seo-optimization",
    index: "05",
    title: "SEO Optimization",
    description:
      "Technical site health, semantic structure, and search-focused content optimization to strengthen organic visibility.",
    deliverables: ["Technical SEO", "On-Page Structure", "Core Web Vitals"],
    iconName: "SearchCheck",
  },
  {
    id: "social-media-management",
    index: "06",
    title: "Social Media Management",
    description:
      "Consistent visual direction, content calendars, and audience-aligned publishing that keep brand channels cohesive.",
    deliverables: ["Content Direction", "Visual Grids", "Channel Growth"],
    iconName: "Share2",
  },
];

export const skillsAndTools: SkillTool[] = [
  {
    name: "Adobe Photoshop",
    category: "Design",
    summary: "Photo retouching, visual compositing & key campaign artwork",
    shortCode: "Ps",
  },
  {
    name: "Illustrator",
    category: "Design",
    summary: "Vector brand marks, custom iconography & scalable print assets",
    shortCode: "Ai",
  },
  {
    name: "Premiere Pro",
    category: "Motion",
    summary: "Editorial timelines, motion pacing, transitions & color finishing",
    shortCode: "Pr",
  },
  {
    name: "Canva",
    category: "Design",
    summary: "Rapid branded social templates & collaborative deck systems",
    shortCode: "Cv",
  },
  {
    name: "WordPress",
    category: "Development",
    summary: "Custom themes, flexible CMS architecture & fast publishing",
    shortCode: "Wp",
  },
  {
    name: "Next.js",
    category: "Development",
    summary: "Modern App Router web apps, SEO & interactive UI engineering",
    shortCode: "Nx",
  },
  {
    name: "SEO",
    category: "Growth",
    summary: "Semantic markup, technical audits & organic search visibility",
    shortCode: "SE",
  },
  {
    name: "Meta Ads",
    category: "Growth",
    summary: "Targeted creative testing, audience setup & campaign optimization",
    shortCode: "Ma",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    summary: "Understand the goal, audience & landscape",
    detail:
      "Clarify objectives, brand positioning, and user expectations before choosing any visual or technical direction.",
  },
  {
    step: "02",
    title: "Plan",
    summary: "Structure strategy, scope & architecture",
    detail:
      "Map user flows, content hierarchy, deliverables, and channel priorities into a focused, realistic roadmap.",
  },
  {
    step: "03",
    title: "Design",
    summary: "Craft visual language & interactive systems",
    detail:
      "Translate strategy into refined typography, dark-mode contrast, brand assets, and intuitive interface prototypes.",
  },
  {
    step: "04",
    title: "Develop",
    summary: "Build clean, responsive & fast experiences",
    detail:
      "Engineer modern web interfaces, edit motion narratives, and configure campaigns with attention to performance and SEO.",
  },
  {
    step: "05",
    title: "Deliver",
    summary: "Launch, refine & support growth",
    detail:
      "Run thorough quality checks across devices, deploy smoothly, and ensure every asset is ready for real-world impact.",
  },
];

export function getWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  const text = encodeURIComponent(
    customMessage || siteConfig.contact.whatsappPrefill
  );
  return `https://wa.me/${digits}?text=${text}`;
}

/**
 * Editable Blog articles.
 * Replace or expand these starter articles in src/data/portfolio.ts.
 */
export const blogPosts: BlogPost[] = [
  {
    id: "local-seo-kerala-businesses",
    slug: "technical-local-seo-kerala-businesses",
    title: "Technical & Local SEO Essentials for Growing Brands in Kerala",
    seoTitle: "Technical & Local SEO Guide for Kerala | Muhammed Sadique",
    seoDescription:
      "Learn how clean heading structure, fast Core Web Vitals, and local SEO signals help businesses in Malappuram and Kerala grow organic search traffic.",
    category: "SEO",
    datePublished: "2026-11-18",
    readTime: "4 min read",
    summary:
      "How clean heading hierarchy, fast Core Web Vitals, and local search intent help businesses across Malappuram and Kerala build lasting organic visibility.",
    sections: [
      {
        heading: "1. Structure One Clear H1 Around Real Search Intent",
        body: "Search engines rely on semantic hierarchy to understand what a page stands for. Keeping visual display titles separate from your single descriptive H1 ensures strong aesthetics without diluting keyword clarity.",
      },
      {
        heading: "2. Speed & Mobile Responsiveness Come First",
        body: "Most regional search traffic happens on mobile connections. Lightweight images, clean Next.js server rendering, and minimal render-blocking scripts keep bounce rates low and engagement steady.",
      },
      {
        heading: "3. Consistent Local Signals",
        body: "Pair clean on-page metadata and schema markup with consistent location details across your website, Google Business Profile, and social channels.",
      },
    ],
    isDraftPlaceholder: true,
  },
  {
    id: "meta-ads-creative-hooks",
    slug: "creative-direction-meta-ads-performance",
    title: "Why Creative Direction Matters More Than Micro-Targeting in Meta Ads",
    seoTitle: "Meta Ads Creative Strategy Guide | Muhammed Sadique",
    seoDescription:
      "Discover why strong visual hierarchy, scroll-stopping hooks, and structured creative testing outperform narrow audience targeting in Meta Ads.",
    category: "Digital Marketing",
    datePublished: "2026-11-26",
    readTime: "5 min read",
    summary:
      "Breaking down how thumb-stopping visual hierarchy, clear messaging, and rapid creative testing drive better ad performance.",
    sections: [
      {
        heading: "1. Lead with Visual Clarity in the First Second",
        body: "Modern ad algorithms optimize delivery around engagement signals. High-contrast typography, clean framing, and an immediate value proposition outperform cluttered graphics.",
      },
      {
        heading: "2. Test Distinct Angles, Not Minor Tweaks",
        body: "Instead of only changing button colors, test fundamentally different hooks—problem-solution posters, product demonstrations, and concise motion reels.",
      },
    ],
    isDraftPlaceholder: true,
  },
  {
    id: "nextjs-design-meets-seo",
    slug: "nextjs-dark-portfolio-seo-architecture",
    title: "Building High-Contrast Dark Portfolios with Next.js & Strong SEO",
    seoTitle: "Next.js Dark Portfolio & SEO Guide | Muhammed Sadique",
    seoDescription:
      "Learn how to pair dark editorial Next.js design and motion with fast rendering, canonical URLs, Open Graph previews, and JSON-LD structured data.",
    category: "Web Development",
    datePublished: "2026-12-02",
    readTime: "4 min read",
    summary:
      "Balancing rich Framer Motion interactions and dark minimalism with fast static generation, Open Graph previews, and clean semantic markup.",
    sections: [
      {
        heading: "1. Render Critical Content Server-Side",
        body: "Keeping metadata, sitemaps, and primary headings rendered cleanly on the server ensures crawlers and social link previews read every detail immediately.",
      },
      {
        heading: "2. Motion with Purpose",
        body: "Subtle scroll reveals and micro-interactions elevate perceived craft without blocking user navigation or hurting accessibility preferences.",
      },
    ],
    isDraftPlaceholder: true,
  },
  {
    id: "brand-consistency-social-grids",
    slug: "cohesive-social-media-brand-design",
    title: "Designing Cohesive Social Media Grids That Build Instant Brand Trust",
    seoTitle: "Social Media Brand Design Rules | Muhammed Sadique",
    seoDescription:
      "Practical typography, grid spacing, and color-restraint rules for designing cohesive Instagram carousels and brand visuals that build trust.",
    category: "Design",
    datePublished: "2026-12-06",
    readTime: "3 min read",
    summary:
      "Practical rules for typography pairing, spacing, and color restraint across Instagram carousels and brand identity systems.",
    sections: [
      {
        heading: "1. Lock Two Typefaces and One Accent Color",
        body: "Overusing fonts and gradients makes feeds look fragmented. A disciplined palette and repeatable grid rhythm create immediate recognition.",
      },
      {
        heading: "2. Design for Mobile Viewing Distance",
        body: "Always check poster contrast and headline scale at thumbnail size before publishing—if it isn't readable in a 3-column grid, simplify it.",
      },
    ],
    isDraftPlaceholder: true,
  },
];
