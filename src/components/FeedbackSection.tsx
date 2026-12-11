import { FormEvent, useEffect, useState } from "react";
import { CheckCircle2, Send, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const TOPICS = ["Drinks", "Cakes", "Service", "Menu"];
const STORAGE_KEY = "grace_cafe_feedback_v1";

interface FeedbackEntry {
  id: string;
  name: string;
  rating: number;
  topic: string;
  message: string;
  createdAt: string;
}

export function FeedbackSection() {
  const [entries, setEntries] = useState<FeedbackEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors
    }
  }, [entries]);

  const activeRating = hoveredRating || rating;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) {
      setError("Add a short note before sending.");
      return;
    }

    const entry: FeedbackEntry = {
      id: `fb-${Date.now()}`,
      name: name.trim() || "Guest",
      rating,
      topic,
      message: trimmed,
      createdAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
    };

    setEntries((prev) => [entry, ...prev].slice(0, 5));
    setName("");
    setMessage("");
    setError("");
    setSubmitted(true);
  };

  return (
    <section
      id="feedback"
      aria-labelledby="feedback-heading"
      className="w-full bg-[#e5dccb] text-[#1a3530]"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-[1fr_1.15fr] items-start gap-16 px-12 py-14 mobile:grid-cols-1 mobile:gap-7 mobile:px-5 mobile:py-10">
        {/* Left: Editorial lead + quiet hairline list of saved notes */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-3"
        >
          <h2
            id="feedback-heading"
            className="font-['Poppins'] text-[38px] font-[700] leading-[42px] tracking-[-0.025em] text-[#1a3530] mobile:text-[28px] mobile:leading-[33px]"
          >
            How was your cup?
          </h2>
          <p className="max-w-[380px] font-['Poppins'] text-[14.5px] leading-[23px] text-[#3a4a45]">
            Share a quick thought on the drinks, cakes, or menu clarity. Every
            note goes directly to our team.
          </p>

          {entries.length > 0 && (
            <div className="mt-4 flex w-full max-w-[400px] flex-col">
              {entries.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-1 border-t border-[#1a3530]/15 py-3"
                >
                  <div className="flex items-center justify-between gap-2 text-[12px] font-['Poppins']">
                    <span className="font-[600] text-[#1a3530]">
                      {item.name}{" "}
                      <span className="font-[400] text-[#5d6b66]">
                        · {item.topic}
                      </span>
                    </span>
                    <span className="tabular-nums text-[11px] font-[600] text-[#7a521a]">
                      {"★".repeat(item.rating)} · {item.createdAt}
                    </span>
                  </div>
                  <p className="font-['Poppins'] text-[13px] leading-[19px] text-[#3a4a45]">
                    {item.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Right: Flat, airy single-surface form */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[540px] justify-self-end rounded-2xl bg-[#f3ede2] p-6 mobile:max-w-full mobile:justify-self-stretch mobile:p-5"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="flex items-center justify-between gap-4 py-4 mobile:flex-col mobile:items-start"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2
                    className="h-6 w-6 shrink-0 text-[#1a3530]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-['Poppins'] text-[16px] font-[700] text-[#1a3530]">
                      Ameseginalehu — thank you.
                    </p>
                    <p className="font-['Poppins'] text-[13px] text-[#3a4a45]">
                      Your note has been saved.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="shrink-0 rounded-full border border-[#1a3530]/25 px-4 py-2 font-['Poppins'] text-[12px] font-[600] text-[#1a3530] hover:bg-[#1a3530] hover:text-[#f3ede2] transition-colors"
                >
                  Write another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
              >
                {/* Compact top row: stars + topic selector */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-1"
                    onMouseLeave={() => setHoveredRating(0)}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        aria-label={`Rate ${star} out of 5 stars`}
                        aria-pressed={rating === star}
                        onMouseEnter={() => setHoveredRating(star)}
                        onClick={() => setRating(star)}
                        className="p-0.5 transition-transform active:scale-90"
                      >
                        <Star
                          className={`h-5 w-5 transition-colors ${
                            star <= activeRating
                              ? "fill-[#e3c38e] text-[#7a521a]"
                              : "text-[#c9bfa9]"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {TOPICS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={topic === t}
                        onClick={() => setTopic(t)}
                        className={`rounded-full px-2.5 py-1 font-['Poppins'] text-[11px] font-[500] transition-colors ${
                          topic === t
                            ? "bg-[#1a3530] text-[#f3ede2]"
                            : "text-[#3a4a45] hover:bg-[#e5dccb]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1">
                  <textarea
                    id="feedback-message"
                    aria-label="Your feedback message"
                    rows={3}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="What stood out, or what can we improve?"
                    className="w-full resize-none rounded-xl border border-[#d9d1c0] bg-[#fcfaf5] px-3.5 py-2.5 font-['Poppins'] text-[13.5px] text-[#1a3530] placeholder:text-[#5d6b66] outline-none focus:border-[#1a3530]"
                  />
                  {error && (
                    <span className="font-['Poppins'] text-[11.5px] font-[500] text-[#b45309]">
                      {error}
                    </span>
                  )}
                </div>

                {/* Bottom row: optional name + submit */}
                <div className="flex items-center gap-2.5 mobile:flex-col mobile:items-stretch">
                  <input
                    id="feedback-name"
                    aria-label="Your name (optional)"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name (optional)"
                    className="flex-1 rounded-full border border-[#d9d1c0] bg-[#fcfaf5] px-4 py-2.5 font-['Poppins'] text-[13px] text-[#1a3530] placeholder:text-[#5d6b66] outline-none focus:border-[#1a3530]"
                  />
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#1a3530] px-5 py-2.5 font-['Poppins'] text-[13px] font-[600] text-[#f3ede2] hover:bg-[#24453f] transition-colors"
                  >
                    <span>Send</span>
                    <Send className="h-3.5 w-3.5 text-[#e3c38e]" aria-hidden="true" />
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
