import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Check,
  Minus,
  Pin,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { usePinnedItems } from "../context/PinnedItemsContext";
import { MenuItem } from "../data/menuData";
import { SmoothImage } from "./SmoothImage";

const QUICK_NOTES = ["No sugar", "Less ice", "Extra hot", "Oat milk"];

interface ItemDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function ItemDetailModal({ item, onClose }: ItemDetailModalProps) {
  const { getEntry, upsertEntry, removeItem } = usePinnedItems();
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!item) return;
    const existing = getEntry(item.id);
    setQty(existing?.quantity ?? 1);
    setNote(existing?.note ?? "");
  }, [item, getEntry]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  const existing = item ? getEntry(item.id) : undefined;
  const ingredients = item?.ingredients ?? [];
  const allergens = item?.allergens ?? [];

  const handleSave = () => {
    if (!item) return;
    upsertEntry(item, qty, note);
    onClose();
  };

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 mobile:items-end mobile:p-0"
          role="dialog"
          aria-modal="true"
          aria-labelledby="item-detail-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#152c28]/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="relative z-10 flex w-full max-w-[460px] max-h-[90dvh] flex-col overflow-hidden rounded-[28px] bg-[#f3ede2] text-[#1a3530] shadow-[0_24px_60px_rgba(0,0,0,0.4)] mobile:rounded-b-none mobile:rounded-t-[28px]"
          >
            {item.image && (
              <div className="relative h-52 w-full flex-none bg-[#d9d1c0] mobile:h-44">
                <SmoothImage
                  alt={item.name}
                  src={item.image}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,53,48,0.28)_0%,rgba(26,53,48,0)_45%,rgba(26,53,48,0.35)_100%)]" />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close item details"
                  className="absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#1a3530]/85 text-[#f3ede2] backdrop-blur-sm hover:bg-[#1a3530] transition-colors"
                >
                  <X className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                </button>
                <span className="tabular-nums absolute bottom-3 left-4 rounded-full bg-[#1a3530]/92 px-3 py-1 font-['Poppins'] text-[13px] font-[700] text-[#e3c38e] backdrop-blur-sm">
                  ETB {item.price}
                </span>
              </div>
            )}

            <div className="flex flex-col gap-4 overflow-y-auto overscroll-contain p-5">
              <div className="flex flex-col gap-1">
                <div className="flex items-start justify-between gap-3">
                  <h2
                    id="item-detail-title"
                    className="font-['Poppins'] text-[22px] font-[700] leading-[28px] text-[#1a3530]"
                  >
                    {item.name}
                  </h2>
                  {!item.image && (
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close item details"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1a3530]/10 text-[#1a3530]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <p className="font-['Poppins'] text-[13.5px] leading-[21px] text-[#3a4a45]">
                  {item.description}
                </p>
              </div>

              {/* Ingredients */}
              <div className="flex flex-col gap-2">
                <span className="font-['Poppins'] text-[10.5px] font-[700] tracking-[0.2em] text-[#7a521a]">
                  INGREDIENTS
                </span>
                {ingredients.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="rounded-full border border-[#d9d1c0] bg-[#fcfaf5] px-3 py-1 font-['Poppins'] text-[12px] font-[500] text-[#1a3530]"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="font-['Poppins'] text-[12px] text-[#5d6b66]">
                    Ask our barista for full ingredient details.
                  </span>
                )}
              </div>

              {/* Allergens */}
              {allergens.length > 0 ? (
                <div className="flex items-start gap-2.5 rounded-2xl border border-[#b45309]/35 bg-[#fef3c7] px-3.5 py-3 text-[#78350f]">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-['Poppins'] text-[11px] font-[700] tracking-[0.14em] uppercase">
                      Allergen Notice
                    </span>
                    <span className="font-['Poppins'] text-[12.5px] font-[500]">
                      Contains: {allergens.join(", ")}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 rounded-2xl border border-[#1a3530]/15 bg-[#e5dccb]/60 px-3.5 py-2.5 text-[#1a3530]">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-[#1a3530]"
                    aria-hidden="true"
                  />
                  <span className="font-['Poppins'] text-[12.5px] font-[500]">
                    No common listed allergens
                  </span>
                </div>
              )}

              {/* Note for Waiter */}
              <div className="flex flex-col gap-2">
                <span className="font-['Poppins'] text-[10.5px] font-[700] tracking-[0.2em] text-[#7a521a]">
                  NOTE FOR WAITER (OPTIONAL)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_NOTES.map((preset) => {
                    const active = note === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setNote(active ? "" : preset)}
                        className={`rounded-full px-3 py-1 font-['Poppins'] text-[11.5px] font-[500] transition-colors ${
                          active
                            ? "bg-[#1a3530] text-[#f3ede2]"
                            : "bg-[#e5dccb] text-[#1a3530] hover:bg-[#d9d1c0]"
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. No cinnamon, allergy alert..."
                  className="w-full rounded-xl border border-[#c9bfa9] bg-[#fcfaf5] px-3.5 py-2.5 font-['Poppins'] text-[13px] text-[#1a3530] placeholder:text-[#5d6b66] outline-none focus:border-[#1a3530]"
                />
              </div>

              {/* Quantity & Pin Actions */}
              <div className="flex items-center gap-3 pt-1">
                <div className="flex items-center gap-1 rounded-full border border-[#c9bfa9] bg-[#fcfaf5] p-1">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-[#1a3530] hover:bg-[#e5dccb] transition-colors"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="tabular-nums min-w-[24px] text-center font-['Poppins'] text-[15px] font-[700] text-[#1a3530]">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => q + 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-[#1a3530] hover:bg-[#e5dccb] transition-colors"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleSave}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1a3530] px-5 py-3 font-['Poppins'] text-[13.5px] font-[600] text-[#f3ede2] hover:bg-[#24453f] transition-colors"
                >
                  {existing ? (
                    <>
                      <Check className="h-4 w-4 text-[#e3c38e]" aria-hidden="true" />
                      <span>Update pin</span>
                    </>
                  ) : (
                    <>
                      <Pin className="h-4 w-4 text-[#e3c38e]" aria-hidden="true" />
                      <span>Pin for waiter</span>
                    </>
                  )}
                </button>
              </div>

              {existing && (
                <button
                  type="button"
                  onClick={() => {
                    removeItem(item.id);
                    onClose();
                  }}
                  className="text-center font-['Poppins'] text-[12px] font-[500] text-[#7a521a] hover:underline"
                >
                  Unpin this item
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
