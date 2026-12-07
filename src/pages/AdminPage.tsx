import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { GraceHeader } from "../components/GraceHeader";
import { useSiteData } from "../context/SiteDataContext";
import { MenuCategoryId, MenuItem, MenuTag } from "../data/menuData";

type AdminTab = "items" | "categories" | "info";
const ALL_TAGS: MenuTag[] = ["VEGAN", "VEG", "GF", "ICED"];
const DEMO_PASSCODE = "grace2026";
const AUTH_SESSION_KEY = "grace_cafe_admin_unlocked";

export function AdminPage() {
  const { data, updateInfo, updateSections, resetDefaults } = useSiteData();
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem(AUTH_SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [passInput, setPassInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<AdminTab>("items");
  const [selectedCat, setSelectedCat] = useState<MenuCategoryId>("lattes");
  const [savedNotice, setSavedNotice] = useState("");

  // Add new item form state
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newTags, setNewTags] = useState<MenuTag[]>(["VEG"]);

  // Editing existing item
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<MenuItem | null>(null);

  const flashNotice = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(""), 2500);
  };

  const currentSection = data.sections.find((s) => s.id === selectedCat);

  const handleAddItem = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPrice.trim()) return;
    const newItem: MenuItem = {
      id: `${selectedCat}-${Date.now()}`,
      name: newName.trim(),
      price: newPrice.trim(),
      description: newDesc.trim() || "Freshly prepared at Grace Cafe.",
      tags: newTags,
    };
    const next = data.sections.map((s) =>
      s.id === selectedCat ? { ...s, items: [...s.items, newItem] } : s
    );
    updateSections(next);
    setNewName("");
    setNewPrice("");
    setNewDesc("");
    setNewTags(["VEG"]);
    flashNotice(`Added "${newItem.name}"`);
  };

  const startEdit = (item: MenuItem) => {
    setEditingId(item.id);
    setEditDraft({ ...item, tags: [...item.tags] });
  };

  const saveEdit = () => {
    if (!editDraft || !editingId) return;
    const next = data.sections.map((s) =>
      s.id === selectedCat
        ? {
            ...s,
            items: s.items.map((it) => (it.id === editingId ? editDraft : it)),
          }
        : s
    );
    updateSections(next);
    setEditingId(null);
    setEditDraft(null);
    flashNotice(`Saved "${editDraft.name}"`);
  };

  const deleteItem = (id: string, name: string) => {
    const next = data.sections.map((s) =>
      s.id === selectedCat
        ? { ...s, items: s.items.filter((it) => it.id !== id) }
        : s
    );
    updateSections(next);
    flashNotice(`Removed "${name}"`);
  };

  const toggleTag = (
    tags: MenuTag[],
    tag: MenuTag,
    setter: (t: MenuTag[]) => void
  ) => {
    setter(tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag]);
  };

  const totalItems = data.sections.reduce((sum, s) => sum + s.items.length, 0);

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (passInput === DEMO_PASSCODE) {
      setUnlocked(true);
      setAuthError("");
      setPassInput("");
      try {
        sessionStorage.setItem(AUTH_SESSION_KEY, "1");
      } catch {
        // Ignore
      }
    } else {
      setAuthError("Incorrect password");
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    try {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // Ignore
    }
  };

  if (!unlocked) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center bg-[#e5dccb]">
        <section className="flex w-full flex-col items-center rounded-b-[40px] bg-[#1a3530]">
          <GraceHeader />
        </section>
        <main className="flex w-full max-w-[460px] flex-col items-center justify-center px-5 py-20 grow">
          <form
            onSubmit={handleUnlock}
            className="flex w-full flex-col gap-5 bg-[#f3ede2] p-8 rounded-tl-[32px] rounded-br-[48px] rounded-tr-[12px] rounded-bl-[12px] shadow-[0px_20px_40px_0px_#1a35301f]"
          >
            <div className="flex flex-col gap-1">
              <span className="font-['Poppins'] text-[11px] font-[700] tracking-[0.25em] text-[#7a521a]">
                OWNER ACCESS
              </span>
              <h1 className="font-['Poppins'] text-[28px] font-[700] text-[#1a3530]">
                Admin Login
              </h1>
              <p className="font-['Poppins'] text-[13px] text-[#3a4a45]">
                Enter the owner password to edit the menu and hours.
              </p>
            </div>
            <input
              type="password"
              required
              autoFocus
              value={passInput}
              onChange={(e) => setPassInput(e.target.value)}
              placeholder="Password"
              className="rounded-xl border border-[#b9ae99] bg-[#ffffff] px-4 py-3 font-['Poppins'] text-[15px] text-[#1a3530] outline-none focus:border-[#1a3530]"
            />
            {authError && (
              <span className="font-['Poppins'] text-[13px] font-[500] text-[#8a3324]">
                {authError}
              </span>
            )}
            <button
              type="submit"
              className="rounded-full bg-[#1a3530] py-3.5 font-['Poppins'] text-[14px] font-[600] text-[#f3ede2] hover:opacity-90 transition-opacity"
            >
              Unlock Admin
            </button>
          </form>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-[#e5dccb]">
      <section className="flex w-full flex-col items-center rounded-b-[40px] bg-[#1a3530] mobile:rounded-b-[24px]">
        <GraceHeader />
        <div className="flex w-full max-w-[1280px] flex-col items-start gap-6 px-10 pt-6 pb-10 mobile:px-5">
          <div className="flex w-full items-end justify-between gap-6 mobile:flex-col mobile:items-start">
            <div className="flex flex-col gap-1">
              <span className="font-['Poppins'] text-[12px] font-[700] tracking-[0.3em] text-[#e3c38e]">
                OWNER DASHBOARD · ADMIN
              </span>
              <h1 className="font-['Poppins'] text-[52px] font-[700] leading-[56px] text-[#f3ede2] mobile:text-[36px] mobile:leading-[40px]">
                Edit Grace Cafe
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {savedNotice && (
                <span className="rounded-full bg-[#7fd18b] px-4 py-2 font-['Poppins'] text-[13px] font-[600] text-[#1a3530]">
                  ✓ {savedNotice}
                </span>
              )}
              <Link
                to="/"
                className="rounded-full bg-[#e3c38e] px-5 py-2.5 font-['Poppins'] text-[13px] font-[600] text-[#1a3530] hover:opacity-90 transition-opacity"
              >
                View Live Site →
              </Link>
              <button
                type="button"
                onClick={() => {
                  resetDefaults();
                  flashNotice("Reset to defaults");
                }}
                className="rounded-full border border-solid border-[#f3ede2]/40 px-4 py-2.5 font-['Poppins'] text-[13px] font-[500] text-[#f3ede2] hover:border-[#e85c4a] hover:text-[#e85c4a] transition-colors"
              >
                Reset Defaults
              </button>
              <button
                type="button"
                onClick={handleLock}
                className="rounded-full border border-solid border-[#f3ede2]/40 px-4 py-2.5 font-['Poppins'] text-[13px] font-[500] text-[#f3ede2] hover:border-[#e3c38e] hover:text-[#e3c38e] transition-colors"
              >
                Lock
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-solid border-[#3b5c55] pt-5 w-full">
            <button
              type="button"
              onClick={() => setTab("items")}
              className={`rounded-full px-5 py-2 font-['Poppins'] text-[13px] transition-colors ${
                tab === "items"
                  ? "bg-[#e3c38e] font-[600] text-[#1a3530]"
                  : "border border-[#3b5c55] font-[500] text-[#f3ede2] hover:border-[#e3c38e]"
              }`}
            >
              Menu Items ({totalItems})
            </button>
            <button
              type="button"
              onClick={() => setTab("categories")}
              className={`rounded-full px-5 py-2 font-['Poppins'] text-[13px] transition-colors ${
                tab === "categories"
                  ? "bg-[#e3c38e] font-[600] text-[#1a3530]"
                  : "border border-[#3b5c55] font-[500] text-[#f3ede2] hover:border-[#e3c38e]"
              }`}
            >
              Categories ({data.sections.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("info")}
              className={`rounded-full px-5 py-2 font-['Poppins'] text-[13px] transition-colors ${
                tab === "info"
                  ? "bg-[#e3c38e] font-[600] text-[#1a3530]"
                  : "border border-[#3b5c55] font-[500] text-[#f3ede2] hover:border-[#e3c38e]"
              }`}
            >
              Cafe Info &amp; Hours
            </button>
          </div>
        </div>
      </section>

      <main className="flex w-full max-w-[1280px] flex-col gap-8 px-10 py-12 mobile:px-5 mobile:py-8 grow">
        {tab === "items" && (
          <>
            {/* Category Selector */}
            <div className="flex flex-wrap items-center gap-2">
              {data.sections.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSelectedCat(s.id);
                    setEditingId(null);
                  }}
                  className={`rounded-full px-4 py-2 font-['Poppins'] text-[13px] transition-colors ${
                    selectedCat === s.id
                      ? "bg-[#1a3530] font-[600] text-[#f3ede2]"
                      : "bg-[#f3ede2] border border-[#b9ae99] font-[500] text-[#1a3530] hover:border-[#1a3530]"
                  }`}
                >
                  {s.title} ({s.items.length})
                </button>
              ))}
            </div>

            <div className="grid grid-cols-[1fr_360px] gap-8 items-start mobile:grid-cols-1">
              {/* Items List */}
              <div className="flex flex-col gap-3 bg-[#f3ede2] p-6 rounded-tl-[24px] rounded-br-[36px] rounded-tr-[12px] rounded-bl-[12px]">
                <h2 className="font-['Poppins'] text-[22px] font-[700] text-[#1a3530] border-b border-[#d9d1c0] pb-3">
                  {currentSection?.title}
                </h2>
                {currentSection?.items.map((item) => {
                  const isEditing = editingId === item.id && editDraft;
                  if (isEditing && editDraft) {
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col gap-3 bg-[#ffffff] p-4 rounded-xl border border-[#1a3530]"
                      >
                        <div className="grid grid-cols-[1fr_110px] gap-3">
                          <input
                            value={editDraft.name}
                            onChange={(e) =>
                              setEditDraft({ ...editDraft, name: e.target.value })
                            }
                            placeholder="Item name"
                            className="rounded-lg border border-[#c9bfa9] px-3 py-2 font-['Poppins'] text-[14px] text-[#1a3530]"
                          />
                          <input
                            value={editDraft.price}
                            onChange={(e) =>
                              setEditDraft({
                                ...editDraft,
                                price: e.target.value,
                              })
                            }
                            placeholder="ETB"
                            className="rounded-lg border border-[#c9bfa9] px-3 py-2 font-['Poppins'] text-[14px] text-[#1a3530]"
                          />
                        </div>
                        <textarea
                          rows={2}
                          value={editDraft.description}
                          onChange={(e) =>
                            setEditDraft({
                              ...editDraft,
                              description: e.target.value,
                            })
                          }
                          className="rounded-lg border border-[#c9bfa9] px-3 py-2 font-['Poppins'] text-[13px] text-[#1a3530]"
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex gap-1.5">
                            {ALL_TAGS.map((tag) => (
                              <button
                                key={tag}
                                type="button"
                                onClick={() =>
                                  toggleTag(editDraft.tags, tag, (t) =>
                                    setEditDraft({ ...editDraft, tags: t })
                                  )
                                }
                                className={`rounded-full px-2.5 py-1 font-['Poppins'] text-[10px] font-[700] ${
                                  editDraft.tags.includes(tag)
                                    ? "bg-[#1a3530] text-[#f3ede2]"
                                    : "border border-[#b9ae99] text-[#7a521a]"
                                }`}
                              >
                                {tag}
                              </button>
                            ))}
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="rounded-full border border-[#b9ae99] px-4 py-1.5 font-['Poppins'] text-[12px] font-[500] text-[#3a4a45]"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={saveEdit}
                              className="rounded-full bg-[#1a3530] px-4 py-1.5 font-['Poppins'] text-[12px] font-[600] text-[#f3ede2]"
                            >
                              Save
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-4 border-b border-dotted border-[#c9bfa9] py-3 last:border-b-0"
                    >
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-['Poppins'] text-[16px] font-[600] text-[#1a3530]">
                            {item.name}
                          </span>
                          <span className="font-['Poppins'] text-[14px] font-[700] text-[#7a521a]">
                            ETB {item.price}
                          </span>
                        </div>
                        <span className="font-['Poppins'] text-[13px] text-[#3a4a45]">
                          {item.description}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEdit(item)}
                          className="rounded-full border border-[#1a3530] px-3 py-1 font-['Poppins'] text-[12px] font-[600] text-[#1a3530] hover:bg-[#1a3530] hover:text-[#f3ede2] transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteItem(item.id, item.name)}
                          className="rounded-full border border-[#c9bfa9] px-3 py-1 font-['Poppins'] text-[12px] font-[500] text-[#8a3324] hover:border-[#8a3324] transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Add New Item Form */}
              <form
                onSubmit={handleAddItem}
                className="flex flex-col gap-4 bg-[#1a3530] p-6 rounded-tl-[24px] rounded-br-[36px] rounded-tr-[12px] rounded-bl-[12px] text-[#f3ede2]"
              >
                <span className="font-['Poppins'] text-[11px] font-[700] tracking-[0.25em] text-[#e3c38e]">
                  ADD TO {currentSection?.title.toUpperCase()}
                </span>
                <input
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Item name (e.g. Honey Latte)"
                  className="rounded-lg bg-[#f3ede2] px-3.5 py-2.5 font-['Poppins'] text-[14px] text-[#1a3530] placeholder:text-[#5d6b66] outline-none"
                />
                <input
                  required
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder="Price in ETB (e.g. 240)"
                  className="rounded-lg bg-[#f3ede2] px-3.5 py-2.5 font-['Poppins'] text-[14px] text-[#1a3530] placeholder:text-[#5d6b66] outline-none"
                />
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Short description"
                  className="rounded-lg bg-[#f3ede2] px-3.5 py-2.5 font-['Poppins'] text-[13px] text-[#1a3530] placeholder:text-[#5d6b66] outline-none"
                />
                <div className="flex flex-wrap gap-1.5">
                  {ALL_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(newTags, tag, setNewTags)}
                      className={`rounded-full px-3 py-1 font-['Poppins'] text-[11px] font-[700] ${
                        newTags.includes(tag)
                          ? "bg-[#e3c38e] text-[#1a3530]"
                          : "border border-[#3b5c55] text-[#f3ede2]"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-[#e3c38e] py-3 font-['Poppins'] text-[14px] font-[600] text-[#1a3530] hover:opacity-90 transition-opacity"
                >
                  + Add Menu Item
                </button>
              </form>
            </div>
          </>
        )}

        {tab === "categories" && (
          <div className="grid grid-cols-2 gap-6 mobile:grid-cols-1">
            {data.sections.map((section) => (
              <div
                key={section.id}
                className="flex flex-col gap-4 bg-[#f3ede2] p-6 rounded-tl-[24px] rounded-br-[36px] rounded-tr-[12px] rounded-bl-[12px]"
              >
                <div className="flex items-center gap-4">
                  <img
                    alt={section.title}
                    src={section.image}
                    className="h-20 w-24 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="font-['Poppins'] text-[11px] font-[700] tracking-[0.2em] text-[#7a521a]">
                      SECTION {section.number}
                    </span>
                    <span className="font-['Poppins'] text-[20px] font-[700] text-[#1a3530]">
                      {section.title}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1 col-span-2">
                    <span className="font-['Poppins'] text-[11px] font-[600] text-[#3a4a45]">
                      Title
                    </span>
                    <input
                      value={section.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateSections(
                          data.sections.map((s) =>
                            s.id === section.id
                              ? { ...s, title: val, label: val }
                              : s
                          )
                        );
                      }}
                      className="rounded-lg border border-[#c9bfa9] bg-[#ffffff] px-3 py-2 font-['Poppins'] text-[14px] text-[#1a3530]"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-1">
                  <span className="font-['Poppins'] text-[11px] font-[600] text-[#3a4a45]">
                    Cover Image URL
                  </span>
                  <input
                    value={section.image}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateSections(
                        data.sections.map((s) =>
                          s.id === section.id ? { ...s, image: val } : s
                        )
                      );
                    }}
                    className="rounded-lg border border-[#c9bfa9] bg-[#ffffff] px-3 py-2 font-['Poppins'] text-[13px] text-[#1a3530]"
                  />
                </label>
              </div>
            ))}
          </div>
        )}

        {tab === "info" && (
          <div className="grid grid-cols-2 gap-6 bg-[#f3ede2] p-8 rounded-tl-[28px] rounded-br-[48px] rounded-tr-[12px] rounded-bl-[12px] mobile:grid-cols-1 mobile:p-5">
            <label className="flex flex-col gap-1.5 col-span-2 mobile:col-span-1">
              <span className="font-['Poppins'] text-[12px] font-[700] tracking-[0.15em] text-[#7a521a]">
                CAFE NAME
              </span>
              <input
                value={data.info.cafeName}
                onChange={(e) => updateInfo({ cafeName: e.target.value })}
                className="rounded-lg border border-[#c9bfa9] bg-[#ffffff] px-3.5 py-2.5 font-['Poppins'] text-[15px] text-[#1a3530]"
              />
            </label>
            <label className="flex flex-col gap-1.5 col-span-2 mobile:col-span-1">
              <span className="font-['Poppins'] text-[12px] font-[700] tracking-[0.15em] text-[#7a521a]">
                HERO SUBTITLE
              </span>
              <textarea
                rows={2}
                value={data.info.heroSubtitle}
                onChange={(e) => updateInfo({ heroSubtitle: e.target.value })}
                className="rounded-lg border border-[#c9bfa9] bg-[#ffffff] px-3.5 py-2.5 font-['Poppins'] text-[14px] text-[#1a3530]"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-['Poppins'] text-[12px] font-[700] tracking-[0.15em] text-[#7a521a]">
                PHONE NUMBER
              </span>
              <input
                value={data.info.phone}
                onChange={(e) => updateInfo({ phone: e.target.value })}
                className="rounded-lg border border-[#c9bfa9] bg-[#ffffff] px-3.5 py-2.5 font-['Poppins'] text-[15px] text-[#1a3530]"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-['Poppins'] text-[12px] font-[700] tracking-[0.15em] text-[#7a521a]">
                CITY / LOCATION
              </span>
              <input
                value={data.info.city}
                onChange={(e) => updateInfo({ city: e.target.value })}
                className="rounded-lg border border-[#c9bfa9] bg-[#ffffff] px-3.5 py-2.5 font-['Poppins'] text-[15px] text-[#1a3530]"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-['Poppins'] text-[12px] font-[700] tracking-[0.15em] text-[#7a521a]">
                WEEKDAY HOURS (LT)
              </span>
              <input
                value={data.info.weekdayHours}
                onChange={(e) => updateInfo({ weekdayHours: e.target.value })}
                className="rounded-lg border border-[#c9bfa9] bg-[#ffffff] px-3.5 py-2.5 font-['Poppins'] text-[15px] text-[#1a3530]"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-['Poppins'] text-[12px] font-[700] tracking-[0.15em] text-[#7a521a]">
                WEEKEND HOURS (LT)
              </span>
              <input
                value={data.info.weekendHours}
                onChange={(e) => updateInfo({ weekendHours: e.target.value })}
                className="rounded-lg border border-[#c9bfa9] bg-[#ffffff] px-3.5 py-2.5 font-['Poppins'] text-[15px] text-[#1a3530]"
              />
            </label>
          </div>
        )}
      </main>
    </div>
  );
}
