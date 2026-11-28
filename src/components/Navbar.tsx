import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { XleoLogo } from "./XleoLogo";

const NAV_LINKS = [
  { to: "/", label: "HOME", end: true },
  { to: "/menu", label: "MENU", end: false },
  { to: "/visit", label: "VISIT", end: false },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="sticky top-0 z-30 flex w-full flex-col items-center border-b border-solid border-ink bg-paper/95 backdrop-blur-sm">
      <div className="flex w-full max-w-[1120px] items-center justify-between px-10 py-4 gap-6 mobile:px-5">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          aria-label="XLEO CAFE Home"
          className="hover:opacity-85 transition-opacity"
        >
          <XleoLogo variant="light" />
        </Link>

        <div className="flex items-center gap-8 mobile:hidden">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive
                  ? "text-mono font-mono text-cobalt border-b-2 border-solid border-cobalt pb-1"
                  : "text-mono font-mono text-ink hover:text-cobalt transition-colors pb-1 border-b-2 border-transparent"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/menu"
            onClick={() => setMobileOpen(false)}
            className="flex h-10 items-center rounded-sm bg-cobalt px-4 hover:bg-ink transition-colors"
          >
            <span className="whitespace-nowrap text-mono font-mono text-[#ffffff]">
              SEE THE MENU
            </span>
          </Link>

          <button
            type="button"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="hidden mobile:flex h-10 w-10 items-center justify-center rounded-sm border border-solid border-ink text-ink hover:bg-cobalt-soft transition-colors"
          >
            <span className="text-mono font-mono">
              {mobileOpen ? "✕" : "≡"}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="hidden mobile:flex w-full flex-col border-t border-solid border-ink px-5 py-3 gap-3 bg-paper">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-mono font-mono text-cobalt py-1"
                  : "text-mono font-mono text-ink py-1"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}

      {/* Scroll progress indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-cobalt transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>
    </nav>
  );
}
