export type ProjectCategory =
  | "All"
  | "Graphic Design"
  | "Branding"
  | "Website"
  | "Social Media"
  | "Video Editing";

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

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  tagline: string;
  description: string;
  year: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  tools: string[];
  isPlaceholder: boolean;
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
 * and project placeholders from this single file.
 */
export const siteConfig = {
  brandName: "SADiQUE.",
  fullName: "Muhammed Sadique",
  roleTitle: "Creative Designer | Digital Marketer | Web Developer",
  tagline: "Creative Digital Professional.",
  domain: "pmsadique.in",
  siteUrl: "https://pmsadique.in",
  heroIntro: "HELLO, I'M",
  heroDescription:
    "I create meaningful digital experiences through creative design, modern websites and strategic marketing.",
  heroImage: "/images/profile-placeholder.svg",
  heroImageAlt: "Muhammed Sadique — Creative portrait placeholder",
  /**
   * Editable Contact Details
   * Set NEXT_PUBLIC_WHATSAPP_NUMBER or edit the fallback string below (international digits only, e.g. "919876543210").
   */
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@pmsadique.in",
    whatsappNumber:
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "910000000000",
    whatsappDisplay:
      process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "+91 00000 00000 (Editable)",
    whatsappPrefill:
      "Hi Muhammed Sadique, I visited pmsadique.in and would like to discuss a project.",
    location: "Available Worldwide · Remote & On-Site (Editable Location)",
    availability: "Open for select creative & digital collaborations",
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
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export const aboutContent = {
  eyebrow: "ABOUT ME",
  heading: "Where visual craft meets purposeful digital strategy.",
  paragraphs: [
    "I'm Muhammed Sadique, a multidisciplinary creative digital professional working across visual design, web development, and growth marketing. Every pixel and line of code is guided by clarity, intent, and measurable impact.",
    "By pairing design thinking with technical execution and audience strategy, I help ideas evolve from initial concept into cohesive brand visuals, high-performing websites, and engaging campaigns.",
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
    title: "Video Editing",
    description:
      "Rhythmic cuts, crisp motion pacing, color grading, and storytelling tailored for digital platforms and brand narratives.",
    deliverables: ["Short-Form Reels", "Brand Edits", "Color & Sound"],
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
    summary: "Editorial timelines, pacing, transitions & color finishing",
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

export const projectCategories: ProjectCategory[] = [
  "All",
  "Graphic Design",
  "Branding",
  "Website",
  "Social Media",
  "Video Editing",
];

/**
 * Replaceable portfolio showcase items.
 * Replace image files in /public/images/projects/ and update titles/descriptions with your live case studies.
 */
export const projectsList: ProjectItem[] = [
  {
    id: "monolith-brand-system",
    title: "Monolith Identity Concept",
    category: "Branding",
    tagline: "Minimalist visual system & dark-mode stationery exploration",
    description:
      "Replaceable showcase concept illustrating cohesive brand geometry, monogram construction, packaging finishes, and typographic hierarchy.",
    year: "Placeholder · 01",
    image: "/images/projects/branding-placeholder.svg",
    imageAlt: "Minimalist dark brand identity stationery placeholder",
    deliverables: ["Logo System", "Brand Guidelines", "Stationery Mockups"],
    tools: ["Illustrator", "Adobe Photoshop"],
    isPlaceholder: true,
  },
  {
    id: "obsidian-web-experience",
    title: "Obsidian Digital Experience",
    category: "Website",
    tagline: "Responsive modern web architecture with editorial motion",
    description:
      "Replaceable web showcase concept demonstrating clean information hierarchy, high-contrast dark UI, and performance-focused frontend delivery.",
    year: "Placeholder · 02",
    image: "/images/projects/website-placeholder.svg",
    imageAlt: "Modern dark mode website interface showcase placeholder",
    deliverables: ["UI/UX Architecture", "Next.js Frontend", "Technical SEO"],
    tools: ["Next.js", "SEO"],
    isPlaceholder: true,
  },
  {
    id: "kinetic-poster-series",
    title: "Bauhaus Nocturne Series",
    category: "Graphic Design",
    tagline: "High-contrast typographic poster & key visual exploration",
    description:
      "Replaceable graphic design concept exploring bold grid tension, swiss-modernist proportions, and electric-blue focal accents.",
    year: "Placeholder · 03",
    image: "/images/projects/graphic-placeholder.svg",
    imageAlt: "Dark gallery graphic design poster series placeholder",
    deliverables: ["Poster Series", "Grid Composition", "Print Art Direction"],
    tools: ["Adobe Photoshop", "Illustrator"],
    isPlaceholder: true,
  },
  {
    id: "pulse-social-campaign",
    title: "Pulse Social Direction",
    category: "Social Media",
    tagline: "Cohesive multi-format social grid & campaign template kit",
    description:
      "Replaceable social media showcase concept built around modular carousel layouts, visual consistency, and paid-social creative readiness.",
    year: "Placeholder · 04",
    image: "/images/projects/social-placeholder.svg",
    imageAlt: "Curated dark social media campaign grid placeholder",
    deliverables: ["Feed Architecture", "Ad Creatives", "Template Kit"],
    tools: ["Canva", "Meta Ads", "Adobe Photoshop"],
    isPlaceholder: true,
  },
  {
    id: "nocturne-film-cut",
    title: "Nocturne Commercial Cut",
    category: "Video Editing",
    tagline: "Atmospheric brand reel, pacing study & color grading",
    description:
      "Replaceable video editing showcase concept featuring rhythmic scene transitions, anamorphic tone grading, and sound-synced narrative pacing.",
    year: "Placeholder · 05",
    image: "/images/projects/video-placeholder.svg",
    imageAlt: "Cinematic video editing suite and color grade placeholder",
    deliverables: ["Editorial Cut", "Color Grading", "Social Aspect Ratios"],
    tools: ["Premiere Pro"],
    isPlaceholder: true,
  },
  {
    id: "atelier-cms-platform",
    title: "Atelier Publishing Hub",
    category: "Website",
    tagline: "Content-driven digital platform structured for search & speed",
    description:
      "Replaceable website concept combining streamlined CMS publishing, clean dark editorial reading modes, and structured metadata.",
    year: "Placeholder · 06",
    image: "/images/projects/website-placeholder.svg",
    imageAlt: "Responsive web platform interface placeholder",
    deliverables: ["CMS Architecture", "Responsive Layout", "On-Page SEO"],
    tools: ["WordPress", "SEO"],
    isPlaceholder: true,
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
