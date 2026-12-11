import { useState } from "react";
import { AlertTriangle, Check, Pin, SearchX } from "lucide-react";
import { motion } from "motion/react";
import { usePinnedItems } from "../context/PinnedItemsContext";
import { MenuItem, MenuSection } from "../data/menuData";
import { ItemDetailModal } from "./ItemDetailModal";
import { Reveal } from "./Reveal";
import { SmoothImage } from "./SmoothImage";

interface MenuSectionListProps {
  sections: MenuSection[];
  query: string;
  totalItems: number;
  onResetFilters: () => void;
}

export function MenuSectionList({
  sections,
  query,
  totalItems,
  onResetFilters,
}: MenuSectionListProps) {
  const { isPinned, getEntry, togglePin } = usePinnedItems();
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);

  if (sections.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full flex-col items-start gap-4 bg-[#f3ede2] p-8 rounded-tl-[32px] rounded-br-[32px] rounded-tr-[12px] rounded-bl-[12px] border border-[#d9d1c0]"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1a3530]/10 text-[#7a521a]">
          <SearchX className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        </div>
        <h3 className="font-['Poppins'] text-[28px] font-[700] text-[#1a3530] mobile:text-[22px]">
          Nothing matches “{query}”
        </h3>
        <p className="font-['Poppins'] text-[15px] text-[#3a4a45]">
          Try searching for latte, shai, mango, cake, vegan, or clear your
          filters to see all {totalItems} items.
        </p>
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={onResetFilters}
          className="rounded-full bg-[#1a3530] px-6 py-3 font-['Poppins'] text-[14px] font-[600] text-[#f3ede2]"
        >
          Clear filters
        </motion.button>
      </motion.div>
    );
  }

  return (
    <>
      <div className="flex w-full flex-col gap-10 mobile:gap-8">
        {sections.map((section, idx) => (
          <Reveal key={section.id} delayMs={idx * 45} className="w-full">
            <div className="flex w-full items-start gap-10 border-t-2 border-solid border-[#1a3530] pt-6 mobile:flex-col mobile:gap-4 mobile:border-t-0 mobile:pt-0">
              {/* Desktop Category Header */}
              <div className="group flex w-64 flex-none flex-col items-start gap-3 mobile:hidden">
                <div className="flex flex-col items-start gap-1">
                  <span className="font-['Poppins'] text-[11px] font-[700] leading-[16px] tracking-[0.25em] text-[#7a521a]">
                    {section.number} · {section.items.length} ITEMS · ETB
                  </span>
                  <h3 className="font-['Poppins'] text-[30px] font-[700] leading-[36px] tracking-[-0.02em] text-[#1a3530]">
                    {section.title}
                  </h3>
                </div>
                <div className="h-44 w-full flex-none overflow-hidden bg-[#d9d1c0] rounded-tl-[40px] rounded-br-[40px] rounded-tr-[12px] rounded-bl-[12px]">
                  <SmoothImage
                    alt={section.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    src={section.image}
                  />
                </div>
              </div>

              {/* Mobile Cinematic Category Banner */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="hidden mobile:flex relative h-32 w-full items-end overflow-hidden bg-[#1a3530] rounded-tl-[28px] rounded-br-[28px] rounded-tr-[10px] rounded-bl-[10px] p-4"
              >
                <SmoothImage
                  alt={section.title}
                  src={section.image}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,53,48,0.1)_0%,rgba(26,53,48,0.92)_100%)]" />
                <div className="relative flex w-full items-end justify-between">
                  <div className="flex flex-col">
                    <span className="font-['Poppins'] text-[10px] font-[700] tracking-[0.2em] text-[#e3c38e]">
                      {section.number} · {section.items.length} ITEMS
                    </span>
                    <h3 className="font-['Poppins'] text-[24px] font-[700] leading-[28px] text-[#f3ede2]">
                      {section.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#e3c38e] px-2.5 py-0.5 font-['Poppins'] text-[10px] font-[700] text-[#1a3530]">
                    ETB
                  </span>
                </div>
              </motion.div>

              {/* Menu Item Grid */}
              <div className="grow shrink-0 basis-0 items-stretch grid grid-cols-2 gap-x-8 gap-y-5 mobile:grid-cols-2 mobile:basis-auto mobile:gap-3 w-full">
                {section.items.map((item, itemIdx) => {
                  const pinned = isPinned(item.id);
                  const entry = getEntry(item.id);
                  const allergenCount = item.allergens?.length ?? 0;

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(itemIdx * 0.035, 0.21),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => setActiveItem(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveItem(item);
                        }
                      }}
                      className={`group relative flex flex-row items-start gap-3.5 self-stretch rounded-xl p-2.5 -m-2.5 cursor-pointer transition-all duration-200 mobile:m-0 mobile:flex-col mobile:items-stretch mobile:gap-2 mobile:p-2.5 mobile:rounded-2xl mobile:bg-[#f3ede2] mobile:border mobile:shadow-[0px_6px_18px_0px_rgba(26,53,48,0.07)] ${
                        pinned
                          ? "bg-[#f3ede2] ring-1 ring-[#1a3530] mobile:border-[#1a3530]"
                          : "hover:bg-[#f3ede2]/85 mobile:border-[#d9d1c0]/80"
                      }`}
                    >
                      {item.image && (
                        <div className="relative h-16 w-16 flex-none overflow-hidden rounded-xl bg-[#d9d1c0] mobile:h-28 mobile:w-full">
                          <SmoothImage
                            alt={item.name}
                            src={item.image}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
                          />
                          <span className="hidden mobile:inline-block tabular-nums absolute bottom-1.5 right-1.5 rounded-full bg-[#1a3530]/92 px-2 py-0.5 font-['Poppins'] text-[10.5px] font-[700] text-[#e3c38e] backdrop-blur-sm shadow-sm">
                            ETB {item.price}
                          </span>
                          {/* Mobile top-right quick pin */}
                          <button
                            type="button"
                            aria-label={
                              pinned
                                ? `Unpin ${item.name}`
                                : `Pin ${item.name} to show waiter`
                            }
                            aria-pressed={pinned}
                            onClick={(e) => {
                              e.stopPropagation();
                              togglePin(item);
                            }}
                            className={`hidden mobile:flex absolute top-1.5 right-1.5 h-8 w-8 items-center justify-center rounded-full backdrop-blur-sm transition-colors ${
                              pinned
                                ? "bg-[#1a3530] text-[#e3c38e]"
                                : "bg-[#f3ede2]/90 text-[#1a3530]"
                            }`}
                          >
                            {pinned ? (
                              <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                            ) : (
                              <Pin className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      )}

                      <div className="flex w-full flex-1 min-w-0 flex-col items-start gap-1.5 mobile:gap-1">
                        <div className="flex w-full items-end gap-2 mobile:items-start mobile:justify-between">
                          <span className="font-['Poppins'] text-[17px] font-[600] leading-[24px] text-[#1a3530] group-hover:text-[#7a521a] transition-colors mobile:text-[13.5px] mobile:leading-[18px] mobile:line-clamp-2">
                            {pinned && entry && entry.quantity > 1
                              ? `${entry.quantity}× ${item.name}`
                              : item.name}
                          </span>
                          <div className="flex items-start grow mb-1.5 border-b-2 border-dotted border-[#b9ae99] mobile:hidden" />
                          <span className="tabular-nums font-['Poppins'] text-[17px] font-[700] leading-[24px] text-[#1a3530] mobile:hidden">
                            {item.price}
                          </span>
                        </div>

                        <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#3a4a45] mobile:text-[11px] mobile:leading-[16px] mobile:line-clamp-2">
                          {item.description}
                        </span>

                        <div className="flex w-full flex-wrap items-center justify-between gap-1.5 pt-0.5 mobile:mt-auto mobile:pt-1">
                          <div className="flex flex-wrap items-center gap-1">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className={
                                  tag === "ICED"
                                    ? "font-['Poppins'] text-[10px] font-[700] leading-[14px] tracking-[0.08em] text-[#1a3530] rounded-full bg-[#e3c38e] px-2 py-0.5 mobile:text-[9px] mobile:px-1.5"
                                    : "font-['Poppins'] text-[10px] font-[700] leading-[14px] tracking-[0.08em] text-[#7a521a] rounded-full border border-solid border-[#7a521a] px-2 py-0.5 mobile:text-[9px] mobile:px-1.5"
                                }
                              >
                                {tag}
                              </span>
                            ))}
                            {allergenCount > 0 && (
                              <span
                                title={`Contains: ${item.allergens?.join(", ")}`}
                                className="inline-flex items-center gap-1 rounded-full bg-[#fef3c7] px-2 py-0.5 font-['Poppins'] text-[9.5px] font-[600] text-[#92400e] mobile:text-[9px] mobile:px-1.5"
                              >
                                <AlertTriangle
                                  className="h-2.5 w-2.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>
                                  {allergenCount === 1
                                    ? item.allergens?.[0].split(" ")[0]
                                    : `${allergenCount} allergens`}
                                </span>
                              </span>
                            )}
                          </div>

                          {/* Desktop quick pin button */}
                          <button
                            type="button"
                            aria-label={
                              pinned
                                ? `Unpin ${item.name}`
                                : `Pin ${item.name} to show waiter`
                            }
                            aria-pressed={pinned}
                            onClick={(e) => {
                              e.stopPropagation();
                              togglePin(item);
                            }}
                            className={`mobile:hidden inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-['Poppins'] text-[10.5px] font-[600] transition-colors ${
                              pinned
                                ? "bg-[#1a3530] text-[#e3c38e]"
                                : "border border-[#c9bfa9] bg-[#fcfaf5] text-[#1a3530] hover:border-[#1a3530]"
                            }`}
                          >
                            {pinned ? (
                              <>
                                <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                                <span>Pinned</span>
                              </>
                            ) : (
                              <>
                                <Pin className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                                <span>Pin</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <ItemDetailModal item={activeItem} onClose={() => setActiveItem(null)} />
    </>
  );
}
