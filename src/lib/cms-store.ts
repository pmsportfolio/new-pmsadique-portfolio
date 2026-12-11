import fs from "node:fs/promises";
import path from "node:path";
import {
  aboutContent,
  agencyExperience,
  blogPosts,
  portfolioBoards,
  servicesList,
  siteConfig,
  skillsAndTools,
  type AgencyExperience,
  type BlogPost,
  type PortfolioBoard,
  type ServiceItem,
  type SkillTool,
  type SocialLink,
} from "@/data/portfolio";

export interface CmsBlogPost extends BlogPost {
  status: "published" | "draft";
  focusKeyword: string;
  coverImage: string;
  coverImageAlt: string;
  contentMarkdown: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  service: string;
  message: string;
  status: "unread" | "read" | "resolved";
  createdAt: string;
}

export interface SiteInfoConfig {
  brandName: string;
  fullName: string;
  roleTitle: string;
  tagline: string;
  domain: string;
  siteUrl: string;
  heroBadgeTop: string;
  heroDisplayTitle: string;
  heroSeoPrefix: string;
  heroSeoHighlight: string;
  heroSeoSuffix: string;
  heroImage: string;
  heroImageAlt: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  email: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappPrefill: string;
  location: string;
  availability: string;
  responseTime: string;
  socialLinks: SocialLink[];
}

export interface CmsState {
  siteInfo: SiteInfoConfig;
  boards: PortfolioBoard[];
  blogPosts: CmsBlogPost[];
  services: ServiceItem[];
  agencyExperience: AgencyExperience[];
  skillsAndTools: SkillTool[];
  messages: ContactInquiry[];
  updatedAt: string;
}

const DATA_FILE_PRIMARY = path.join(process.cwd(), "data", "portfolio-cms.json");
const DATA_FILE_TMP = path.join("/tmp", "portfolio-cms.json");

function createDefaultCmsState(): CmsState {
  return {
    siteInfo: {
      brandName: siteConfig.brandName,
      fullName: siteConfig.fullName,
      roleTitle: siteConfig.roleTitle,
      tagline: siteConfig.tagline,
      domain: siteConfig.domain,
      siteUrl: siteConfig.siteUrl,
      heroBadgeTop: siteConfig.heroBadgeTop,
      heroDisplayTitle: siteConfig.heroDisplayTitle,
      heroSeoPrefix: "Welcome to my creative space. Recognized as the",
      heroSeoHighlight:
        "best freelance digital marketer and SEO expert in Malappuram, Kerala",
      heroSeoSuffix:
        ", showcasing innovative strategies, web development, and high-end digital solutions.",
      heroImage: siteConfig.heroImage,
      heroImageAlt: siteConfig.heroImageAlt,
      aboutHeading: aboutContent.heading,
      aboutParagraphs: [...aboutContent.paragraphs],
      email: siteConfig.contact.email,
      whatsappNumber: siteConfig.contact.whatsappNumber,
      whatsappDisplay: siteConfig.contact.whatsappDisplay,
      whatsappPrefill: siteConfig.contact.whatsappPrefill,
      location: siteConfig.contact.location,
      availability: siteConfig.contact.availability,
      responseTime: siteConfig.contact.responseTime,
      socialLinks: siteConfig.socialLinks.map((s) => ({ ...s })),
    },
    boards: portfolioBoards.map((board) => ({
      ...board,
      items: board.items.map((item) => ({
        ...item,
        deliverables: [...item.deliverables],
        tools: [...item.tools],
      })),
    })),
    blogPosts: blogPosts.map((post) => ({
      ...post,
      status: "published",
      focusKeyword:
        post.category === "SEO"
          ? "SEO expert in Malappuram, Kerala"
          : post.category,
      coverImage: "",
      coverImageAlt: post.title,
      contentMarkdown: post.sections
        .map((sec) => `## ${sec.heading}\n\n${sec.body}`)
        .join("\n\n"),
      sections: post.sections.map((s) => ({ ...s })),
    })),
    services: servicesList.map((service) => ({
      ...service,
      deliverables: [...service.deliverables],
    })),
    agencyExperience: agencyExperience.map((agency) => ({
      ...agency,
      highlights: [...agency.highlights],
    })),
    skillsAndTools: skillsAndTools.map((tool) => ({ ...tool })),
    messages: [],
    updatedAt: new Date().toISOString(),
  };
}

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ""), key };
}

async function readFromSupabase(): Promise<CmsState | null> {
  const sb = getSupabaseConfig();
  if (!sb) return null;

  try {
    const res = await fetch(
      `${sb.url}/rest/v1/portfolio_cms?id=eq.main&select=payload`,
      {
        headers: {
          apikey: sb.key,
          Authorization: `Bearer ${sb.key}`,
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{ payload?: CmsState }>;
    return rows?.[0]?.payload ?? null;
  } catch {
    return null;
  }
}

async function writeToSupabase(state: CmsState): Promise<boolean> {
  const sb = getSupabaseConfig();
  if (!sb) return false;

  try {
    const res = await fetch(`${sb.url}/rest/v1/portfolio_cms`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: sb.key,
        Authorization: `Bearer ${sb.key}`,
        Prefer: "resolution=merge-duplicates",
      },
      body: JSON.stringify({
        id: "main",
        payload: state,
        updated_at: state.updatedAt,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function mergeWithDefaults(partial: Partial<CmsState> | null): CmsState {
  const defaults = createDefaultCmsState();
  if (!partial) return defaults;

  return {
    siteInfo: { ...defaults.siteInfo, ...(partial.siteInfo ?? {}) },
    boards: Array.isArray(partial.boards) ? partial.boards : defaults.boards,
    blogPosts: Array.isArray(partial.blogPosts)
      ? partial.blogPosts
      : defaults.blogPosts,
    services: Array.isArray(partial.services)
      ? partial.services
      : defaults.services,
    agencyExperience: Array.isArray(partial.agencyExperience)
      ? partial.agencyExperience
      : defaults.agencyExperience,
    skillsAndTools: Array.isArray(partial.skillsAndTools)
      ? partial.skillsAndTools
      : defaults.skillsAndTools,
    messages: Array.isArray(partial.messages) ? partial.messages : [],
    updatedAt: partial.updatedAt ?? defaults.updatedAt,
  };
}

export async function getCmsState(): Promise<CmsState> {
  const sbState = await readFromSupabase();
  if (sbState) {
    return mergeWithDefaults(sbState);
  }

  for (const filePath of [DATA_FILE_PRIMARY, DATA_FILE_TMP]) {
    try {
      const raw = await fs.readFile(filePath, "utf8");
      return mergeWithDefaults(JSON.parse(raw) as Partial<CmsState>);
    } catch {
      // Try next fallback
    }
  }

  const defaults = createDefaultCmsState();
  await saveCmsState(defaults).catch(() => {});
  return defaults;
}

export async function saveCmsState(nextState: CmsState): Promise<CmsState> {
  const normalized: CmsState = {
    ...nextState,
    updatedAt: new Date().toISOString(),
  };

  if (await writeToSupabase(normalized)) {
    return normalized;
  }

  const serialized = JSON.stringify(normalized, null, 2);
  try {
    await fs.mkdir(path.dirname(DATA_FILE_PRIMARY), { recursive: true });
    await fs.writeFile(DATA_FILE_PRIMARY, serialized, "utf8");
    return normalized;
  } catch {
    await fs.writeFile(DATA_FILE_TMP, serialized, "utf8");
    return normalized;
  }
}

export async function appendContactMessage(
  inquiry: Omit<ContactInquiry, "id" | "status" | "createdAt">
): Promise<ContactInquiry> {
  const state = await getCmsState();
  const entry: ContactInquiry = {
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: inquiry.name,
    email: inquiry.email,
    service: inquiry.service,
    message: inquiry.message,
    status: "unread",
    createdAt: new Date().toISOString(),
  };

  await saveCmsState({
    ...state,
    messages: [entry, ...state.messages],
  });

  return entry;
}

export { buildWhatsAppUrlFromConfig } from "./whatsapp";
