import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Reveal } from "../components/Reveal";
import { MENU_SECTIONS, MenuCategoryId } from "../data/menuData";

type FilterOption = "all" | MenuCategoryId;

export function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [activeCategory, setActiveCategory] = useState<FilterOption>("all");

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

    return MENU_SECTIONS.filter(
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
  }, [query, activeCategory]);

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-paper">
      <Navbar />
      <header className="flex w-full max-w-[1120px] flex-col items-start gap-6 px-10 pt-10 pb-8 mobile:gap-4 mobile:px-5 mobile:py-6">
        <div className="flex w-full items-end justify-between gap-6 mobile:flex-col mobile:items-start mobile:justify-start mobile:gap-3">
          <h1 className="text-display font-display text-ink mobile:text-[72px] mobile:leading-[64px]">
            MENU
          </h1>
          <p className="max-w-[360px] text-item font-item text-ink pb-3 mobile:pb-0">
            Lattes, Ethiopian coffee, hot drinks, soft drinks and fresh cakes
            baked every morning.
          </p>
        </div>
      </header>

      <nav
        aria-label="Menu filters"
        className="flex w-full flex-col items-center border-y border-solid border-ink bg-paper sticky top-0 z-10"
      >
        <div className="flex w-full max-w-[1120px] items-center gap-4 px-10 py-3 mobile:flex-col mobile:items-start mobile:gap-3 mobile:px-5">
          <div className="flex h-11 w-72 flex-none items-center gap-2 rounded-sm border-2 border-solid border-ink bg-[#ffffff] px-3 mobile:w-full">
            <svg
              aria-hidden="true"
              className="font-['Archivo'] text-[18px] font-[400] leading-[27px] text-ink shrink-0"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
            >
              <ellipse
                cx="11"
                cy="11"
                rx="7"
                ry="7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="butt"
                strokeLinejoin="miter"
              />
              <path
                d="M16.5 16.5 L21 21"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="butt"
                strokeLinejoin="miter"
              />
            </svg>
            <input
              aria-label="Search menu items"
              className="w-44 flex-none text-body font-body text-ink outline-none placeholder:text-[#a3a3a3] grow bg-transparent"
              placeholder="Search latte, cake, tea, iced…"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              type="search"
            />
          </div>
          <div className="flex items-center gap-2 grow overflow-x-auto mobile:w-full mobile:flex-none">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`flex h-9 items-center rounded-sm px-3 transition-colors ${
                activeCategory === "all"
                  ? "bg-cobalt text-[#ffffff]"
                  : "border border-solid border-ink text-ink hover:bg-cobalt-soft"
              }`}
            >
              <span className="whitespace-nowrap text-mono font-mono">ALL</span>
            </button>
            {MENU_SECTIONS.map((section) => {
              const isSelected = activeCategory === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveCategory(section.id)}
                  className={`flex h-9 items-center rounded-sm px-3 transition-colors ${
                    isSelected
                      ? "bg-cobalt text-[#ffffff]"
                      : "border border-solid border-ink text-ink hover:bg-cobalt-soft"
                  }`}
                >
                  <span className="whitespace-nowrap text-mono font-mono">
                    {section.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="flex w-full max-w-[1120px] flex-col items-start gap-14 px-10 py-12 mobile:gap-10 mobile:px-5 mobile:py-8 grow">
        {filteredSections.length === 0 ? (
          <div className="flex w-full flex-col items-start gap-4 border-2 border-dashed border-ink p-8 rounded-sm">
            <h2 className="text-section font-section text-ink">
              Nothing matches “{query}”
            </h2>
            <p className="text-body font-body text-muted">
              Try searching for latte, cake, tea, mango, vegan, or clear your
              filters to see the full menu.
            </p>
            <button
              type="button"
              onClick={() => {
                handleQueryChange("");
                setActiveCategory("all");
              }}
              className="flex h-10 items-center rounded-sm bg-cobalt px-4 hover:bg-ink transition-colors"
            >
              <span className="text-mono font-mono text-[#ffffff]">
                CLEAR FILTERS
              </span>
            </button>
          </div>
        ) : (
          filteredSections.map((section) => (
            <Reveal key={section.id} className="w-full">
              <section className="flex w-full flex-col items-start gap-4">
              <div className="flex w-full justify-between border-b-2 border-solid border-ink pb-2 items-baseline gap-4">
                <h2 className="text-section font-section text-ink">
                  {section.title}
                </h2>
                <span className="text-mono font-mono text-muted">
                  {section.subtitle}
                </span>
              </div>
              <div
                className={`w-full grid ${
                  section.columns === 3 ? "grid-cols-3" : "grid-cols-4"
                } items-stretch ${
                  section.columns === 3 ? "gap-x-8" : "gap-x-6"
                } gap-y-10 mobile:grid-cols-1 mobile:gap-y-0`}
              >
                {section.items.map((item) => (
                  <article
                    key={item.id}
                    className="group flex grow shrink-0 basis-0 flex-col items-start gap-3 mobile:flex-row mobile:gap-4 mobile:border-b mobile:border-x-0 mobile:border-t-0 mobile:border-dashed mobile:border-ink mobile:px-0 mobile:py-4"
                  >
                    <div
                      className={`${section.imageHeightClass} w-full flex-none overflow-hidden rounded-sm mobile:h-24 mobile:w-24 mobile:flex-none`}
                    >
                      <img
                        alt={item.name}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        src={item.image}
                      />
                    </div>
                    <div className="flex w-full flex-col items-start gap-1 grow">
                      <div className="flex w-full items-start justify-between gap-3">
                        <span className="text-item font-item text-ink">
                          {item.name}
                        </span>
                        <span className="text-price font-price text-ink shrink-0">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-body font-body text-muted">
                        {item.description}
                      </p>
                      {item.tags.length > 0 && (
                        <div className="flex items-center gap-1.5 pt-1">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className={
                                tag === "ICED"
                                  ? "text-mono font-mono text-[#ffffff] rounded-sm bg-cobalt px-1.5 py-0.5"
                                  : "text-mono font-mono text-ink rounded-sm border border-solid border-ink px-1.5 py-0.5"
                              }
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
            </Reveal>
          ))
        )}
      </main>

      <footer className="flex w-full flex-col items-center bg-ink">
        <div className="flex w-full max-w-[1120px] flex-col items-start gap-6 px-10 pt-8 pb-6 mobile:gap-5 mobile:px-5 mobile:pt-6">
          <div className="w-full items-start gap-10 grid grid-cols-3 mobile:gap-6 mobile:grid-cols-1">
            <div className="flex flex-col items-start gap-2 self-stretch border-t-2 border-solid border-[#ffffff] pt-3">
              <span className="text-mono font-mono text-[#ffffff]">HOURS (LT)</span>
              <span className="text-item font-item text-[#ffffff]">
                Mon–Fri 1:00–1:00 LT
              </span>
              <span className="text-item font-item text-[#ffffff]">
                Sat–Sun 2:00–12:00 LT
              </span>
            </div>
            <div className="flex flex-col items-start gap-2 self-stretch border-t-2 border-solid border-[#ffffff] pt-3">
              <span className="text-mono font-mono text-[#ffffff]">
                FIND US
              </span>
              <span className="text-item font-item text-[#ffffff]">
                Addis Ababa
              </span>
              <span className="text-item font-item text-[#ffffff]">
                No bookings, just walk in
              </span>
            </div>
            <div className="flex flex-col items-start gap-2 self-stretch border-t-2 border-solid border-[#ffffff] pt-3">
              <span className="text-mono font-mono text-[#ffffff]">CALL</span>
              <a
                href="tel:+251116674290"
                className="text-item font-item text-[#ffffff] hover:underline"
              >
                +251 11 667 4290
              </a>
              <span className="text-body font-body text-[#ffffff]">
                Allergies? Tell us when you order.
              </span>
            </div>
          </div>
          <span className="text-display font-display text-[#ffffff] mobile:text-[72px] mobile:leading-[64px]">
            XLEO CAFE
          </span>
          <div className="flex w-full flex-wrap items-center justify-between border-t border-solid border-[#ffffff] pt-3 gap-3">
            <span className="text-mono font-mono text-[#ffffff]">
              VEG = VEGETARIAN · VEGAN = PLANT-BASED · GF = GLUTEN-FREE · ICED =
              SERVED COLD
            </span>
            <span className="text-mono font-mono text-[#ffffff]">
              PRICES IN ETB, TAX INCLUDED
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
