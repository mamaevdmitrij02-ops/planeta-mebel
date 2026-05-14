import { motion } from "framer-motion";

type Cat = { id: string; name: string; icon: string };

type Props = {
  categories: Cat[];
  activeId: string;
  onSelect: (id: string) => void;
};

export function CategoryRail({ categories, activeId, onSelect }: Props) {
  return (
    <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 pt-0.5">
      {categories.map((c) => {
        const active = c.id === activeId;
        return (
          <motion.button
            key={c.id}
            type="button"
            layout
            onClick={() => onSelect(c.id)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className={`relative flex shrink-0 items-center gap-1.5 overflow-hidden rounded-full px-3 py-2 text-xs font-semibold transition-colors sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm ${
              active
                ? "text-white shadow-lift"
                : "bg-white/90 text-ink shadow-card ring-1 ring-black/[0.04] hover:bg-white"
            }`}
          >
            {active ? (
              <motion.span
                layoutId="category-highlight"
                className="pointer-events-none absolute inset-0 rounded-full bg-brand"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                aria-hidden
              />
            ) : null}
            <span className="relative z-10 flex items-center gap-2">
              <span className="text-base leading-none drop-shadow-sm sm:text-lg" aria-hidden>
                {c.icon}
              </span>
              <span className="whitespace-nowrap">{c.name}</span>
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
