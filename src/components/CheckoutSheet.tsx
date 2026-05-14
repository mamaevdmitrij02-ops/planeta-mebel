import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import type { CartLine } from "../types";
import { WHATSAPP_NUMBER } from "../data/catalog";

type Props = {
  open: boolean;
  onClose: () => void;
  lines: CartLine[];
  total: number;
  name: string;
  phone: string;
  onName: (v: string) => void;
  onPhone: (v: string) => void;
  onSubmit: () => void;
};

export function CheckoutSheet({
  open,
  onClose,
  lines,
  total,
  name,
  phone,
  onName,
  onPhone,
  onSubmit,
}: Props) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Закрыть"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/30 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed z-[70] flex max-h-[min(calc(100dvh-1.25rem),92vh)] w-[min(calc(100vw-1.25rem),440px)] flex-col overflow-hidden rounded-apple bg-white shadow-lift ring-1 ring-black/[0.05]
              max-sm:inset-x-3 max-sm:bottom-[max(0.75rem,env(safe-area-inset-bottom))] max-sm:top-[max(0.75rem,env(safe-area-inset-top))]
              sm:left-1/2 sm:top-1/2 sm:max-h-[min(90dvh,560px)] sm:-translate-x-1/2 sm:-translate-y-1/2"
          >
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-4 pt-5 sm:px-8 sm:pb-5 sm:pt-8">
              <h3 className="mb-4 text-lg font-bold text-ink sm:mb-6 sm:text-xl">Ваши данные</h3>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-muted">
                Имя
              </label>
              <input
                value={name}
                onChange={(e) => onName(e.target.value)}
                placeholder="Как вас зовут?"
                autoComplete="name"
                className="mb-3 w-full rounded-apple-sm border border-black/10 bg-canvas/50 px-4 py-3 text-[16px] outline-none ring-0 transition focus:border-brand focus:bg-white sm:mb-4 sm:py-3.5 sm:text-[15px]"
              />
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-muted">
                Телефон
              </label>
              <input
                value={phone}
                onChange={(e) => onPhone(e.target.value)}
                placeholder="Ваш номер телефона"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                className="mb-5 w-full rounded-apple-sm border border-black/10 bg-canvas/50 px-4 py-3 text-[16px] outline-none transition focus:border-brand focus:bg-white sm:mb-8 sm:py-3.5 sm:text-[15px]"
              />

              <motion.a
                href={buildWhatsAppLink(name, phone, lines, total)}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => {
                  if (!name.trim() || !phone.trim()) {
                    e.preventDefault();
                    window.alert("Пожалуйста, заполните имя и телефон");
                    return;
                  }
                  onSubmit();
                }}
                className="relative flex w-full min-h-[3.25rem] items-center justify-center gap-2 overflow-hidden rounded-apple bg-wa px-3 py-4 text-center text-sm font-bold leading-tight text-white shadow-lift sm:gap-3 sm:py-5 sm:text-base"
                animate={{
                  scale: [1, 1.02, 1],
                  boxShadow: [
                    "0 12px 40px rgba(37,211,102,0.35)",
                    "0 16px 48px rgba(37,211,102,0.5)",
                    "0 12px 40px rgba(37,211,102,0.35)",
                  ],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-40" />
                <MessageCircle className="relative h-5 w-5 shrink-0 sm:h-6 sm:w-6" strokeWidth={2} />
                <span className="relative max-w-[14rem] sm:max-w-none">Оформить через WhatsApp</span>
              </motion.a>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}

function buildWhatsAppLink(name: string, phone: string, lines: CartLine[], total: number) {
  let message = `*Новый заказ*\n👤 Имя: ${name}\n📞 Тел: ${phone}\n\n*Товары:*\n`;
  lines.forEach((item, idx) => {
    message += `${idx + 1}. ${item.name} — ${item.qty} шт. (${item.price * item.qty} руб)\n`;
  });
  message += `\n*Итого: ${total} руб.*`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
