import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Reveal } from "../components/Reveal";
import { MENU_SECTIONS, MenuCategoryId } from "../data/menuData";

type PreviewCategory = "all" | MenuCategoryId;

export function HomePage() {
  const [selectedCategory, setSelectedCategory] =
    useState<PreviewCategory>("all");
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const onScroll = () => {
      setScrollY(Math.min(window.scrollY, 320));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const totalItems = useMemo(
    () => MENU_SECTIONS.reduce((sum, s) => sum + s.items.length, 0),
    []
  );

  const previewItems = useMemo(() => {
    if (selectedCategory === "all") {
      return MENU_SECTIONS.flatMap((section) => section.items.slice(0, 2));
    }
    return MENU_SECTIONS.find((s) => s.id === selectedCategory)?.items ?? [];
  }, [selectedCategory]);

  const handleCategoryPick = (id: PreviewCategory) => {
    setSelectedCategory(id);
    const el = document.getElementById("instant-menu");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-paper">
      <Navbar />
      <header className="flex w-full max-w-[1120px] flex-col items-start px-10 pt-10 pb-16 mobile:px-5 mobile:pt-6 mobile:pb-10">
        <h1 className="w-full font-['Archivo'] text-[120px] font-[900] leading-[112px] tracking-tighter text-ink mobile:text-[56px] mobile:leading-[54px] animate-fade-up">
          Coffee, drinks
        </h1>
        <div className="flex w-full items-center justify-end gap-8 mobile:justify-between mobile:flex-row-reverse mobile:gap-3">
          <div
            style={{
              transform: `translateY(${scrollY * 0.06}px) rotate(${
                -6 + scrollY * 0.025
              }deg)`,
            }}
            className="flex h-44 w-44 flex-none flex-col items-center justify-center gap-1.5 rounded-sm border-2 border-solid border-ink bg-[#ffffff] shadow-[6px_6px_0px_0px_#2340f5] animate-badge-in hover:scale-[1.03] hover:shadow-[8px_8px_0px_0px_#2340f5] transition-[box-shadow,transform] duration-200 cursor-default mobile:h-24 mobile:w-24 mobile:gap-0.5 mobile:shadow-[4px_4px_0px_0px_#2340f5]"
          >
            <svg
              aria-hidden="true"
              className="font-['Archivo'] text-[64px] font-[400] leading-[96px] text-ink mobile:text-[34px] mobile:leading-[51px] mobile:tracking-normal"
              width="1em"
              height="1em"
              viewBox="0 0 100 100"
            >
              <path
                className="animate-steam"
                d="M38 6q-6 8 0 16t0 14"
                fill="none"
                stroke="rgb(35 64 245)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="miter"
              />
              <path
                className="animate-steam-delayed"
                d="M56 6q-6 8 0 16t0 14"
                fill="none"
                stroke="rgb(35 64 245)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="miter"
              />
              <path
                d="M14 42h62v22q0 24-24 24H38q-24 0-24-24Z"
                fill="rgb(22 20 20)"
              />
              <path
                d="M76 50h6q10 0 10 11T82 72h-7"
                fill="none"
                stroke="rgb(22 20 20)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="miter"
              />
              <path
                d="M6 94h88"
                fill="none"
                stroke="rgb(22 20 20)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="miter"
              />
            </svg>
            <span className="font-['Archivo'] text-[34px] font-[900] leading-[30px] tracking-tighter text-ink mobile:text-[18px] mobile:leading-[16px]">
              XLEO
            </span>
            <span className="font-mono text-[10px] font-[500] leading-[10px] tracking-[0.5em] text-ink mobile:text-[7px] mobile:leading-[7px]">
              CAFE
            </span>
          </div>
          <span className="whitespace-nowrap font-['Archivo'] text-[120px] font-[900] leading-[112px] tracking-tighter text-ink animate-fade-up-delay-1 mobile:whitespace-normal mobile:text-[56px] mobile:leading-[54px]">
            &amp; fresh cakes.
          </span>
        </div>
        <div className="w-full items-start gap-8 border-t-2 border-solid border-ink pt-5 mt-8 grid grid-cols-3 animate-fade-up-delay-2 mobile:gap-6 mobile:mt-6 mobile:grid-cols-1">
          <p className="self-stretch font-body text-muted text-[17px] leading-[26px]">
            Specialty Ethiopian coffee, signature lattes, chilled drinks and
            cakes baked fresh every morning in Addis Ababa.
          </p>
          <div className="flex flex-col items-start gap-3 self-stretch">
            <Link
              to="/menu"
              className="flex h-12 w-full flex-none items-center justify-center rounded-sm bg-cobalt px-5 hover:bg-ink transition-colors"
            >
              <span className="whitespace-nowrap text-mono font-mono text-[#ffffff]">
                SEE FULL MENU
              </span>
            </Link>
            <Link
              to="/visit"
              className="flex h-12 w-full flex-none items-center justify-center rounded-sm border-2 border-solid border-ink px-5 hover:bg-cobalt-soft transition-colors"
            >
              <span className="whitespace-nowrap text-mono font-mono text-ink">
                HOURS &amp; VISIT
              </span>
            </Link>
          </div>
          <div className="flex flex-col items-start gap-2 self-stretch">
            <span className="text-mono font-mono text-cobalt">
              JUMP TO CATEGORY
            </span>
            <div className="flex w-full flex-col items-start">
              {MENU_SECTIONS.map((section, idx) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleCategoryPick(section.id)}
                  className={`flex w-full items-center justify-between py-2 px-1 hover:bg-cobalt-soft transition-colors ${
                    idx < MENU_SECTIONS.length - 1
                      ? "border-b border-dashed border-ink"
                      : ""
                  }`}
                >
                  <span className="text-item font-item text-ink">
                    {section.title}
                  </span>
                  <span className="text-mono font-mono text-muted">
                    {section.items.length}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section
        id="instant-menu"
        className="flex w-full max-w-[1120px] flex-col items-start gap-6 px-10 pb-20 mobile:gap-5 mobile:px-5 mobile:pb-12"
      >
        <div className="flex w-full flex-col items-start gap-2">
          <span className="text-mono font-mono text-cobalt">INSTANT MENU</span>
          <div className="flex w-full items-end justify-between border-b-2 border-solid border-ink pb-3 gap-6 mobile:flex-col mobile:items-start mobile:justify-start mobile:gap-3">
            <h2 className="font-['Archivo'] text-[44px] font-[900] leading-[46px] tracking-[-0.03em] text-ink mobile:text-[32px] mobile:leading-[34px]">
              Browse what we pour &amp; bake
            </h2>
            <Link
              to="/menu"
              className="text-mono font-mono text-ink hover:text-cobalt border-b-2 border-solid border-ink hover:border-cobalt pb-0.5 transition-colors"
            >
              OPEN FULL SEARCHABLE MENU →
            </Link>
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`flex h-9 items-center rounded-sm px-3 transition-colors ${
              selectedCategory === "all"
                ? "bg-cobalt text-[#ffffff]"
                : "border border-solid border-ink text-ink hover:bg-cobalt-soft"
            }`}
          >
            <span className="whitespace-nowrap text-mono font-mono">
              HIGHLIGHTS
            </span>
          </button>
          {MENU_SECTIONS.map((section) => {
            const isSelected = selectedCategory === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setSelectedCategory(section.id)}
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

        <div
          key={selectedCategory}
          className="w-full grid grid-cols-4 items-stretch gap-x-6 gap-y-10 mobile:grid-cols-2 mobile:gap-x-4 mobile:gap-y-8"
        >
          {previewItems.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 55}>
              <article className="group flex grow shrink-0 basis-0 flex-col items-start gap-3">
                <div className="h-48 w-full flex-none overflow-hidden rounded-sm mobile:h-36">
                  <img
                    alt={item.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    src={item.image}
                  />
                </div>
                <div className="flex w-full flex-col items-start gap-1">
                  <div className="flex w-full items-start justify-between gap-2 mobile:flex-col mobile:gap-0.5">
                    <span className="text-item font-item text-ink">
                      {item.name}
                    </span>
                    <span className="whitespace-nowrap text-price font-price text-ink">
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
            </Reveal>
          ))}
        </div>

        <div className="flex w-full items-center justify-center pt-2">
          <Link
            to="/menu"
            className="flex h-12 items-center rounded-sm bg-ink px-6 hover:bg-cobalt transition-colors mobile:grow mobile:shrink-0 mobile:basis-0 mobile:justify-center"
          >
            <span className="whitespace-nowrap text-mono font-mono text-[#ffffff]">
              VIEW ALL {totalItems} MENU ITEMS &amp; SEARCH
            </span>
          </Link>
        </div>
      </section>

      <section className="flex w-full flex-col items-center bg-ink">
        <Reveal className="w-full max-w-[1120px]">
          <div className="w-full items-start gap-8 px-10 pt-8 pb-4 grid grid-cols-3 mobile:gap-6 mobile:px-5 mobile:pt-8 mobile:pb-4 mobile:grid-cols-1">
          <div className="flex flex-col items-start gap-2 self-stretch border-t-2 border-solid border-[#ffffff] pt-3">
            <span className="text-mono font-mono text-[#c9c7c4]">
              HOURS (ETHIOPIAN TIME)
            </span>
            <span className="text-item font-item text-[#ffffff]">
              Mon–Fri 1:00–1:00 LT
            </span>
            <span className="text-body font-body text-[#c9c7c4]">
              Sat–Sun 2:00–12:00 LT
            </span>
          </div>
          <div className="flex flex-col items-start gap-2 self-stretch border-t-2 border-solid border-[#ffffff] pt-3">
            <span className="text-mono font-mono text-[#c9c7c4]">LOCATION</span>
            <span className="text-item font-item text-[#ffffff]">
              Addis Ababa, Ethiopia
            </span>
            <Link
              to="/visit"
              className="text-body font-body text-[#8fa0ff] hover:underline"
            >
              Hours &amp; directions →
            </Link>
          </div>
          <div className="flex flex-col items-start gap-2 self-stretch border-t-2 border-solid border-[#ffffff] pt-3">
            <span className="text-mono font-mono text-[#c9c7c4]">
              ORDER &amp; CONTACT
            </span>
            <a
              href="tel:+251116674290"
              className="text-item font-item text-[#ffffff] hover:underline"
            >
              +251 11 667 4290
            </a>
            <span className="text-body font-body text-[#c9c7c4]">
              Call ahead for cake orders.
            </span>
          </div>
        </div>
        </Reveal>
      </section>

      <footer className="flex w-full flex-col items-center bg-ink">
        <div className="flex w-full max-w-[1120px] flex-col items-start gap-4 px-10 pt-4 pb-6 mobile:px-5 mobile:pt-4">
          <div className="flex w-full items-center justify-between border-t-2 border-solid border-[#ffffff] pt-4 gap-6 mobile:flex-col mobile:items-start mobile:justify-start mobile:gap-3">
            <span className="text-item font-item text-[#ffffff]">
              Open today 1:00–1:00 LT · Addis Ababa
            </span>
            <div className="flex items-center gap-6">
              <Link
                to="/menu"
                className="text-mono font-mono text-[#ffffff] hover:underline"
              >
                MENU
              </Link>
              <Link
                to="/visit"
                className="text-mono font-mono text-[#ffffff] hover:underline"
              >
                VISIT
              </Link>
              <a
                href="tel:+251116674290"
                className="text-mono font-mono text-[#ffffff] hover:underline"
              >
                +251 11 667 4290
              </a>
            </div>
          </div>
          <span className="font-['Archivo'] text-[84px] font-[900] leading-[76px] tracking-[-0.04em] text-[#ffffff] mobile:text-[52px] mobile:leading-[48px]">
            XLEO CAFE
          </span>
          <span className="text-mono font-mono text-[#ffffff]">
            © 2026 XLEO CAFE · ADDIS ABABA
          </span>
        </div>
      </footer>
    </div>
  );
}
