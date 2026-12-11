import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ShowWaiterBar } from "./components/ShowWaiterBar";
import { PinnedItemsProvider } from "./context/PinnedItemsContext";
import { SiteDataProvider } from "./context/SiteDataContext";
import { HomePage } from "./pages/HomePage";
import { MenuPage } from "./pages/MenuPage";
import { VisitUsPage } from "./pages/VisitUsPage";

const AdminPage = lazy(() =>
  import("./pages/AdminPage").then((m) => ({ default: m.AdminPage }))
);

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="w-full"
      >
        <Suspense fallback={<div className="min-h-screen w-full bg-[#1a3530]" />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/visit" element={<VisitUsPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteDataProvider>
        <PinnedItemsProvider>
          <BrowserRouter>
            <AnimatedRoutes />
            <ShowWaiterBar />
          </BrowserRouter>
        </PinnedItemsProvider>
      </SiteDataProvider>
    </MotionConfig>
  );
}

export default App;
