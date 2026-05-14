import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import type { CartLine } from "../types";

type Props = {
  open: boolean;
  onClose: () => void;
  lines: CartLine[];
  onDelta: (id: number, delta: number) => void;
  total: number;
  onCheckout: () => void;
};

export function CartDrawer({ open, onClose, lines, onDelta, total, onCheckout }: Props) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Закрыть корзину"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-ink/25 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
            className="fixed right-0 top-0 z-50 flex h-[100dvh] max-h-[100dvh] w-full min-w-0 max-w-md flex-col bg-white shadow-lift"
            style={{
              paddingTop: "env(safe-area-inset-top, 0px)",
              paddingBottom: "env(safe-area-inset-bottom, 0px)",
            }}
          >
            <header className="flex shrink-0 items-center justify-between gap-2 border-b border-black/[0.06] px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-apple-sm bg-brand-muted sm:h-11 sm:w-11">
                  <ShoppingBag className="h-5 w-5 text-brand" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-ink-muted sm:text-xs">Корзина</p>
                  <h2 className="truncate text-base font-bold text-ink sm:text-lg">Ваш заказ</h2>
                </div>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                whileHover={{ scale: 1.05, rotate: 90 }}
                onClick={onClose}
                className="shrink-0 rounded-full p-2 text-ink-muted transition-colors hover:bg-canvas hover:text-ink"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3 sm:px-6 sm:py-4">
              {lines.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center gap-3 py-16 text-center sm:py-20"
                >
                  <div className="rounded-apple bg-canvas p-6 shadow-inner">
                    <ShoppingBag className="h-10 w-10 text-ink-muted" strokeWidth={1.25} />
                  </div>
                  <p className="max-w-[16rem] text-sm font-medium text-ink-muted">
                    Пока пусто — выберите товары из каталога
                  </p>
                </motion.div>
              ) : (
                <ul className="flex flex-col gap-3">
                  <AnimatePresence initial={false}>
                    {lines.map((line) => (
                      <motion.li
                        key={line.id}
                        layout
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        className="flex flex-col gap-3 rounded-apple-sm bg-canvas/80 p-3 shadow-card ring-1 ring-black/[0.04] sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:p-4"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-[15px] font-semibold leading-snug text-ink sm:text-base">{line.name}</p>
                          <p className="mt-0.5 text-sm font-semibold text-brand">
                            {(line.price * line.qty).toLocaleString("ru-RU")} ₽
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center justify-end gap-2 self-end rounded-full bg-white px-1 py-1 shadow-sm ring-1 ring-black/[0.04] sm:self-auto">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.9 }}
                            aria-label="Меньше"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white sm:h-9 sm:w-9"
                            onClick={() => onDelta(line.id, -1)}
                          >
                            <Minus className="h-4 w-4" />
                          </motion.button>
                          <span className="min-w-[2ch] px-1 text-center text-sm font-bold tabular-nums">{line.qty}</span>
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.9 }}
                            aria-label="Больше"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white sm:h-9 sm:w-9"
                            onClick={() => onDelta(line.id, 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </motion.button>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            <footer className="shrink-0 border-t border-black/[0.06] bg-white/95 px-4 py-4 backdrop-blur-md sm:px-6 sm:py-5">
              <div className="mb-3 flex items-baseline justify-between gap-2 sm:mb-4">
                <span className="text-sm font-medium text-ink-muted">Итого</span>
                <span className="text-xl font-bold tabular-nums text-ink sm:text-2xl">
                  {total.toLocaleString("ru-RU")} ₽
                </span>
              </div>
              <motion.button
                type="button"
                disabled={lines.length === 0}
                whileHover={lines.length ? { scale: 1.01 } : undefined}
                whileTap={lines.length ? { scale: 0.98 } : undefined}
                onClick={onCheckout}
                className="w-full rounded-apple-sm bg-brand py-3.5 text-center text-sm font-bold uppercase tracking-wide text-white shadow-soft disabled:cursor-not-allowed disabled:opacity-40 sm:py-4"
              >
                Оформить заказ
              </motion.button>
            </footer>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
