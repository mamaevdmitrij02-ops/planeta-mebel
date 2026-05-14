import { AnimatePresence, motion } from "framer-motion";
import { Save, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Category, Product } from "../types";

type Props = {
  open: boolean;
  onClose: () => void;
  data: Category[];
  onSave: (next: Category[]) => void;
};

function cloneCatalog(c: Category[]): Category[] {
  return c.map((cat) => ({
    ...cat,
    items: cat.items.map((i) => ({ ...i })),
  }));
}

function patchProduct(
  catalog: Category[],
  itemId: number,
  patch: Partial<Pick<Product, "name" | "price" | "img">>,
): Category[] {
  return catalog.map((cat) => ({
    ...cat,
    items: cat.items.map((it) => (it.id === itemId ? { ...it, ...patch } : it)),
  }));
}

export function AdminModal({ open, onClose, data, onSave }: Props) {
  const [draft, setDraft] = useState<Category[]>(() => cloneCatalog(data));

  const wasOpen = useRef(false);

  useEffect(() => {
    if (open && !wasOpen.current) {
      setDraft(cloneCatalog(data));
    }
    wasOpen.current = open;
  }, [open, data]);

  const updateField = useCallback(
    (itemId: number, field: "name" | "price" | "img", raw: string) => {
      setDraft((prev) => {
        const patch =
          field === "price"
            ? {
                price: (() => {
                  const n = Number(raw);
                  return Number.isFinite(n) ? n : 0;
                })(),
              }
            : { [field]: raw };
        const next = patchProduct(prev, itemId, patch);
        onSave(next);
        return next;
      });
    },
    [onSave],
  );

  const handleSaveAndClose = useCallback(() => {
    onSave(draft);
    onClose();
  }, [draft, onSave, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            className="fixed inset-0 z-[80] bg-ink/45 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-label="Закрыть"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-title"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="fixed z-[90] flex w-[min(calc(100vw-1.25rem),440px)] flex-col overflow-hidden rounded-apple bg-white shadow-lift ring-1 ring-black/[0.08]
              max-h-[min(calc(100dvh-1.25rem),92vh)]
              max-sm:inset-x-3 max-sm:bottom-[max(0.75rem,env(safe-area-inset-bottom))] max-sm:top-[max(0.75rem,env(safe-area-inset-top))]
              sm:left-1/2 sm:top-1/2 sm:h-[min(88dvh,520px)] sm:max-h-[min(88dvh,520px)] sm:-translate-x-1/2 sm:-translate-y-1/2"
          >
            <header className="flex shrink-0 items-start justify-between gap-2 border-b border-black/[0.06] bg-gradient-to-b from-canvas/80 to-white px-4 py-3 sm:gap-3 sm:px-5 sm:py-4">
              <div className="min-w-0 pr-1">
                <h2 id="admin-title" className="text-[15px] font-bold tracking-tight text-ink sm:text-base">
                  Управление данными
                </h2>
                <p className="mt-0.5 text-[11px] leading-snug text-ink-muted sm:text-xs">
                  Изменения сразу · тройной тап по названию магазина
                </p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                whileHover={{ scale: 1.05 }}
                onClick={onClose}
                className="shrink-0 rounded-full p-2 text-ink-muted transition-colors hover:bg-canvas hover:text-ink"
                aria-label="Закрыть"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3 sm:px-5">
              {draft.map((cat) => (
                <div key={cat.id} className="mb-5 last:mb-0">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-brand">{cat.name}</p>
                  <div className="flex flex-col gap-2.5">
                    {cat.items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-apple-sm border border-black/[0.06] bg-canvas/50 p-3 shadow-sm sm:p-3.5"
                      >
                        <label className="mb-1 block text-[10px] font-medium uppercase tracking-wide text-ink-muted">
                          Название
                        </label>
                        <input
                          value={item.name}
                          onChange={(e) => updateField(item.id, "name", e.target.value)}
                          className="mb-2 w-full min-w-0 rounded-xl border border-black/10 bg-white px-3 py-2 text-[16px] outline-none ring-0 focus:border-brand/50 sm:text-sm"
                        />
                        <label className="mb-1 block text-[10px] font-medium uppercase tracking-wide text-ink-muted">
                          Цена
                        </label>
                        <input
                          type="number"
                          inputMode="numeric"
                          value={item.price}
                          onChange={(e) => updateField(item.id, "price", e.target.value)}
                          className="mb-2 w-full min-w-0 rounded-xl border border-black/10 bg-white px-3 py-2 text-[16px] outline-none focus:border-brand/50 sm:text-sm"
                        />
                        <label className="mb-1 block text-[10px] font-medium uppercase tracking-wide text-ink-muted">
                          URL картинки
                        </label>
                        <input
                          value={item.img}
                          onChange={(e) => updateField(item.id, "img", e.target.value)}
                          className="w-full min-w-0 rounded-xl border border-black/10 bg-white px-3 py-2 text-[15px] outline-none focus:border-brand/50 sm:text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <footer className="flex shrink-0 flex-col gap-2 border-t border-black/[0.06] bg-white/95 px-4 py-3 backdrop-blur-sm sm:flex-row sm:gap-3 sm:px-5 sm:py-4">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                whileHover={{ scale: 1.01 }}
                onClick={handleSaveAndClose}
                className="flex w-full items-center justify-center gap-2 rounded-apple-sm bg-brand py-3.5 text-sm font-bold text-white shadow-soft sm:flex-1"
              >
                <Save className="h-4 w-4 shrink-0" strokeWidth={2.25} />
                Сохранить
              </motion.button>
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-apple-sm border border-black/10 bg-white py-3.5 text-sm font-semibold text-ink-muted transition hover:bg-canvas sm:w-auto sm:px-6"
              >
                Закрыть
              </button>
            </footer>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
