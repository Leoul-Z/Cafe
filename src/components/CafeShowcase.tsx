import { useState } from "react";
import { motion } from "motion/react";

const TASTING_CARDS = [
  {
    id: "oat-latte",
    eyebrow: "SIGNATURE POUR · 01",
    title: "Oat Latte",
    price: "ETB 260",
    note: "Double-shot Yirgacheffe espresso folded into velvety steamed Ethiopian oat milk.",
    tag: "MOST ORDERED",
    rotate: -2,
  },
  {
    id: "jebena-buna",
    eyebrow: "CEREMONY · 02",
    title: "Ethiopian Buna",
    price: "ETB 90",
    note: "Freshly roasted, ground to order, and poured hot from the clay jebena.",
    tag: "HOUSE CLASSIC",
    rotate: 3,
  },
  {
    id: "fudge-cake",
    eyebrow: "BAKED 6:00 AM · 03",
    title: "Chocolate Fudge Cake",
    price: "ETB 320",
    note: "Rich dark cocoa sponge layered with silky ganache, sliced warm every morning.",
    tag: "FRESH DAILY",
    rotate: -4,
  },
];

export function CafeShowcase({
  onPickCategory,
}: {
  onPickCategory: (cat: "lattes" | "cakes") => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const cycleCard = () => {
    setActiveIndex((prev) => (prev + 1) % TASTING_CARDS.length);
  };

  return (
    <section className="w-full bg-[#1a3530] text-[#f3ede2] overflow-hidden border-b border-solid border-[#3b5c55]/70">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-12 px-12 py-16 mobile:flex-col mobile:items-start mobile:gap-10 mobile:px-5 mobile:py-12">
        {/* Left Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex max-w-[500px] flex-col items-start gap-5"
        >
          <span className="font-['Poppins'] text-[11px] font-[700] tracking-[0.28em] text-[#e3c38e]">
            OUR RITUAL · ADDIS ABABA
          </span>
          <h2 className="font-['Poppins'] text-[44px] font-[700] leading-[48px] tracking-[-0.025em] text-[#f3ede2] mobile:text-[32px] mobile:leading-[36px]">
            Roasted in small batches. Baked before dawn.
          </h2>
          <p className="font-['Poppins'] text-[15px] leading-[26px] text-[#d9d1c0]">
            Every cup starts with single-origin Ethiopian beans and every slice
            comes straight from our morning oven. Tap the tasting card to cycle
            through today’s house favorites.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              onClick={() => onPickCategory("lattes")}
              className="rounded-full bg-[#e3c38e] px-5 py-2.5 font-['Poppins'] text-[13px] font-[600] text-[#1a3530] shadow-[0_6px_20px_rgba(0,0,0,0.25)]"
            >
              Explore Coffees →
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              onClick={() => onPickCategory("cakes")}
              className="rounded-full border border-solid border-[#e3c38e]/45 px-5 py-2.5 font-['Poppins'] text-[13px] font-[500] text-[#f3ede2] hover:border-[#e3c38e] hover:text-[#e3c38e] transition-colors"
            >
              Morning Cakes
            </motion.button>
          </div>
        </motion.div>

        {/* Right Tilted Tasting Card Stack */}
        <div className="relative flex h-[290px] w-full max-w-[440px] flex-none items-center justify-center mobile:h-[260px] mobile:max-w-full">
          <div className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(227,195,142,0.22)_0%,rgba(227,195,142,0)_70%)] blur-xl" />

          {TASTING_CARDS.map((card, idx) => {
            const offset =
              (idx - activeIndex + TASTING_CARDS.length) % TASTING_CARDS.length;
            const isFront = offset === 0;
            const targetRotate = isFront ? 0 : offset === 1 ? 4 : -5;
            const targetY = offset * 10;
            const targetX = offset === 1 ? 14 : offset === 2 ? -12 : 0;
            const targetScale = 1 - offset * 0.045;
            const zIndex = TASTING_CARDS.length - offset;

            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={cycleCard}
                drag={isFront ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.35}
                onDragEnd={(_e, info) => {
                  if (Math.abs(info.offset.x) > 45 || Math.abs(info.velocity.x) > 300) {
                    cycleCard();
                  }
                }}
                aria-label={`View ${card.title} tasting note`}
                animate={{
                  rotate: targetRotate,
                  y: targetY,
                  x: targetX,
                  scale: targetScale,
                  opacity: isFront ? 1 : 0.84 - offset * 0.12,
                }}
                whileHover={isFront ? { y: -4, scale: 1.015 } : undefined}
                whileTap={isFront ? { scale: 0.98 } : undefined}
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 26,
                }}
                style={{ zIndex }}
                className="absolute w-full max-w-[380px] cursor-grab active:cursor-grabbing rounded-tl-[32px] rounded-br-[32px] rounded-tr-[12px] rounded-bl-[12px] border border-[#d9d1c0]/60 bg-[#f3ede2] p-6 text-left text-[#1a3530] shadow-[0_24px_48px_rgba(0,0,0,0.35)] mobile:p-5"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-dashed border-[#c9bfa9]">
                  <span className="font-['Poppins'] text-[10px] font-[700] tracking-[0.22em] text-[#7a521a]">
                    {card.eyebrow}
                  </span>
                  <span className="rounded-full bg-[#1a3530] px-2.5 py-0.5 font-['Poppins'] text-[10px] font-[700] tracking-[0.06em] text-[#e3c38e]">
                    {card.tag}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-3 pt-4">
                  <h3 className="font-['Poppins'] text-[24px] font-[700] leading-[28px] tracking-[-0.02em] text-[#1a3530] mobile:text-[21px]">
                    {card.title}
                  </h3>
                  <span className="font-['Poppins'] text-[18px] font-[700] text-[#7a521a] shrink-0">
                    {card.price}
                  </span>
                </div>

                <p className="pt-2.5 font-['Poppins'] text-[13px] leading-[21px] text-[#3a4a45]">
                  {card.note}
                </p>

                <div className="mt-5 flex items-center justify-between text-[11px] font-['Poppins'] font-[600] text-[#7a521a]">
                  <span>
                    {activeIndex + 1} / {TASTING_CARDS.length}
                  </span>
                  <span>Tap card for next →</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
