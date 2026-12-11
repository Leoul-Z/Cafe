import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { MENU_SECTIONS, MenuSection } from "../data/menuData";

export interface SiteInfo {
  cafeName: string;
  heroSubtitle: string;
  phone: string;
  weekdayHours: string;
  weekendHours: string;
  city: string;
  marqueeItems: string[];
}

export interface SiteData {
  sections: MenuSection[];
  info: SiteInfo;
}

const DEFAULT_INFO: SiteInfo = {
  cafeName: "Grace Cafe",
  heroSubtitle:
    "Ethiopian lattes, buna, spiced shai, iced spris and fresh cake slices, all in ETB.",
  phone: "+251 11 667 4290",
  weekdayHours: "Mon–Fri 1:00–1:00 LT",
  weekendHours: "Sat–Sun 2:00–12:00 LT",
  city: "Addis Ababa, Ethiopia",
  marqueeItems: [
    "Specialty Ethiopian coffee",
    "Ethiopian buna",
    "Cakes baked every morning",
    "Qesher tea",
    "Walk-ins welcome",
    "Iced & fresh",
  ],
};

const DEFAULT_SITE_DATA: SiteData = {
  sections: MENU_SECTIONS,
  info: DEFAULT_INFO,
};

const STORAGE_KEY = "grace_cafe_site_data_v3";

interface SiteDataContextValue {
  data: SiteData;
  updateInfo: (patch: Partial<SiteInfo>) => void;
  updateSections: (sections: MenuSection[]) => void;
  resetDefaults: () => void;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

const localizeImage = (url?: string) =>
  url
    ? url.replace(
        /^https:\/\/images\.unsplash\.com\/(photo-[a-zA-Z0-9-]+)\?.*$/,
        "/images/unsplash/$1.jpg"
      )
    : url;

const DEFAULT_ITEM_MAP = new Map(
  MENU_SECTIONS.flatMap((section) =>
    section.items.map((item) => [item.id, item])
  )
);

const migrateSections = (sections: MenuSection[]): MenuSection[] =>
  sections.map((section) => ({
    ...section,
    image: localizeImage(section.image) ?? section.image,
    items: section.items.map((item) => {
      const defaults = DEFAULT_ITEM_MAP.get(item.id);
      return {
        ...item,
        name: item.name.replace(/Qeshem Shai/g, "Qesher Tea"),
        description: item.description.replace(/korarima,\s*/gi, ""),
        image: localizeImage(item.image),
        ingredients: item.ingredients ?? defaults?.ingredients ?? [],
        allergens: item.allergens ?? defaults?.allergens ?? [],
      };
    }),
  }));

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_SITE_DATA;
      const parsed = JSON.parse(raw) as Partial<SiteData>;
      return {
        sections: Array.isArray(parsed.sections)
          ? migrateSections(parsed.sections)
          : DEFAULT_SITE_DATA.sections,
        info: parsed.info
          ? {
              ...DEFAULT_INFO,
              ...parsed.info,
              heroSubtitle: parsed.info.heroSubtitle
                ? parsed.info.heroSubtitle.replace(/\s*—\s*all in ETB/g, ", all in ETB")
                : DEFAULT_INFO.heroSubtitle,
            }
          : DEFAULT_INFO,
      };
    } catch {
      return DEFAULT_SITE_DATA;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  const updateInfo = (patch: Partial<SiteInfo>) => {
    setData((prev) => ({
      ...prev,
      info: { ...prev.info, ...patch },
    }));
  };

  const updateSections = (sections: MenuSection[]) => {
    setData((prev) => ({ ...prev, sections }));
  };

  const resetDefaults = () => {
    setData(DEFAULT_SITE_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <SiteDataContext.Provider
      value={{ data, updateInfo, updateSections, resetDefaults }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error("useSiteData must be used inside SiteDataProvider");
  }
  return ctx;
}
