import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { GraceFooter } from "../components/GraceFooter";
import { GraceHeader } from "../components/GraceHeader";
import { MenuSectionList } from "../components/MenuSectionList";
import { useSiteData } from "../context/SiteDataContext";
import { MenuCategoryId } from "../data/menuData";

type FilterOption = "all" | MenuCategoryId;

export function MenuPage() {
  const { data } = useSiteData();
  const sections = data.sections;
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [activeCategory, setActiveCategory] = useState<FilterOption>("all");

  const totalItems = useMemo(
    () => sections.reduce((sum, s) => sum + s.items.length, 0),
    [sections]
  );

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (value.trim()) {
      setSearchParams({ q: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const filteredSections = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return sections
      .filter(
        (section) => activeCategory === "all" || section.id === activeCategory
      )
      .map((section) => {
        if (!normalized) return section;
        const matchingItems = section.items.filter((item) => {
          const haystack = [
            item.name,
            item.description,
            section.title,
            ...item.tags,
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(normalized);
        });
        return { ...section, items: matchingItems };
      })
      .filter((section) => section.items.length > 0);
  }, [sections, query, activeCategory]);

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-[#e5dccb]">
      <section className="relative flex w-full flex-col items-center overflow-hidden rounded-b-[48px] bg-[#1a3530] mobile:rounded-b-[28px] mobile:rounded-t-none">
        <img
          alt="Freshly brewed coffee background"
          src="/images/unsplash/photo-1495474472287-4d71bcdd2085.jpg"
          className="hero-kenburns pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(26,53,48,0.82)_0%,rgba(26,53,48,0.72)_50%,rgba(26,53,48,0.95)_100%)]" />
        <GraceHeader />

        <div className="relative z-10 flex w-full max-w-[1280px] flex-col items-start gap-8 px-10 pt-12 pb-14 mobile:gap-6 mobile:px-5 mobile:pt-6 mobile:pb-10">
          <div className="flex w-full items-end justify-between gap-8 mobile:flex-col mobile:items-start mobile:justify-start mobile:gap-4">
            <div className="flex flex-col items-start gap-2">
              <h1 className="rise font-['Poppins'] text-[88px] font-[700] leading-[88px] tracking-[-0.03em] text-[#f3ede2] mobile:text-[52px] mobile:leading-[54px]">
                The menu
              </h1>
            </div>
            <span className="rise rise-2 font-['Poppins'] text-[15px] font-[400] leading-[24px] text-[#d9d1c0] pb-2 mobile:pb-0">
              {totalItems} items · all prices in ETB · {data.info.weekdayHours}
            </span>
          </div>

          <div className="rise rise-3 flex w-full items-center justify-between border-t border-solid border-[#3b5c55] pt-6 gap-4 mobile:flex-col mobile:items-start">
            <motion.div
              layoutScroll
              className="no-scrollbar flex flex-wrap items-center gap-2 mobile:flex-nowrap mobile:overflow-x-auto mobile:w-full mobile:pb-1"
            >
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`relative whitespace-nowrap shrink-0 font-['Poppins'] text-[13px] leading-[20px] rounded-full px-4 py-2 transition-colors duration-200 ${
                  activeCategory === "all"
                    ? "font-[600] text-[#1a3530]"
                    : "font-[500] text-[#f3ede2] border border-solid border-[#3b5c55] hover:border-[#e3c38e]"
                }`}
              >
                {activeCategory === "all" && (
                  <motion.span
                    layoutId="menu-category-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#e3c38e]"
                  />
                )}
                <span className="relative z-10">All · {totalItems}</span>
              </button>
              {sections.map((section) => {
                const isSelected = activeCategory === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setActiveCategory(section.id)}
                    className={`relative whitespace-nowrap shrink-0 font-['Poppins'] text-[13px] leading-[20px] rounded-full px-4 py-2 transition-colors duration-200 ${
                      isSelected
                        ? "font-[600] text-[#1a3530]"
                        : "font-[500] text-[#f3ede2] border border-solid border-[#3b5c55] hover:border-[#e3c38e]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="menu-category-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#e3c38e]"
                      />
                    )}
                    <span className="relative z-10">
                      {section.label} · {section.items.length}
                    </span>
                  </button>
                );
              })}
            </motion.div>

            <div className="flex w-80 flex-none items-center gap-3 rounded-full bg-[#f3ede2] px-5 py-3 focus-within:ring-2 focus-within:ring-[#e3c38e] transition-shadow mobile:w-full mobile:flex-none">
              <Search
                aria-hidden="true"
                className="h-[18px] w-[18px] text-[#7a521a] shrink-0"
                strokeWidth={2}
              />
              <input
                aria-label="Search drinks and cakes"
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search drinks & cakes"
                className="w-full bg-transparent font-['Poppins'] text-[14px] font-[400] leading-[21px] text-[#1a3530] placeholder:text-[#5d6b66] outline-none"
              />
              <AnimatePresence>
                {query && (
                  <motion.button
                    type="button"
                    aria-label="Clear search"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    whileTap={{ scale: 0.85 }}
                    onClick={() => handleQueryChange("")}
                    className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#1a3530]/10 text-[#1a3530] hover:bg-[#1a3530] hover:text-[#f3ede2] transition-colors"
                  >
                    <X className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <section className="flex w-full max-w-[1440px] flex-col items-start gap-10 px-12 pt-10 pb-14 mobile:gap-8 mobile:px-5 mobile:pt-8 mobile:pb-10">
        <MenuSectionList
          sections={filteredSections}
          query={query}
          totalItems={totalItems}
          onResetFilters={() => {
            handleQueryChange("");
            setActiveCategory("all");
          }}
        />
      </section>

      <GraceFooter />
    </div>
  );
}
