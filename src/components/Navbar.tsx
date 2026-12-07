import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/menu", label: "Menu", end: false },
  { to: "/visit", label: "Visit", end: false },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    if (!mobileOpen && latest > 120 && latest > previous) {
      setHidden(true);
    } else if (latest < previous || latest <= 120) {
      setHidden(false);
    }
  });

  return (
    <header className="sticky top-0 z-40 flex w-full flex-col items-center px-6 pt-3 pb-2 mobile:px-3 mobile:pt-2.5 pointer-events-none">
      <motion.nav
        layout
        initial={{ opacity: 0, y: -18 }}
        animate={
          hidden
            ? { opacity: 0, y: -96 }
            : { opacity: 1, y: 0 }
        }
        transition={{
          y: { type: "spring", stiffness: 380, damping: 32 },
          opacity: { duration: 0.25 },
          layout: { type: "spring", stiffness: 360, damping: 30 },
        }}
        className={`pointer-events-auto relative flex w-full max-w-[1280px] flex-col overflow-hidden border transition-colors duration-300 ${
          mobileOpen ? "rounded-[24px]" : "rounded-full mobile:rounded-[28px]"
        } ${
          scrolled
            ? "bg-[#1a3530]/95 border-[#e3c38e]/30 shadow-[0_16px_40px_rgba(26,53,48,0.32)] backdrop-blur-md"
            : "bg-[#1a3530]/88 border-[#f3ede2]/15 shadow-[0_8px_24px_rgba(26,53,48,0.18)] backdrop-blur-sm"
        }`}
      >
        <div className="flex w-full items-center justify-between gap-3 px-5 py-2.5 mobile:px-3.5 mobile:py-2">
          {/* Brand */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
          >
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              aria-label="Grace Cafe Home"
              className="flex items-center gap-3 mobile:gap-2"
            >
              <motion.div
                whileHover={{ rotate: -6, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 420, damping: 22 }}
                className="flex h-10 w-10 flex-none items-center justify-center bg-[#e3c38e] rounded-tl-[14px] rounded-br-[14px] rounded-tr-[4px] rounded-bl-[4px] shadow-[0_4px_12px_rgba(0,0,0,0.2)] mobile:h-8 mobile:w-8 mobile:rounded-tl-[10px] mobile:rounded-br-[10px]"
              >
                <span className="font-['Poppins'] text-[20px] font-[700] leading-none text-[#1a3530] mobile:text-[16px]">
                  G
                </span>
              </motion.div>
              <div className="flex flex-col items-start">
                <span className="font-['Poppins'] text-[16px] font-[700] leading-[18px] tracking-[0.28em] text-[#f3ede2] mobile:text-[13px] mobile:leading-[15px] mobile:tracking-[0.2em]">
                  GRACE
                </span>
                <span className="whitespace-nowrap font-['Poppins'] text-[8px] font-[600] leading-[12px] tracking-[0.32em] text-[#e3c38e] mobile:text-[7px] mobile:leading-[10px] mobile:tracking-[0.18em]">
                  CAFE · ADDIS ABABA
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Pill Links */}
          <div className="flex items-center gap-1 rounded-full bg-[#f3ede2]/[0.07] border border-[#f3ede2]/10 p-1 mobile:hidden">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative rounded-full px-5 py-1.5 font-['Poppins'] text-[13px] leading-[20px] transition-colors duration-200 ${
                    isActive
                      ? "font-[600] text-[#1a3530]"
                      : "font-[500] text-[#f3ede2]/85 hover:text-[#e3c38e]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 440,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#e3c38e] shadow-[0_2px_10px_rgba(227,195,142,0.35)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right CTA + Mobile Quick Menu & Animated Hamburger */}
          <div className="flex items-center gap-2">
            <motion.div
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="mobile:hidden"
            >
              <Link
                to="/menu"
                onClick={() => setMobileOpen(false)}
                className="group flex items-center gap-2 rounded-full bg-[#e3c38e] px-5 py-2 font-['Poppins'] text-[13px] font-[600] text-[#1a3530] shadow-[0_4px_14px_rgba(0,0,0,0.2)] hover:bg-[#f3ede2] transition-colors"
              >
                <span>See the menu</span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileTap={{ scale: 0.92 }}
              className="hidden mobile:flex"
            >
              <Link
                to="/menu"
                onClick={() => setMobileOpen(false)}
                className="group flex items-center gap-1 rounded-full bg-[#e3c38e] px-3.5 py-1.5 font-['Poppins'] text-[11px] font-[600] text-[#1a3530] shadow-[0_2px_10px_rgba(0,0,0,0.2)]"
              >
                <span>Menu</span>
                <span className="transition-transform duration-200 group-active:translate-x-0.5">
                  →
                </span>
              </Link>
            </motion.div>

            <motion.button
              type="button"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="hidden mobile:flex h-8 w-8 flex-col items-center justify-center gap-1.5 rounded-full border border-solid border-[#e3c38e]/50 bg-[#f3ede2]/[0.06] text-[#f3ede2]"
            >
              <motion.span
                animate={
                  mobileOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }
                }
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                className="h-[1.5px] w-3.5 rounded-full bg-[#f3ede2]"
              />
              <motion.span
                animate={
                  mobileOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }
                }
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                className="h-[1.5px] w-3.5 rounded-full bg-[#e3c38e]"
              />
            </motion.button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="hidden mobile:flex w-full flex-col border-t border-solid border-[#3b5c55]/70 px-3.5 pt-2.5 pb-3.5 gap-1.5 overflow-hidden"
            >
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{
                    delay: idx * 0.05,
                    duration: 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `relative flex items-center justify-between rounded-2xl px-3.5 py-2.5 font-['Poppins'] text-[14px] transition-colors ${
                        isActive
                          ? "font-[600] text-[#1a3530]"
                          : "font-[500] text-[#f3ede2] hover:bg-[#f3ede2]/10"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <motion.span
                            layoutId="navbar-mobile-active-pill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-2xl bg-[#e3c38e]"
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                        <span className="relative z-10 text-[12px] opacity-75">
                          →
                        </span>
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14, duration: 0.25 }}
                className="mt-1 flex items-center justify-between rounded-xl bg-[#24453f]/70 px-3.5 py-2 text-[11px] font-['Poppins'] text-[#d9d1c0]"
              >
                <span className="flex items-center gap-2 font-[600] tracking-[0.12em] text-[#e3c38e]">
                  <motion.span
                    animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.2,
                      ease: "easeInOut",
                    }}
                    className="h-1.5 w-1.5 rounded-full bg-[#7fd18b]"
                  />
                  OPEN TODAY
                </span>
                <span>1:00–1:00 LT · Addis Ababa</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Spring-smoothed scroll progress indicator */}
        <div className="h-[2px] w-full bg-transparent">
          <motion.div
            className="h-full w-full origin-left bg-[#e3c38e]"
            style={{ scaleX }}
          />
        </div>
      </motion.nav>
    </header>
  );
}
