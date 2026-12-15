import fs from "node:fs/promises";
import path from "node:path";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  writeBatch,
  type Firestore,
} from "firebase/firestore";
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
  type BoardFilter,
  type BoardWorkItem,
  type PortfolioBoard,
  type ServiceItem,
  type SkillTool,
  type SocialLink,
} from "@/data/portfolio";
import {
  FIRESTORE_COLLECTIONS,
  getFirestoreDb,
  isFirebaseConfigured,
} from "./firebase";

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

export interface AboutKeyValueItem {
  id: string;
  label: string;
  value: string;
}

export interface AboutPillarItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface AboutSectionConfig {
  photoUrl: string;
  photoAlt: string;
  photoZoom: number;
  photoCropX: number;
  photoCropY: number;
  showStatusBadge: boolean;
  floatingBadgeValue: string;
  statusBadgeText: string;
  floatingBadgeSubtitle: string;
  name: string;
  domainTag: string;
  roleSubtitle: string;
  metaRows: AboutKeyValueItem[];
  eyebrow: string;
  headline: string;
  paragraphs: string[];
  statusBoxes: AboutKeyValueItem[];
  ctaText: string;
  ctaHref: string;
  locationNote: string;
  pillars: AboutPillarItem[];
}

export interface CmsState {
  siteInfo: SiteInfoConfig;
  aboutSection: AboutSectionConfig;
  boards: PortfolioBoard[];
  blogPosts: CmsBlogPost[];
  services: ServiceItem[];
  agencyExperience: AgencyExperience[];
  skillsAndTools: SkillTool[];
  messages: ContactInquiry[];
  updatedAt: string;
}

interface FirestoreSiteSettingsDoc {
  siteInfo?: Partial<SiteInfoConfig>;
  aboutSection?: Partial<AboutSectionConfig>;
  agencyExperience?: AgencyExperience[];
  skillsAndTools?: SkillTool[];
  updatedAt?: string;
  seededAt?: string;
}

interface FirestoreWorkDoc extends BoardWorkItem {
  boardId: BoardFilter;
  category?: string;
  order: number;
}

export function normalizeWorkCategory(rawCategory?: string): BoardFilter {
  const normalized = (rawCategory ?? "").trim().toLowerCase();
  if (!normalized) return portfolioBoards[0].id;
  if (normalized.includes("web") || normalized.includes("ui")) {
    return "Web Development";
  }
  if (normalized.includes("brand") || normalized.includes("logo")) {
    return "Branding & Logos";
  }
  if (normalized.includes("social") || normalized.includes("creative")) {
    return "Social Media Creatives";
  }
  if (
    normalized.includes("seo") ||
    normalized.includes("ad") ||
    normalized.includes("market")
  ) {
    return "SEO & Ads";
  }
  const exact = portfolioBoards.find(
    (b) => b.id.trim().toLowerCase() === normalized,
  );
  return exact ? exact.id : portfolioBoards[0].id;
}

interface FirestorePostDoc extends CmsBlogPost {
  order?: number;
}

interface FirestoreServiceDoc extends ServiceItem {
  order?: number;
}

const DATA_FILE_PRIMARY = path.join(process.cwd(), "data", "portfolio-cms.json");
const DATA_FILE_TMP = path.join("/tmp", "portfolio-cms.json");

function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return value;
}

const PILLAR_SYMBOLS = ["✦", "◈", "⬡"];

export function createDefaultAboutSection(
  siteInfo?: Partial<SiteInfoConfig>,
  agencies?: AgencyExperience[],
): AboutSectionConfig {
  const activeAgencies = agencies ?? agencyExperience;
  const fullName = siteInfo?.fullName ?? siteConfig.fullName;
  return {
    photoUrl: siteInfo?.heroImage ?? siteConfig.heroImage,
    photoAlt: siteInfo?.heroImageAlt ?? fullName,
    photoZoom: 1.05,
    photoCropX: 50,
    photoCropY: 20,
    showStatusBadge: true,
    floatingBadgeValue: "2+",
    statusBadgeText: "Years Experience",
    floatingBadgeSubtitle: "Design · Web · Growth",
    name: fullName,
    domainTag: siteInfo?.domain ?? siteConfig.domain,
    roleSubtitle: siteInfo?.roleTitle ?? siteConfig.roleTitle,
    metaRows: [],
    eyebrow: "About Me",
    headline: `I’m ${fullName}`,
    paragraphs: [
      `Based in Manjeri, Malappuram, Kerala, I craft visual systems, responsive websites, motion assets, and performance-driven digital growth through ${activeAgencies.map((a) => a.name).join(", ")}, and ${siteInfo?.domain ?? siteConfig.domain}.`,
    ],
    statusBoxes: [
      {
        id: "stat-projects",
        value: "50+",
        label: "Projects & Assets",
      },
      {
        id: "stat-studios",
        value: String(activeAgencies.length || 2),
        label: "Creative Studios",
      },
      {
        id: "stat-focus",
        value: "100%",
        label: "Client Focus",
      },
    ],
    ctaText: "Let’s Work Together",
    ctaHref: "/contact",
    locationNote: "Manjeri, Kerala · Available Worldwide",
    pillars: aboutContent.pillars.map((pillar, index) => ({
      id: `pillar-${index + 1}`,
      icon: PILLAR_SYMBOLS[index % PILLAR_SYMBOLS.length],
      title: pillar.title,
      description: pillar.description,
    })),
  };
}

export function createDefaultCmsState(): CmsState {
  const defaultSiteInfo: SiteInfoConfig = {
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
  };

  return {
    siteInfo: defaultSiteInfo,
    aboutSection: createDefaultAboutSection(defaultSiteInfo, agencyExperience),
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

function mergeWithDefaults(partial: Partial<CmsState> | null): CmsState {
  const defaults = createDefaultCmsState();
  if (!partial) return defaults;

  const mergedSiteInfo: SiteInfoConfig = {
    ...defaults.siteInfo,
    ...(partial.siteInfo ?? {}),
  };
  const mergedAgencies = Array.isArray(partial.agencyExperience)
    ? partial.agencyExperience
    : defaults.agencyExperience;
  const fallbackAbout = createDefaultAboutSection(
    mergedSiteInfo,
    mergedAgencies,
  );
  const incomingAbout = partial.aboutSection;
  const isLegacyAboutSchema =
    Boolean(incomingAbout) &&
    incomingAbout?.floatingBadgeValue === undefined;

  const mergedAboutSection: AboutSectionConfig = incomingAbout
    ? {
        photoUrl: incomingAbout.photoUrl ?? fallbackAbout.photoUrl,
        photoAlt: incomingAbout.photoAlt ?? fallbackAbout.photoAlt,
        photoZoom:
          typeof incomingAbout.photoZoom === "number" &&
          Number.isFinite(incomingAbout.photoZoom)
            ? Math.min(2.5, Math.max(1, incomingAbout.photoZoom))
            : fallbackAbout.photoZoom,
        photoCropX:
          typeof incomingAbout.photoCropX === "number" &&
          Number.isFinite(incomingAbout.photoCropX)
            ? Math.min(100, Math.max(0, incomingAbout.photoCropX))
            : fallbackAbout.photoCropX,
        photoCropY:
          typeof incomingAbout.photoCropY === "number" &&
          Number.isFinite(incomingAbout.photoCropY)
            ? Math.min(100, Math.max(0, incomingAbout.photoCropY))
            : fallbackAbout.photoCropY,
        showStatusBadge:
          typeof incomingAbout.showStatusBadge === "boolean"
            ? incomingAbout.showStatusBadge
            : fallbackAbout.showStatusBadge,
        floatingBadgeValue:
          incomingAbout.floatingBadgeValue ?? fallbackAbout.floatingBadgeValue,
        statusBadgeText:
          isLegacyAboutSchema &&
          incomingAbout.statusBadgeText === "Available for Projects"
            ? fallbackAbout.statusBadgeText
            : incomingAbout.statusBadgeText ?? fallbackAbout.statusBadgeText,
        floatingBadgeSubtitle:
          incomingAbout.floatingBadgeSubtitle ??
          fallbackAbout.floatingBadgeSubtitle,
        name: incomingAbout.name ?? fallbackAbout.name,
        domainTag: incomingAbout.domainTag ?? fallbackAbout.domainTag,
        roleSubtitle: incomingAbout.roleSubtitle ?? fallbackAbout.roleSubtitle,
        metaRows: isLegacyAboutSchema
          ? fallbackAbout.metaRows
          : Array.isArray(incomingAbout.metaRows)
            ? incomingAbout.metaRows
            : fallbackAbout.metaRows,
        eyebrow:
          isLegacyAboutSchema &&
          incomingAbout.eyebrow === "FULL PROFILE · ABOUT"
            ? fallbackAbout.eyebrow
            : incomingAbout.eyebrow ?? fallbackAbout.eyebrow,
        headline:
          isLegacyAboutSchema &&
          incomingAbout.headline === aboutContent.heading
            ? fallbackAbout.headline
            : incomingAbout.headline ?? fallbackAbout.headline,
        paragraphs: Array.isArray(incomingAbout.paragraphs)
          ? incomingAbout.paragraphs
          : fallbackAbout.paragraphs,
        statusBoxes:
          isLegacyAboutSchema &&
          Array.isArray(incomingAbout.statusBoxes) &&
          incomingAbout.statusBoxes.some((b) => b.id === "stat-availability")
            ? fallbackAbout.statusBoxes
            : Array.isArray(incomingAbout.statusBoxes)
              ? incomingAbout.statusBoxes
              : fallbackAbout.statusBoxes,
        ctaText: incomingAbout.ctaText ?? fallbackAbout.ctaText,
        ctaHref: incomingAbout.ctaHref ?? fallbackAbout.ctaHref,
        locationNote: incomingAbout.locationNote ?? fallbackAbout.locationNote,
        pillars: Array.isArray(incomingAbout.pillars)
          ? incomingAbout.pillars
          : fallbackAbout.pillars,
      }
    : fallbackAbout;

  return {
    siteInfo: mergedSiteInfo,
    aboutSection: mergedAboutSection,
    boards: Array.isArray(partial.boards) ? partial.boards : defaults.boards,
    blogPosts: Array.isArray(partial.blogPosts)
      ? partial.blogPosts
      : defaults.blogPosts,
    services: Array.isArray(partial.services)
      ? partial.services
      : defaults.services,
    agencyExperience: mergedAgencies,
    skillsAndTools: Array.isArray(partial.skillsAndTools)
      ? partial.skillsAndTools
      : defaults.skillsAndTools,
    messages: Array.isArray(partial.messages) ? partial.messages : [],
    updatedAt: partial.updatedAt ?? defaults.updatedAt,
  };
}

async function readFromFirestore(db: Firestore): Promise<CmsState | null> {
  try {
    const [settingsSnap, worksSnap, postsSnap, servicesSnap, messagesSnap] =
      await Promise.all([
        getDoc(doc(db, FIRESTORE_COLLECTIONS.siteSettings, "main")),
        getDocs(collection(db, FIRESTORE_COLLECTIONS.portfolioWorks)),
        getDocs(collection(db, FIRESTORE_COLLECTIONS.blogPosts)),
        getDocs(collection(db, FIRESTORE_COLLECTIONS.services)),
        getDocs(collection(db, FIRESTORE_COLLECTIONS.contactMessages)),
      ]);

    const settingsData = settingsSnap.exists()
      ? (settingsSnap.data() as FirestoreSiteSettingsDoc)
      : null;

    const hasAnySeededContent =
      Boolean(settingsData?.seededAt) ||
      settingsSnap.exists() ||
      !worksSnap.empty ||
      !postsSnap.empty ||
      !servicesSnap.empty;

    const messages: ContactInquiry[] = messagesSnap.docs
      .map((snap): ContactInquiry => {
        const data = snap.data() as Partial<ContactInquiry>;
        const status: ContactInquiry["status"] =
          data.status === "read" || data.status === "resolved"
            ? data.status
            : "unread";
        return {
          id: data.id || snap.id,
          name: data.name ?? "",
          email: data.email ?? "",
          service: data.service ?? "General Inquiry",
          message: data.message ?? "",
          status,
          createdAt: data.createdAt ?? new Date().toISOString(),
        };
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    if (!hasAnySeededContent) {
      if (messages.length === 0) {
        return null;
      }
      const defaults = createDefaultCmsState();
      return { ...defaults, messages };
    }

    const defaults = createDefaultCmsState();
    const isSeeded = Boolean(settingsData?.seededAt);

    // Reconstruct Portfolio Boards
    let boards = defaults.boards;
    if (!worksSnap.empty || isSeeded) {
      const grouped = new Map<BoardFilter, FirestoreWorkDoc[]>();
      for (const board of portfolioBoards) {
        grouped.set(board.id, []);
      }
      for (const snap of worksSnap.docs) {
        const raw = snap.data() as Partial<FirestoreWorkDoc>;
        const boardId = normalizeWorkCategory(raw.boardId ?? raw.category);
        grouped.get(boardId)?.push({
          id: raw.id || snap.id,
          boardId,
          order: typeof raw.order === "number" ? raw.order : 999,
          title: raw.title ?? "Untitled Work",
          subtitle: raw.subtitle ?? "",
          companyName: raw.companyName ?? "",
          description: raw.description ?? "",
          fullDetails: raw.fullDetails ?? "",
          image: raw.image ?? "/images/boards/social-01.svg",
          imageAlt: raw.imageAlt ?? raw.title ?? "Portfolio work",
          galleryImages: Array.isArray(raw.galleryImages)
            ? raw.galleryImages.filter((url): url is string =>
                Boolean(url && typeof url === "string"),
              )
            : [],
          liveUrl: raw.liveUrl ?? "",
          deliverables: Array.isArray(raw.deliverables) ? raw.deliverables : [],
          tools: Array.isArray(raw.tools) ? raw.tools : [],
          isPlaceholder: Boolean(raw.isPlaceholder),
        });
      }
      boards = portfolioBoards.map((boardMeta) => {
        const items = (grouped.get(boardMeta.id) ?? [])
          .sort((a, b) => a.order - b.order)
          .map((docItem): BoardWorkItem => ({
            id: docItem.id,
            title: docItem.title,
            subtitle: docItem.subtitle,
            companyName: docItem.companyName || undefined,
            description: docItem.description,
            fullDetails: docItem.fullDetails || undefined,
            image: docItem.image,
            imageAlt: docItem.imageAlt,
            galleryImages:
              docItem.galleryImages && docItem.galleryImages.length > 0
                ? docItem.galleryImages
                : undefined,
            liveUrl: docItem.liveUrl || undefined,
            deliverables: docItem.deliverables,
            tools: docItem.tools,
            isPlaceholder: docItem.isPlaceholder,
          }));
        return {
          id: boardMeta.id,
          titleWhite: boardMeta.titleWhite,
          titleAccent: boardMeta.titleAccent,
          aspectClass: boardMeta.aspectClass,
          items,
        };
      });
    }

    // Reconstruct Blog Posts
    let resolvedPosts = defaults.blogPosts;
    if (!postsSnap.empty || isSeeded) {
      resolvedPosts = postsSnap.docs
        .map((snap) => {
          const raw = snap.data() as Partial<FirestorePostDoc>;
          return {
            id: raw.id || snap.id,
            slug: raw.slug ?? snap.id,
            title: raw.title ?? "Untitled Post",
            seoTitle: raw.seoTitle ?? raw.title ?? "Blog Article",
            seoDescription: raw.seoDescription ?? raw.summary ?? "",
            category: raw.category ?? "SEO",
            datePublished:
              raw.datePublished ?? new Date().toISOString().slice(0, 10),
            readTime: raw.readTime ?? "5 min read",
            summary: raw.summary ?? "",
            sections: Array.isArray(raw.sections) ? raw.sections : [],
            isDraftPlaceholder: raw.status === "draft",
            status: (raw.status === "draft" ? "draft" : "published") as
              | "published"
              | "draft",
            focusKeyword: raw.focusKeyword ?? "",
            coverImage: raw.coverImage ?? "",
            coverImageAlt: raw.coverImageAlt ?? raw.title ?? "",
            contentMarkdown: raw.contentMarkdown ?? "",
            order: typeof raw.order === "number" ? raw.order : 999,
          };
        })
        .sort((a, b) => {
          if (a.order !== b.order) return a.order - b.order;
          return b.datePublished.localeCompare(a.datePublished);
        })
        .map(({ order: _order, ...post }) => {
          void _order;
          return post;
        });
    }

    // Reconstruct Services
    let resolvedServices = defaults.services;
    if (!servicesSnap.empty || isSeeded) {
      resolvedServices = servicesSnap.docs
        .map((snap) => {
          const raw = snap.data() as Partial<FirestoreServiceDoc>;
          return {
            id: raw.id || snap.id,
            index: raw.index ?? "01",
            title: raw.title ?? "Service",
            description: raw.description ?? "",
            deliverables: Array.isArray(raw.deliverables)
              ? raw.deliverables
              : [],
            iconName: raw.iconName ?? "Megaphone",
            order:
              typeof raw.order === "number"
                ? raw.order
                : Number(raw.index) || 999,
          };
        })
        .sort((a, b) => a.order - b.order)
        .map(({ order: _order, ...service }) => {
          void _order;
          return service;
        });
    }

    return mergeWithDefaults({
      siteInfo: settingsData?.siteInfo
        ? { ...defaults.siteInfo, ...settingsData.siteInfo }
        : defaults.siteInfo,
      aboutSection: settingsData?.aboutSection
        ? (settingsData.aboutSection as AboutSectionConfig)
        : undefined,
      agencyExperience: Array.isArray(settingsData?.agencyExperience)
        ? settingsData.agencyExperience
        : defaults.agencyExperience,
      skillsAndTools: Array.isArray(settingsData?.skillsAndTools)
        ? settingsData.skillsAndTools
        : defaults.skillsAndTools,
      boards,
      blogPosts: resolvedPosts,
      services: resolvedServices,
      messages,
      updatedAt: settingsData?.updatedAt ?? defaults.updatedAt,
    });
  } catch {
    return null;
  }
}

async function writeToFirestore(
  db: Firestore,
  state: CmsState,
  markSeeded = false,
): Promise<boolean> {
  try {
    const [settingsSnap, worksSnap, postsSnap, servicesSnap, messagesSnap] =
      await Promise.all([
        getDoc(doc(db, FIRESTORE_COLLECTIONS.siteSettings, "main")),
        getDocs(collection(db, FIRESTORE_COLLECTIONS.portfolioWorks)),
        getDocs(collection(db, FIRESTORE_COLLECTIONS.blogPosts)),
        getDocs(collection(db, FIRESTORE_COLLECTIONS.services)),
        getDocs(collection(db, FIRESTORE_COLLECTIONS.contactMessages)),
      ]);

    const existingSettings = settingsSnap.exists()
      ? (settingsSnap.data() as FirestoreSiteSettingsDoc)
      : null;

    const batch = writeBatch(db);

    // 1. site_settings/main
    batch.set(
      doc(db, FIRESTORE_COLLECTIONS.siteSettings, "main"),
      stripUndefined({
        siteInfo: state.siteInfo,
        aboutSection: state.aboutSection,
        agencyExperience: state.agencyExperience,
        skillsAndTools: state.skillsAndTools,
        updatedAt: state.updatedAt,
        seededAt: markSeeded
          ? state.updatedAt
          : existingSettings?.seededAt ?? state.updatedAt,
      }),
    );

    // 2. portfolio_works
    const nextWorkIds = new Set<string>();
    let workOrder = 0;
    for (const board of state.boards) {
      const normalizedBoardId = normalizeWorkCategory(board.id);
      for (const item of board.items) {
        nextWorkIds.add(item.id);
        batch.set(
          doc(db, FIRESTORE_COLLECTIONS.portfolioWorks, item.id),
          stripUndefined({
            ...item,
            boardId: normalizedBoardId,
            category: normalizedBoardId,
            order: workOrder++,
          }),
        );
      }
    }
    for (const existingDoc of worksSnap.docs) {
      if (!nextWorkIds.has(existingDoc.id)) {
        batch.delete(existingDoc.ref);
      }
    }

    // 3. blog_posts
    const nextPostIds = new Set<string>();
    state.blogPosts.forEach((post, idx) => {
      nextPostIds.add(post.id);
      batch.set(
        doc(db, FIRESTORE_COLLECTIONS.blogPosts, post.id),
        stripUndefined({
          ...post,
          order: idx,
        }),
      );
    });
    for (const existingDoc of postsSnap.docs) {
      if (!nextPostIds.has(existingDoc.id)) {
        batch.delete(existingDoc.ref);
      }
    }

    // 4. services
    const nextServiceIds = new Set<string>();
    state.services.forEach((service, idx) => {
      nextServiceIds.add(service.id);
      batch.set(
        doc(db, FIRESTORE_COLLECTIONS.services, service.id),
        stripUndefined({
          ...service,
          order: idx,
        }),
      );
    });
    for (const existingDoc of servicesSnap.docs) {
      if (!nextServiceIds.has(existingDoc.id)) {
        batch.delete(existingDoc.ref);
      }
    }

    // 5. contact_messages
    const nextMsgIds = new Set<string>();
    for (const msg of state.messages) {
      nextMsgIds.add(msg.id);
      batch.set(
        doc(db, FIRESTORE_COLLECTIONS.contactMessages, msg.id),
        stripUndefined(msg),
      );
    }
    for (const existingDoc of messagesSnap.docs) {
      if (!nextMsgIds.has(existingDoc.id)) {
        batch.delete(existingDoc.ref);
      }
    }

    await batch.commit();
    return true;
  } catch {
    return false;
  }
}

export async function getCmsState(): Promise<CmsState> {
  const db = getFirestoreDb();
  if (db) {
    const firestoreState = await readFromFirestore(db);
    if (firestoreState) {
      return firestoreState;
    }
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

  const db = getFirestoreDb();
  if (db) {
    const ok = await writeToFirestore(db, normalized);
    if (ok) {
      return normalized;
    }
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
  inquiry: Omit<ContactInquiry, "id" | "status" | "createdAt">,
): Promise<ContactInquiry> {
  const entry: ContactInquiry = {
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: inquiry.name,
    email: inquiry.email,
    service: inquiry.service,
    message: inquiry.message,
    status: "unread",
    createdAt: new Date().toISOString(),
  };

  const db = getFirestoreDb();
  if (db) {
    try {
      await setDoc(
        doc(db, FIRESTORE_COLLECTIONS.contactMessages, entry.id),
        stripUndefined(entry),
      );
      return entry;
    } catch {
      // Fallback below
    }
  }

  const state = await getCmsState();
  await saveCmsState({
    ...state,
    messages: [entry, ...state.messages],
  });

  return entry;
}

export async function seedCmsToFirestore(): Promise<{
  ok: boolean;
  message: string;
  counts?: {
    works: number;
    posts: number;
    services: number;
    messages: number;
  };
  data?: CmsState;
}> {
  if (!isFirebaseConfigured()) {
    return {
      ok: false,
      message:
        "Firebase environment variables are not configured yet. Add NEXT_PUBLIC_FIREBASE_* keys first.",
    };
  }

  const db = getFirestoreDb();
  if (!db) {
    return {
      ok: false,
      message: "Unable to initialize Cloud Firestore client.",
    };
  }

  const current = await getCmsState();
  const stateToSeed: CmsState = {
    ...current,
    updatedAt: new Date().toISOString(),
  };

  const success = await writeToFirestore(db, stateToSeed, true);
  if (!success) {
    return {
      ok: false,
      message:
        "Firestore write failed. Check your Firebase config and Firestore security rules.",
    };
  }

  const totalWorks = stateToSeed.boards.reduce(
    (sum, b) => sum + b.items.length,
    0,
  );
  return {
    ok: true,
    message: `Seeded ${totalWorks} works, ${stateToSeed.blogPosts.length} blog posts, ${stateToSeed.services.length} services, and site settings to Cloud Firestore.`,
    counts: {
      works: totalWorks,
      posts: stateToSeed.blogPosts.length,
      services: stateToSeed.services.length,
      messages: stateToSeed.messages.length,
    },
    data: stateToSeed,
  };
}

export { buildWhatsAppUrlFromConfig } from "./whatsapp";
