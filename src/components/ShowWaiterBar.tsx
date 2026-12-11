import { useEffect, useState } from "react";
import { AlertTriangle, Minus, Pin, Plus, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { usePinnedItems } from "../context/PinnedItemsContext";

export function ShowWaiterBar() {
  const { entries, totalCount, totalPrice, setQuantity, removeItem, clearAll } =
    usePinnedItems();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const combinedAllergens = Array.from(
    new Set(entries.flatMap((e) => e.item.allergens ?? []))
  );

  return (
    <>
      <AnimatePresence>
        {totalCount > 0 && !open && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.92 }}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-5 left-5 z-40 flex items-center gap-2.5 rounded-full bg-[#1a3530] px-5 py-3 text-[#f3ede2] shadow-[0_14px_34px_rgba(26,53,48,0.42)] border border-[#e3c38e]/45"
          >
            <Pin className="h-4 w-4 text-[#e3c38e]" aria-hidden="true" />
            <span className="font-['Poppins'] text-[13px] font-[600]">
              Show Waiter
            </span>
            <span className="tabular-nums rounded-full bg-[#e3c38e] px-2 py-0.5 font-['Poppins'] text-[11px] font-[700] text-[#1a3530]">
              {totalCount}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 mobile:items-end mobile:p-0"
            role="dialog"
            aria-modal="true"
            aria-labelledby="waiter-card-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-[#152c28]/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="relative z-10 flex w-full max-w-[480px] max-h-[90dvh] flex-col overflow-hidden rounded-[28px] bg-[#f3ede2] text-[#1a3530] shadow-[0_24px_60px_rgba(0,0,0,0.45)] mobile:rounded-b-none mobile:rounded-t-[28px]"
            >
              {/* Header */}
              <div className="flex items-center justify-between bg-[#1a3530] px-5 py-4 text-[#f3ede2]">
                <div className="flex flex-col">
                  <span className="font-['Poppins'] text-[10px] font-[700] tracking-[0.22em] text-[#e3c38e]">
                    GRACE CAFE · TABLE ORDER
                  </span>
                  <h2
                    id="waiter-card-title"
                    className="font-['Poppins'] text-[22px] font-[700] leading-[28px]"
                  >
                    Show this to your waiter
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close waiter card"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e3c38e]/40 text-[#f3ede2] hover:bg-[#e3c38e]/15 transition-colors"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-4 overflow-y-auto overscroll-contain p-5">
                {combinedAllergens.length > 0 && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-[#b45309]/35 bg-[#fef3c7] px-3.5 py-3 text-[#78350f]">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col">
                      <span className="font-['Poppins'] text-[11px] font-[700] tracking-[0.14em] uppercase">
                        Allergens in selection
                      </span>
                      <span className="font-['Poppins'] text-[12.5px] font-[500]">
                        {combinedAllergens.join(", ")}
                      </span>
                    </div>
                  </div>
                )}

                {entries.length === 0 ? (
                  <p className="py-6 text-center font-['Poppins'] text-[14px] text-[#5d6b66]">
                    No items pinned yet.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2.5">
                    {entries.map((entry) => (
                      <div
                        key={entry.item.id}
                        className="flex items-start justify-between gap-3 rounded-2xl border border-[#d9d1c0] bg-[#fcfaf5] p-3.5"
                      >
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                          <div className="flex items-baseline gap-2">
                            <span className="tabular-nums rounded-full bg-[#1a3530] px-2 py-0.5 font-['Poppins'] text-[12px] font-[700] text-[#e3c38e]">
                              {entry.quantity}×
                            </span>
                            <span className="font-['Poppins'] text-[17px] font-[700] leading-[22px] text-[#1a3530]">
                              {entry.item.name}
                            </span>
                          </div>
                          {entry.note && (
                            <span className="font-['Poppins'] text-[12.5px] font-[600] text-[#7a521a]">
                              Note: {entry.note}
                            </span>
                          )}
                          {entry.item.allergens &&
                            entry.item.allergens.length > 0 && (
                              <span className="font-['Poppins'] text-[11.5px] text-[#b45309]">
                                Contains: {entry.item.allergens.join(", ")}
                              </span>
                            )}
                          <span className="tabular-nums font-['Poppins'] text-[12.5px] font-[600] text-[#3a4a45]">
                            ETB{" "}
                            {(
                              (parseFloat(entry.item.price) || 0) *
                              entry.quantity
                            ).toLocaleString()}
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            aria-label={`Decrease ${entry.item.name}`}
                            onClick={() =>
                              setQuantity(entry.item.id, entry.quantity - 1)
                            }
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c9bfa9] text-[#1a3530] hover:bg-[#e5dccb]"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Increase ${entry.item.name}`}
                            onClick={() =>
                              setQuantity(entry.item.id, entry.quantity + 1)
                            }
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c9bfa9] text-[#1a3530] hover:bg-[#e5dccb]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${entry.item.name}`}
                            onClick={() => removeItem(entry.item.id)}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[#7a521a] hover:bg-[#e5dccb]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-[#d9d1c0] bg-[#fcfaf5] px-5 py-4">
                <div className="flex flex-col">
                  <span className="font-['Poppins'] text-[10px] font-[700] tracking-[0.18em] text-[#7a521a]">
                    ESTIMATED TOTAL
                  </span>
                  <span className="tabular-nums font-['Poppins'] text-[22px] font-[700] text-[#1a3530]">
                    ETB {totalPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {entries.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        clearAll();
                        setOpen(false);
                      }}
                      className="rounded-full border border-[#c9bfa9] px-4 py-2.5 font-['Poppins'] text-[12.5px] font-[600] text-[#3a4a45] hover:bg-[#e5dccb] transition-colors"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-full bg-[#1a3530] px-5 py-2.5 font-['Poppins'] text-[13px] font-[600] text-[#f3ede2]"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
