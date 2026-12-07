import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/menu", label: "Menu", end: false },
  { to: "/visit", label: "Visit", end: false },
];

export function GraceHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="flex w-full max-w-[1440px] flex-col px-12 py-6 relative z-20 mobile:px-4 mobile:py-4">
      <div className="flex w-full items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 mobile:gap-2.5 min-w-0"
        >
          <motion.div
            whileHover={{ scale: 1.07, rotate: -3 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="flex h-11 w-11 flex-none items-center justify-center bg-[#e3c38e] rounded-tl-[14px] rounded-br-[14px] rounded-tr-[4px] rounded-bl-[4px] mobile:h-9 mobile:w-9 mobile:rounded-tl-[10px] mobile:rounded-br-[10px]"
          >
            <span className="font-['Poppins'] text-[22px] font-[700] leading-[24px] text-[#1a3530] mobile:text-[18px]">
              G
            </span>
          </motion.div>
          <div className="flex flex-col items-start min-w-0">
            <span className="font-['Poppins'] text-[18px] font-[700] leading-[20px] tracking-[0.3em] text-[#f3ede2] mobile:text-[15px] mobile:leading-[17px] mobile:tracking-[0.22em]">
              GRACE
            </span>
            <span className="whitespace-nowrap font-['Poppins'] text-[10px] font-[600] leading-[14px] tracking-[0.26em] text-[#e3c38e] mobile:text-[10px] mobile:tracking-[0.2em]">
              CAFE · ADDIS ABABA
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-8 mobile:hidden">
          {LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 font-['Poppins'] text-[14px] leading-[21px] transition-colors ${
                  isActive
                    ? "font-[600] text-[#e3c38e]"
                    : "font-[500] text-[#f3ede2] hover:text-[#e3c38e]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="grace-header-indicator"
                      transition={{ type: "spring", stiffness: 450, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#e3c38e]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <motion.button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="hidden mobile:flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-solid border-[#e3c38e] text-[#f3ede2] hover:bg-[#e3c38e]/15 transition-colors shrink-0"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="h-[1.5px] w-4 rounded-full bg-[#f3ede2]"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="h-[1.5px] w-4 rounded-full bg-[#e3c38e]"
          />
        </motion.button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hidden mobile:flex flex-col gap-1.5 mt-4 pt-4 border-t border-solid border-[#3b5c55] overflow-hidden"
          >
            {LINKS.map((item, idx) => (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{
                  delay: idx * 0.05,
                  duration: 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileTap={{ scale: 0.97 }}
              >
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `relative flex items-center justify-between rounded-xl px-3.5 py-2.5 font-['Poppins'] text-[15px] transition-colors ${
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
                          layoutId="grace-mobile-active-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-xl bg-[#e3c38e]"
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
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
