import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { buyers, certifications, logisticsRoute, sampleMinimumReference, sourcingOrigins } from "../../data/trade";
import { fabricCategories, showcaseSwatches } from "../../data/products";
import type { Buyer, CertificationMark, LogisticsStage, SourcingRegion } from "../../data/trade";
import type { FabricCategory, ShowcaseSwatch } from "../../types";

const STORAGE_KEY = "twisttex-site-content-v1";
export const PLACEHOLDER_WHATSAPP_URL = "https://wa.me/8801XXXXXXXXX";

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface SiteContent {
  heroTitle: string;
  heroDescription: string;
  heroImages: { denim: string; linen: string; fabric: string };
  fabricCategories: FabricCategory[];
  showcaseSwatches: ShowcaseSwatch[];
  certifications: CertificationMark[];
  buyers: Buyer[];
  testimonials: Testimonial[];
  logisticsRoute: LogisticsStage[];
  sourcingRegions: SourcingRegion[];
  sourcingRegionNote: string;
  whatsappUrl: string;
  sampleMinimumReference: typeof sampleMinimumReference;
}

export function isWhatsAppUrl(value: string) {
  if (!value.trim()) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && ["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname);
  } catch {
    return false;
  }
}

const defaultContent: SiteContent = {
  heroTitle: "Premium fabrics.\nReliable sourcing.\nGlobal partnerships.",
  heroDescription:
    "Twisttex International sources, develops and inspects fabrics for apparel businesses that refuse to compromise on quality — from first swatch to final shipment.",
  heroImages: {
    denim: "/images/hero-denim.jpg",
    linen: "/images/hero-linen.jpg",
    fabric: "/images/hero-fabric.jpg",
  },
  fabricCategories,
  showcaseSwatches,
  certifications,
  buyers,
  testimonials: [],
  logisticsRoute,
  sourcingRegions: sourcingOrigins.regions,
  sourcingRegionNote: sourcingOrigins.note,
  whatsappUrl: PLACEHOLDER_WHATSAPP_URL,
  sampleMinimumReference,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

function readList<T>(
  value: unknown,
  fallback: T[],
  mapItem: (item: Record<string, unknown>, index: number) => T | null
): T[] {
  if (!Array.isArray(value)) return fallback;
  return value
    .filter(isRecord)
    .map(mapItem)
    .filter((item): item is T => item !== null);
}

export function normalizeSiteContent(value: unknown): SiteContent {
  if (!isRecord(value)) throw new Error("The content file must contain a JSON object.");

  const images = isRecord(value.heroImages) ? value.heroImages : {};
  const minimum = isRecord(value.sampleMinimumReference) ? value.sampleMinimumReference : {};
  const defaultCategories = new Map(defaultContent.fabricCategories.map((item) => [item.id, item]));
  const importedCategoryItems = readList(value.fabricCategories, defaultContent.fabricCategories, (item) => {
    if (typeof item.id !== "string") return null;
    const original = defaultCategories.get(item.id);
    if (!original) return null;
    const readStringList = (candidate: unknown, fallback: string[]) =>
      Array.isArray(candidate) && candidate.every((entry) => typeof entry === "string")
        ? candidate as string[]
        : fallback;
    return {
      ...original,
      title: readString(item.title, original.title),
      description: readString(item.description, original.description),
      tags: readStringList(item.tags, original.tags),
      futureTags: original.futureTags
        ? readStringList(item.futureTags, original.futureTags)
        : undefined,
    };
  });
  const hasOtherCategory = importedCategoryItems.some((item) => item.id === "other");
  const otherCategoryDefault = defaultCategories.get("other");
  const migratedCategoryItems = !hasOtherCategory && otherCategoryDefault
    ? [...importedCategoryItems, otherCategoryDefault]
    : importedCategoryItems;
  const importedCategories = migratedCategoryItems.length
    ? migratedCategoryItems
    : defaultContent.fabricCategories;
  const defaultShowcase = new Map(defaultContent.showcaseSwatches.map((item) => [item.id, item]));
  const importedShowcaseItems = readList(value.showcaseSwatches, defaultContent.showcaseSwatches, (item) => {
    if (typeof item.id !== "string") return null;
    const original = defaultShowcase.get(item.id);
    if (!original) return null;
    return {
      ...original,
      title: readString(item.title, original.title),
      note: readString(item.note, original.note),
      image: readString(item.image, original.image ?? ""),
    };
  });
  const importedShowcase = importedShowcaseItems.length ? importedShowcaseItems : defaultContent.showcaseSwatches;
  const defaultRoute = new Map(defaultContent.logisticsRoute.map((item) => [item.id, item]));
  const importedRouteItems = readList(value.logisticsRoute, defaultContent.logisticsRoute, (item) => {
    if (typeof item.id !== "string") return null;
    const original = defaultRoute.get(item.id);
    if (!original) return null;
    const savedDescription = readString(item.description, original.description);
    const routeDescription = savedDescription ===
      "Multi-mill consolidation, trade documentation, L/C coordination and air or sea dispatch."
      ? original.description
      : savedDescription;
    return {
      ...original,
      location: readString(item.location, original.location),
      shortLabel: readString(item.shortLabel, original.shortLabel),
      title: readString(item.title, original.title),
      description: routeDescription,
    };
  });
  const importedRoute = importedRouteItems.length ? importedRouteItems : defaultContent.logisticsRoute;
  const defaultCertifications = new Map(defaultContent.certifications.map((item) => [item.id, item]));
  const defaultBuyers = new Map(defaultContent.buyers.map((item) => [item.name, item]));
  const importedRegions = readList(value.sourcingRegions, defaultContent.sourcingRegions, (item, index) => {
    const name = readString(item.name, "").trim();
    if (!name) return null;
    const fallback = defaultContent.sourcingRegions[index] ?? { left: 68, top: 50 };
    const left = typeof item.left === "number" && Number.isFinite(item.left)
      ? Math.min(90, Math.max(10, item.left))
      : fallback.left;
    const top = typeof item.top === "number" && Number.isFinite(item.top)
      ? Math.min(85, Math.max(15, item.top))
      : fallback.top;
    const lat = typeof item.lat === "number" && Number.isFinite(item.lat)
      ? item.lat
      : fallback.lat;
    const lon = typeof item.lon === "number" && Number.isFinite(item.lon)
      ? item.lon
      : fallback.lon;
    return {
      id: readString(item.id, "").trim() || `region-${index + 1}`,
      name,
      left,
      top,
      ...(typeof lat === "number" ? { lat } : {}),
      ...(typeof lon === "number" ? { lon } : {}),
    };
  });

  return {
    heroTitle: readString(value.heroTitle, defaultContent.heroTitle),
    heroDescription: readString(value.heroDescription, defaultContent.heroDescription),
    heroImages: {
      denim: readString(images.denim, defaultContent.heroImages.denim),
      linen: readString(images.linen, defaultContent.heroImages.linen),
      fabric: readString(images.fabric, defaultContent.heroImages.fabric),
    },
    fabricCategories: importedCategories,
    showcaseSwatches: importedShowcase,
    certifications: readList(value.certifications, defaultContent.certifications, (item, index) => {
      const id = readString(item.id, "").trim() || `certification-${index + 1}`;
      const original = defaultCertifications.get(id);
      const name = readString(item.name, original?.name ?? "").trim();
      if (!name) return null;
      return {
        id,
        name,
        logoSrc: readString(item.logoSrc, original?.logoSrc ?? "").trim() || original?.logoSrc,
      };
    }),
    buyers: readList(value.buyers, defaultContent.buyers, (item) => {
      const name = readString(item.name, "").trim();
      if (!name) return null;
      const original = defaultBuyers.get(name);
      return {
        name,
        market: readString(item.market, original?.market ?? "").trim() || original?.market || "",
        logoSrc: readString(item.logoSrc, original?.logoSrc ?? "").trim() || original?.logoSrc,
      };
    }),
    testimonials: readList(value.testimonials, defaultContent.testimonials, (item, index) => {
      const quote = readString(item.quote, "").trim();
      if (!quote) return null;
      return {
        id: readString(item.id, "").trim() || `testimonial-${index + 1}`,
        quote,
        name: readString(item.name, "").trim(),
        role: readString(item.role, "").trim(),
        company: readString(item.company, "").trim(),
      };
    }),
    logisticsRoute: importedRoute,
    sourcingRegions: importedRegions.length ? importedRegions : defaultContent.sourcingRegions,
    sourcingRegionNote: readString(value.sourcingRegionNote, defaultContent.sourcingRegionNote).trim(),
    whatsappUrl:
      readString(value.whatsappUrl, defaultContent.whatsappUrl).trim() ||
      defaultContent.whatsappUrl,
    sampleMinimumReference: {
      article: readString(minimum.article, defaultContent.sampleMinimumReference.article),
      composition: readString(minimum.composition, defaultContent.sampleMinimumReference.composition),
      construction: readString(minimum.construction, defaultContent.sampleMinimumReference.construction),
      weight: readString(minimum.weight, defaultContent.sampleMinimumReference.weight),
      finish: readString(minimum.finish, defaultContent.sampleMinimumReference.finish),
      mcq: readString(minimum.mcq, defaultContent.sampleMinimumReference.mcq),
      moq: readString(minimum.moq, defaultContent.sampleMinimumReference.moq),
      unitNote:
        readString(minimum.unitNote, defaultContent.sampleMinimumReference.unitNote) ===
        "The sample label does not identify whether kg or yards applies to this article."
          ? defaultContent.sampleMinimumReference.unitNote
          : readString(minimum.unitNote, defaultContent.sampleMinimumReference.unitNote),
    },
  };
}

function loadSavedContent(): SiteContent {
  if (typeof window === "undefined") return defaultContent;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? normalizeSiteContent(JSON.parse(saved)) : defaultContent;
  } catch {
    return defaultContent;
  }
}

interface SiteContentContextValue {
  content: SiteContent;
  setContent: Dispatch<SetStateAction<SiteContent>>;
  resetContent: () => void;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState(loadSavedContent);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch {
      // The in-memory preview still works if browser storage is unavailable.
    }
  }, [content]);

  const resetContent = useCallback(() => setContent(defaultContent), []);
  const value = useMemo(
    () => ({ content, setContent, resetContent }),
    [content, resetContent]
  );

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent(): SiteContentContextValue {
  const value = useContext(SiteContentContext);
  if (!value) throw new Error("useSiteContent must be used inside SiteContentProvider.");
  return value;
}
