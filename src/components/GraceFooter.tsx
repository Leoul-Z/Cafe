import { FormEvent, useState } from "react";
import { Check, Send, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
import { useSiteData } from "../context/SiteDataContext";

const STORAGE_KEY = "grace_cafe_feedback_v1";

export function GraceFooter() {
  const { data } = useSiteData();
  const telHref = `tel:${data.info.phone.replace(/\s+/g, "")}`;

  const [rating, setRating] = useState(5);
  const [hovered, setHovered] = useState(0);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [flyKey, setFlyKey] = useState(0);

  const activeRating = hovered || rating;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const prev = raw ? JSON.parse(raw) : [];
      const next = [
        {
          id: `fb-${Date.now()}`,
          name: "Guest",
          rating,
          topic: "General",
          message: trimmed,
          createdAt: new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          }),
        },
        ...(Array.isArray(prev) ? prev : []),
      ].slice(0, 10);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
    setMessage("");
    setFlyKey((k) => k + 1);
    setSent(true);
    setTimeout(() => setSent(false), 3200);
  };

  return (
    <footer className="flex w-full flex-col items-center bg-[#142a26] px-12 pt-10 pb-6 mobile:px-5 mt-auto">
      <div className="flex w-full max-w-[1440px] flex-col items-start gap-6">
        {/* Top links row */}
        <div className="flex w-full items-center justify-between border-b border-solid border-[#3b5c55] pb-4 gap-6 mobile:flex-col mobile:items-start mobile:gap-3">
          <span className="font-['Poppins'] text-[16px] font-[500] leading-[24px] text-[#e5dccb]">
            {data.info.weekdayHours} · {data.info.city}
          </span>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/menu"
              className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#f3ede2] hover:text-[#e3c38e] transition-colors"
            >
              Menu
            </Link>
            <Link
              to="/visit"
              className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#f3ede2] hover:text-[#e3c38e] transition-colors"
            >
              Visit
            </Link>
            <Link
              to="/admin"
              className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#d9d1c0] hover:text-[#e3c38e] transition-colors"
            >
              Admin
            </Link>
            <a
              href={telHref}
              className="font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#e3c38e] hover:underline"
            >
              {data.info.phone}
            </a>
          </div>
        </div>

        {/* Feedback row */}
        <div
          id="feedback"
          className="flex w-full items-start justify-between gap-10 border-b border-solid border-[#3b5c55] py-8 mobile:flex-col mobile:items-start mobile:gap-5 mobile:py-6"
        >
          <div className="flex max-w-[360px] flex-col gap-1.5">
            <span className="font-['Poppins'] text-[22px] font-[700] leading-[28px] tracking-[-0.02em] text-[#f3ede2]">
              How was your cup?
            </span>
            <span className="font-['Poppins'] text-[14px] leading-[22px] text-[#d9d1c0]">
              Loved a pour or spotted something we can improve? Leave a quick
              note for our team.
            </span>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-[600px] flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div
                className="flex items-center gap-1"
                onMouseLeave={() => setHovered(0)}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`Rate ${star} out of 5 stars`}
                    aria-pressed={rating === star}
                    onMouseEnter={() => setHovered(star)}
                    onClick={() => setRating(star)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3b5c55] bg-[#1a3530] transition-transform hover:border-[#e3c38e] active:scale-90"
                  >
                    <Star
                      className={`h-4.5 w-4.5 h-[18px] w-[18px] transition-colors ${
                        star <= activeRating
                          ? "fill-[#e3c38e] text-[#e3c38e]"
                          : "text-[#54756e]"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
              <span className="font-['Poppins'] text-[12px] font-[500] text-[#d9d1c0]">
                {activeRating} / 5 stars
              </span>
            </div>

            <div className="flex items-end gap-3 mobile:flex-col mobile:items-stretch">
              <textarea
                rows={2}
                aria-label="Leave feedback"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a quick note about our drinks, cakes, or service…"
                className="w-full resize-none rounded-2xl border border-[#3b5c55] bg-[#1a3530] px-4 py-3 font-['Poppins'] text-[14px] leading-[21px] text-[#f3ede2] placeholder:text-[#a8b8b2] outline-none focus:border-[#e3c38e]"
              />
              <motion.button
                type="submit"
                aria-label="Send feedback"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="relative inline-flex h-[48px] shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#e3c38e] px-6 font-['Poppins'] text-[13.5px] font-[600] text-[#1a3530] hover:bg-[#f3ede2] transition-colors mobile:w-full"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {sent ? (
                    <motion.span
                      key="sent"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, delay: 0.2 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Check
                        className="h-4 w-4"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>Sent</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key={`idle-${flyKey}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="inline-flex items-center gap-2"
                    >
                      <span>Send feedback</span>
                      <motion.span
                        className="inline-flex"
                        exit={{
                          x: 24,
                          y: -44,
                          rotate: -12,
                          scale: 0.85,
                          opacity: 0,
                        }}
                        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      </motion.span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </form>
        </div>

        <span className="font-['Poppins'] text-[96px] font-[700] leading-[88px] tracking-tighter text-[#f3ede2] mobile:text-[44px] mobile:leading-[44px]">
          {data.info.cafeName}
        </span>
        <div className="flex w-full items-center justify-between mobile:flex-col mobile:items-start mobile:justify-start mobile:gap-1">
          <span className="font-['Poppins'] text-[12px] font-[600] leading-[18px] tracking-[0.3em] text-[#e3c38e]">
            ADDIS ABABA
          </span>
          <span className="font-['Poppins'] text-[12px] font-[400] leading-[18px] text-[#d9d1c0]">
            © 2026 {data.info.cafeName} · {data.info.city}
          </span>
        </div>
      </div>
    </footer>
  );
}
