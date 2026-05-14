import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { PHONE_DISPLAY, WHATSAPP_NUMBER } from "../data/catalog";

export function ContactsCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className="rounded-apple bg-white p-5 shadow-soft ring-1 ring-black/[0.04] sm:p-8"
    >
      <h2 className="mb-4 text-xl font-bold tracking-tight text-ink sm:mb-6 sm:text-2xl">Контакты</h2>
      <div className="space-y-4 text-[15px] leading-relaxed text-ink">
        <p>
          <strong>ИП «Планета Мебель»</strong>
        </p>
        <p className="flex gap-2">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
          <span>ст. Ленинградская, ул. Кооперации</span>
        </p>
        <p className="flex gap-2">
          <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
          <a href="tel:89181234567" className="font-semibold text-brand hover:underline">
            {PHONE_DISPLAY}
          </a>
        </p>
        <p className="text-ink-muted">Пн–Сб 9:00–18:00, Вс 10:00–16:00</p>
        <hr className="border-0 border-t border-black/[0.06]" />
        <p className="text-sm text-ink-muted">
          Директор: Федулова Т.В.
          <br />
          Разработчик: Мамаев Д.А.
        </p>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <motion.a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-apple-sm bg-sky-50 py-3.5 text-sm font-semibold text-sky-700 ring-1 ring-sky-200/80"
        >
          <Mail className="h-4 w-4" />
          Написать нам
        </motion.a>
        <motion.a
          href="tel:89181234567"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-apple-sm bg-brand py-3.5 text-sm font-semibold text-white shadow-soft"
        >
          <Phone className="h-4 w-4" />
          Позвонить
        </motion.a>
      </div>
    </motion.section>
  );
}
