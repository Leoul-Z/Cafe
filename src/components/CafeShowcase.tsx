import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { SmoothImage } from "./SmoothImage";

const TASTING_CARDS = [
  {
    id: "oat-latte",
    title: "Oat Latte",
    price: "260",
    note: "Double-shot Yirgacheffe espresso folded into velvety steamed Ethiopian oat milk.",
    tag: "Most ordered",
    image: "/images/unsplash/photo-1541167760496-1628856ab772.jpg",
  },
  {
    id: "jebena-buna",
    title: "Ethiopian Buna",
    price: "90",
    note: "Freshly roasted, ground to order, and poured hot from the clay jebena.",
    tag: "House classic",
    image: "/images/unsplash/photo-1510591509098-f4fdc6d0ff04.jpg",
  },
  {
    id: "fudge-cake",
    title: "Chocolate Fudge Cake",
    price: "320",
    note: "Rich dark cocoa sponge layered with silky ganache, sliced warm every morning.",
    tag: "Baked 6:00 AM",
    image: "/images/unsplash/photo-1578985545062-69928b1d9587.jpg",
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
    <section className="w-full bg-[#1a3530] text-[#f3ede2] overflow-hidden">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-12 px-12 py-20 mobile:flex-col mobile:items-start mobile:gap-10 mobile:px-5 mobile:py-12">
        {/* Left Editorial Copy (no eyebrow per craft floor) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex max-w-[490px] flex-col items-start gap-5"
        >
          <h2 className="font-['Poppins'] text-[46px] font-[700] leading-[50px] tracking-[-0.03em] text-[#f3ede2] mobile:text-[32px] mobile:leading-[36px]">
            Roasted in small batches. Baked before dawn.
          </h2>
          <p className="max-w-[430px] font-['Poppins'] text-[15px] leading-[26px] text-[#d9d1c0]">
            Every cup starts with single-origin Ethiopian beans and every slice
            comes straight from our morning oven. Swipe or tap the card to see
            today’s favorites.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              onClick={() => onPickCategory("lattes")}
              className="group inline-flex items-center gap-2 rounded-full bg-[#e3c38e] px-5 py-2.5 font-['Poppins'] text-[13px] font-[600] text-[#1a3530] shadow-[0_6px_20px_rgba(0,0,0,0.25)]"
            >
              <span>Explore Coffees</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={2.4}
                aria-hidden="true"
              />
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

        {/* Right Tilted Stack (only front card carries text — zero bleed behind) */}
        <div className="relative flex h-[340px] w-full max-w-[440px] flex-none items-center justify-center mobile:h-[310px] mobile:max-w-full">
          {TASTING_CARDS.map((card, idx) => {
            const offset =
              (idx - activeIndex + TASTING_CARDS.length) % TASTING_CARDS.length;
            const isFront = offset === 0;
            const targetRotate = isFront ? 0 : offset === 1 ? 4 : -5;
            const targetY = offset * 8;
            const targetX = offset === 1 ? 16 : offset === 2 ? -14 : 0;
            const targetScale = 1 - offset * 0.04;
            const zIndex = TASTING_CARDS.length - offset;

            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={cycleCard}
                drag={isFront ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.32}
                onDragEnd={(_e, info) => {
                  if (
                    Math.abs(info.offset.x) > 45 ||
                    Math.abs(info.velocity.x) > 300
                  ) {
                    cycleCard();
                  }
                }}
                aria-label={
                  isFront
                    ? `${card.title}, ETB ${card.price}. Tap for next favorite.`
                    : `Show ${card.title}`
                }
                animate={{
                  rotate: targetRotate,
                  y: targetY,
                  x: targetX,
                  scale: targetScale,
                }}
                whileHover={isFront ? { y: -4, scale: 1.015 } : undefined}
                whileTap={isFront ? { scale: 0.985 } : undefined}
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 26,
                }}
                style={{ zIndex }}
                className={`absolute h-[300px] w-full max-w-[360px] overflow-hidden rounded-[24px] text-left shadow-[0_24px_48px_rgba(0,0,0,0.36)] mobile:h-[280px] mobile:max-w-[320px] ${
                  isFront
                    ? "cursor-grab active:cursor-grabbing bg-[#f3ede2] text-[#1a3530]"
                    : offset === 1
                    ? "cursor-pointer bg-[#e5dccb]"
                    : "cursor-pointer bg-[#d2c8b6]"
                }`}
              >
                {isFront && (
                  <div className="flex h-full w-full flex-col">
                    <div className="relative h-[155px] w-full flex-none overflow-hidden bg-[#d9d1c0] mobile:h-[140px]">
                      <SmoothImage
                        alt={card.title}
                        src={card.image}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-[#1a3530]/90 px-2.5 py-1 font-['Poppins'] text-[10px] font-[600] text-[#e3c38e] backdrop-blur-sm">
                        {card.tag}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4.5 p-[18px]">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-['Poppins'] text-[20px] font-[700] leading-[24px] tracking-[-0.02em] text-[#1a3530]">
                            {card.title}
                          </h3>
                          <span className="tabular-nums shrink-0 font-['Poppins'] text-[16px] font-[700] text-[#7a521a]">
                            ETB {card.price}
                          </span>
                        </div>
                        <p className="font-['Poppins'] text-[12.5px] leading-[18px] text-[#3a4a45] line-clamp-2">
                          {card.note}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          {TASTING_CARDS.map((dot, dotIdx) => (
                            <span
                              key={dot.id}
                              className={`h-1.5 rounded-full transition-all duration-300 ${
                                dotIdx === activeIndex
                                  ? "w-5 bg-[#1a3530]"
                                  : "w-1.5 bg-[#c9bfa9]"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 font-['Poppins'] text-[11px] font-[600] text-[#7a521a]">
                          Next
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
