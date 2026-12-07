import { ArrowDown, ArrowUp, Search, X } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { CafeShowcase } from "../components/CafeShowcase";
import { GraceFooter } from "../components/GraceFooter";
import { GraceHeader } from "../components/GraceHeader";
import { MenuSectionList } from "../components/MenuSectionList";
import { SmoothImage } from "../components/SmoothImage";
import { useSiteData } from "../context/SiteDataContext";
import { MenuCategoryId } from "../data/menuData";

type FilterOption = "all" | MenuCategoryId;

const RIBBON_HIGHLIGHTS: { label: string; badge: string; category: MenuCategoryId }[] = [
  { label: "Oat Latte", badge: "ETB 260", category: "lattes" },
  { label: "Ethiopian Buna", badge: "ETB 90", category: "lattes" },
  { label: "Qesher Tea", badge: "ETB 110", category: "hot-drinks" },
  { label: "Mango & Avocado Spris", badge: "ETB 280", category: "soft-drinks" },
  { label: "Chocolate Fudge Cake", badge: "ETB 320", category: "cakes" },
  { label: "Baked Fresh Every Morning", badge: "6:00 AM", category: "cakes" },
];

function MarqueeStrip({ onPick }: { onPick: (cat: MenuCategoryId) => void }) {
  return (
    <div className="w-full bg-[#e3c38e] py-2.5 mobile:py-2">
      <div className="marquee flex w-full overflow-hidden">
        <div className="marquee-track items-center gap-6 pr-6 mobile:gap-5 mobile:pr-5">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex items-center gap-6 mobile:gap-5"
            >
              {RIBBON_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={`${dup}-${idx}`}
                  className="flex items-center gap-6 mobile:gap-5"
                >
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 420, damping: 24 }}
                    onClick={() => onPick(item.category)}
                    className="group flex items-baseline gap-2 hover:opacity-80 transition-opacity"
                  >
                    <span className="whitespace-nowrap font-['Poppins'] text-[15px] font-[700] leading-[22px] text-[#1a3530] mobile:text-[14px] mobile:leading-[20px]">
                      {item.label}
                    </span>
                    <span className="whitespace-nowrap font-['Poppins'] text-[11px] font-[700] tracking-[0.06em] text-[#4a300c]">
                      {item.badge}
                    </span>
                  </motion.button>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                    className="inline-block font-['Poppins'] text-[13px] font-[700] text-[#4a300c]"
                  >
                    ✦
                  </motion.span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HomePage() {
  const { data } = useSiteData();
  const sections = data.sections;
  const info = data.info;

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<FilterOption>("lattes");
  const [showBackToTop, setShowBackToTop] = useState(false);

  const todayDay = new Date().getDay();
  const todayHours =
    todayDay === 0 || todayDay === 6 ? info.weekendHours : info.weekdayHours;

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });
  useMotionValueEvent(scrollY, "change", (latest) => {
    setShowBackToTop(latest > 560);
  });

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(heroScroll, [0, 1], ["0%", "18%"]);
  const leftCardY = useTransform(heroScroll, [0, 1], [0, -34]);
  const rightCardY = useTransform(heroScroll, [0, 1], [0, -56]);
  const stickerY = useTransform(heroScroll, [0, 1], [0, -72]);

  const totalItems = useMemo(
    () => sections.reduce((sum, s) => sum + s.items.length, 0),
    [sections]
  );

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

  const scrollToMenu = (cat: FilterOption = "all") => {
    setActiveCategory(cat);
    const el = document.getElementById("home-menu");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-[#e5dccb]">
      {/* Fixed top scroll-progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[#e3c38e] pointer-events-none"
      />
      {/* Hero */}
      <section
        ref={heroRef}
        className="flex min-h-[100dvh] w-full flex-col items-center overflow-hidden relative bg-[#1a3530]"
      >
        <motion.div
          style={{ y: bgY }}
          className="w-full h-full absolute inset-0 pointer-events-none"
        >
          <SmoothImage
            alt="Grace Cafe interior"
            fetchPriority="high"
            className="hero-kenburns w-full flex-none h-full object-cover"
            src="/images/unsplash/photo-1554118811-1e0d58224f24.jpg"
          />
        </motion.div>
        <div className="flex w-full items-start h-full absolute inset-0 bg-[linear-gradient(180deg,rgba(26,53,48,0.8)_0%,rgba(26,53,48,0.6)_45%,rgba(26,53,48,0.96)_100%)]" />
        <GraceHeader />

        <div className="flex w-full max-w-[1440px] items-center md:justify-between gap-8 xl:gap-12 px-12 pt-2 pb-10 grow relative mobile:flex-col mobile:items-start mobile:justify-center mobile:gap-6 mobile:px-5 mobile:pt-2 mobile:pb-4">
          <div className="flex min-w-0 flex-1 flex-col items-start gap-5 mobile:flex-none mobile:gap-3 mobile:w-full">
            <div className="hidden mobile:inline-flex items-center gap-2 rounded-full border border-[#e3c38e]/35 bg-[#24453f]/80 px-3 py-1 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e3c38e]" />
              <span className="font-['Poppins'] text-[10px] font-[600] tracking-[0.18em] text-[#e3c38e]">
                ESPRESSO &amp; BAKERY · ADDIS ABABA
              </span>
            </div>
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-['Poppins'] text-[12px] font-[700] leading-[18px] tracking-[0.3em] text-[#e3c38e] mobile:hidden"
            >
              THE MENU · ADDIS ABABA
            </motion.span>
            <motion.h1
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-['Poppins'] text-[clamp(50px,7vw,116px)] font-[700] leading-[0.94] tracking-[-0.045em] text-[#f3ede2] mobile:text-[52px] mobile:leading-[0.96]"
            >
              {info.cafeName}
            </motion.h1>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[500px] font-['Poppins'] text-[18px] font-[400] leading-[30px] text-[#e5dccb] mobile:text-[14px] mobile:leading-[22px] mobile:tracking-normal"
            >
              {info.heroSubtitle}
            </motion.span>

            {/* Primary CTAs + Desktop Category Pills */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2.5 pt-1 mobile:w-full"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                onClick={() => scrollToMenu("all")}
                className="group flex items-center justify-center gap-2 rounded-full bg-[#e3c38e] px-6 py-3.5 shadow-[0px_8px_24px_0px_rgba(0,0,0,0.25)] mobile:flex-1 mobile:py-3"
              >
                <span className="font-['Poppins'] text-[14px] font-[600] text-[#1a3530]">
                  Browse menu ({totalItems})
                </span>
                <ArrowDown
                  className="h-4 w-4 text-[#1a3530] group-hover:translate-y-0.5 transition-transform"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </motion.button>
              <motion.div
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                className="hidden mobile:flex"
              >
                <Link
                  to="/visit"
                  className="flex items-center justify-center rounded-full border border-solid border-[#f3ede2]/60 px-5 py-3 font-['Poppins'] text-[13px] font-[500] text-[#f3ede2] active:bg-[#f3ede2]/10 transition-colors"
                >
                  Visit &amp; Hours
                </Link>
              </motion.div>
              <div className="flex flex-wrap gap-2 mobile:hidden">
                {sections.map((s) => (
                  <motion.button
                    key={s.id}
                    type="button"
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 420, damping: 24 }}
                    onClick={() => scrollToMenu(s.id)}
                    className="whitespace-nowrap shrink-0 rounded-full border border-solid border-[#f3ede2]/50 px-4 py-2.5 font-['Poppins'] text-[12px] font-[500] text-[#f3ede2] hover:border-[#e3c38e] hover:text-[#e3c38e] transition-colors"
                  >
                    {s.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Mobile: Asymmetrical Editorial Dual Photo Showcase + Corner Sticker */}
          <div className="hidden mobile:flex relative w-full items-start justify-center gap-3.5 pt-2 pb-1">
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: [0, -5, 0], scale: 1 }}
              transition={{
                opacity: { duration: 0.55, delay: 0.15 },
                scale: { duration: 0.55, delay: 0.15 },
                y: { repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.7 },
              }}
              whileTap={{ scale: 0.96 }}
              className="h-48 flex-1 overflow-hidden bg-[#24453f] rounded-tl-[32px] rounded-br-[32px] rounded-tr-[10px] rounded-bl-[10px] border-[4px] border-[#f3ede2] shadow-[0px_16px_32px_0px_rgba(0,0,0,0.38)] -rotate-2"
            >
              <SmoothImage
                alt="Silky Ethiopian oat latte"
                fetchPriority="high"
                className="h-full w-full object-cover"
                src="/images/unsplash/photo-1541167760496-1628856ab772.jpg"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: [0, 5, 0], scale: 1 }}
              transition={{
                opacity: { duration: 0.55, delay: 0.25 },
                scale: { duration: 0.55, delay: 0.25 },
                y: { repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.9 },
              }}
              whileTap={{ scale: 0.96 }}
              className="mt-5 h-44 flex-1 overflow-hidden bg-[#24453f] rounded-tl-[10px] rounded-br-[10px] rounded-tr-[32px] rounded-bl-[32px] border-[4px] border-[#f3ede2] shadow-[0px_16px_32px_0px_rgba(0,0,0,0.38)] rotate-2"
            >
              <SmoothImage
                alt="Freshly baked cake slice"
                fetchPriority="high"
                className="h-full w-full object-cover"
                src="/images/unsplash/photo-1565958011703-44f9829ba187.jpg"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 360, damping: 20, delay: 0.35 }}
              whileTap={{ scale: 0.9 }}
              className="absolute right-1 -top-3 z-10"
            >
              <div className="sticker flex h-[66px] w-[66px] flex-none flex-col items-center justify-center rounded-full border-2 border-[#1a3530] bg-[#e3c38e] shadow-[0px_8px_18px_0px_rgba(0,0,0,0.35)]">
                <span className="font-['Poppins'] text-[7px] font-[700] tracking-[0.18em] text-[#1a3530]">
                  BAKED
                </span>
                <span className="font-['Poppins'] text-[12px] font-[700] leading-[14px] text-[#1a3530]">
                  fresh
                </span>
                <span className="font-['Poppins'] text-[7px] font-[700] tracking-[0.18em] text-[#1a3530]">
                  DAILY
                </span>
              </div>
            </motion.div>
          </div>

          <div className="flex h-[440px] w-[410px] xl:h-[470px] xl:w-[480px] flex-none items-start relative mobile:hidden">
            <div className="glow-pulse pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(227,195,142,0.28)_0%,rgba(227,195,142,0)_70%)] blur-xl" />

            <motion.div
              style={{ y: leftCardY }}
              whileHover={{ scale: 1.04, rotate: 2, zIndex: 15 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="h-[340px] w-[260px] xl:h-[370px] xl:w-[290px] flex-none absolute left-0 top-4 cursor-pointer"
            >
              <div className="card-l h-full w-full overflow-hidden bg-[#24453f] border-[10px] border-solid border-[#f3ede2] shadow-[0px_24px_48px_0px_#00000059] rounded-tl-[40px] rounded-br-[40px] rounded-tr-[10px] rounded-bl-[10px]">
                <SmoothImage
                  alt="Silky Ethiopian oat latte"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                  src="/images/unsplash/photo-1541167760496-1628856ab772.jpg"
                />
              </div>
            </motion.div>

            <motion.div
              style={{ y: rightCardY }}
              whileHover={{ scale: 1.04, rotate: -2, zIndex: 15 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="h-[270px] w-[215px] xl:h-[300px] xl:w-[240px] flex-none absolute right-0 bottom-0 cursor-pointer"
            >
              <div className="card-r h-full w-full overflow-hidden bg-[#24453f] border-[10px] border-solid border-[#f3ede2] shadow-[0px_24px_48px_0px_#00000059] rounded-tl-[10px] rounded-br-[10px] rounded-tr-[40px] rounded-bl-[40px]">
                <SmoothImage
                  alt="Freshly baked cake slice"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                  src="/images/unsplash/photo-1565958011703-44f9829ba187.jpg"
                />
              </div>
            </motion.div>

            <motion.div
              style={{ y: stickerY }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
              className="absolute right-6 top-0 z-20 cursor-pointer mobile:right-4 mobile:-top-1"
            >
              <div className="sticker flex h-32 w-32 flex-none flex-col items-center justify-center gap-0.5 rounded-full bg-[#e3c38e] shadow-[0px_12px_24px_0px_#0000004d] mobile:h-20 mobile:w-20">
                <span className="font-['Poppins'] text-[10px] font-[700] leading-[14px] tracking-[0.2em] text-[#1a3530] text-center mobile:text-[8px] mobile:leading-[10px]">
                  BAKED
                </span>
                <span className="font-['Poppins'] text-[22px] font-[700] leading-[24px] text-[#1a3530] text-center mobile:text-[14px] mobile:leading-[16px] mobile:tracking-normal">
                  fresh
                </span>
                <span className="font-['Poppins'] text-[10px] font-[700] leading-[14px] tracking-[0.2em] text-[#1a3530] text-center mobile:text-[8px] mobile:leading-[10px]">
                  EVERY DAY
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="rise rise-4 flex w-full max-w-[1360px] bg-[#f3ede2] items-stretch relative rounded-tl-[32px] rounded-tr-[8px] mb-0 mobile:w-auto mobile:max-w-none mobile:mx-4 mobile:mb-4 mobile:self-stretch mobile:rounded-2xl mobile:shadow-[0_12px_30px_rgba(0,0,0,0.28)]">
          <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 border-r border-solid border-[#d9d1c0] px-8 py-5 mobile:px-4 mobile:py-3">
            <span className="font-['Poppins'] text-[11px] font-[700] leading-[16px] tracking-[0.2em] text-[#7a521a] mobile:text-[9px]">
              OPEN TODAY
            </span>
            <span className="font-['Poppins'] text-[17px] font-[700] leading-[24px] text-[#1a3530] mobile:text-[13px] mobile:leading-[18px]">
              {todayHours}
            </span>
          </div>
          <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 border-r border-solid border-[#d9d1c0] px-8 py-5 mobile:hidden">
            <span className="font-['Poppins'] text-[11px] font-[700] leading-[16px] tracking-[0.2em] text-[#7a521a]">
              WEEKENDS
            </span>
            <span className="font-['Poppins'] text-[17px] font-[700] leading-[24px] text-[#1a3530]">
              {info.weekendHours}
            </span>
          </div>
          <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 px-8 py-5 mobile:px-4 mobile:py-3">
            <span className="font-['Poppins'] text-[11px] font-[700] leading-[16px] tracking-[0.2em] text-[#7a521a] mobile:text-[9px]">
              LOCATION
            </span>
            <Link
              to="/visit"
              className="font-['Poppins'] text-[17px] font-[700] leading-[24px] text-[#1a3530] hover:text-[#7a521a] transition-colors mobile:text-[13px] mobile:leading-[18px]"
            >
              {info.city}
            </Link>
          </div>
        </div>
      </section>

      <MarqueeStrip onPick={(cat) => scrollToMenu(cat)} />

      {/* Full Interactive Menu */}
      <section
        id="home-menu"
        className="relative flex w-full flex-col items-center overflow-hidden"
      >
        <img
          alt=""
          aria-hidden="true"
          src="/images/unsplash/photo-1495474472287-4d71bcdd2085.jpg"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.08] mix-blend-multiply"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#e5dccb_0%,rgba(229,220,203,0.78)_25%,rgba(229,220,203,0.92)_100%)]" />

        <div className="relative z-10 flex w-full max-w-[1440px] flex-col items-start gap-7 px-12 pt-10 pb-14 mobile:gap-5 mobile:px-5 mobile:pt-7 mobile:pb-10">
        <div className="flex w-full items-end justify-between gap-6 mobile:flex-col mobile:items-start">
          <div className="flex flex-col items-start gap-1">
            <span className="font-['Poppins'] text-[12px] font-[700] leading-[18px] tracking-[0.3em] text-[#7a521a]">
              THE MENU
            </span>
            <h2 className="font-['Poppins'] text-[52px] font-[700] leading-[56px] tracking-[-0.02em] text-[#1a3530] mobile:text-[34px] mobile:leading-[40px]">
              Poured &amp; baked today
            </h2>
          </div>

          <div className="flex w-80 flex-none items-center gap-3 rounded-full bg-[#f3ede2] border border-solid border-[#b9ae99] px-5 py-3 focus-within:border-[#1a3530] focus-within:shadow-[0_6px_20px_rgba(26,53,48,0.08)] transition-all mobile:w-full">
            <Search
              aria-hidden="true"
              className="h-[18px] w-[18px] text-[#7a521a] shrink-0"
              strokeWidth={2}
            />
            <input
              aria-label="Search drinks and cakes"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search drinks & cakes"
              className="w-full bg-transparent font-['Poppins'] text-[14px] text-[#1a3530] placeholder:text-[#5d6b66] outline-none"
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
                  onClick={() => setQuery("")}
                  className="-mr-2.5 flex h-10 w-10 flex-none items-center justify-center rounded-full text-[#1a3530] hover:bg-[#1a3530]/10 transition-colors"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1a3530]/10">
                    <X className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Category Tabs (sticky & swipeable on mobile for QR table scanning) */}
        <motion.div
          layoutScroll
          className="no-scrollbar flex w-full flex-wrap items-center gap-2 border-b border-solid border-[#c9bfa9] pb-6 mobile:flex-nowrap mobile:overflow-x-auto mobile:sticky mobile:top-0 mobile:z-20 mobile:bg-[#e5dccb]/95 mobile:backdrop-blur-sm mobile:py-3 mobile:-mx-5 mobile:px-5 mobile:w-auto mobile:self-stretch"
        >
          <button
            type="button"
            aria-pressed={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`relative whitespace-nowrap shrink-0 font-['Poppins'] text-[13px] leading-[20px] rounded-full px-4 py-2 transition-colors duration-200 ${
              activeCategory === "all"
                ? "font-[600] text-[#f3ede2]"
                : "font-[500] text-[#1a3530] bg-[#f3ede2] border border-solid border-[#c9bfa9] hover:border-[#1a3530]"
            }`}
          >
            {activeCategory === "all" && (
              <motion.span
                layoutId="home-category-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#1a3530]"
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
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(section.id)}
                className={`relative whitespace-nowrap shrink-0 font-['Poppins'] text-[13px] leading-[20px] rounded-full px-4 py-2 transition-colors duration-200 ${
                  isSelected
                    ? "font-[600] text-[#f3ede2]"
                    : "font-[500] text-[#1a3530] bg-[#f3ede2] border border-solid border-[#c9bfa9] hover:border-[#1a3530]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="home-category-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1a3530]"
                  />
                )}
                <span className="relative z-10">
                  {section.label} · {section.items.length}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Menu Sections */}
        <MenuSectionList
          sections={filteredSections}
          query={query}
          totalItems={totalItems}
          onResetFilters={() => {
            setQuery("");
            setActiveCategory("all");
          }}
        />
        </div>
      </section>

      <CafeShowcase onPickCategory={(cat) => scrollToMenu(cat)} />

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-5 right-5 z-30 flex items-center gap-1.5 rounded-full border border-[#e3c38e]/50 bg-[#1a3530]/95 px-4 py-2.5 font-['Poppins'] text-[12px] font-[600] text-[#e3c38e] shadow-[0_12px_30px_rgba(26,53,48,0.35)] backdrop-blur-md"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <GraceFooter />
    </div>
  );
}
