import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { Product } from "../types";
import { ProductImage } from "./ProductImage";

type Props = {
  product: Product;
  index: number;
  categoryId: string;
  onAdd: (product: Product, anchor: DOMRect | null) => void;
};

export function ProductCard({ product, index, categoryId, onAdd }: Props) {
  return (
    <motion.article
      layout
      layoutId={`${categoryId}-${product.id}`}
      initial={{ opacity: 0, y: 56 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -28, scale: 0.96 }}
      transition={{
        layout: { type: "spring", stiffness: 380, damping: 34 },
        opacity: { duration: 0.35 },
        y: { type: "spring", stiffness: 320, damping: 28, delay: index * 0.04 },
      }}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 400, damping: 25 } }}
      className="group flex flex-col overflow-hidden rounded-apple bg-white shadow-card ring-1 ring-black/[0.03]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-canvas">
        <motion.div
          className="h-full w-full"
          whileHover={{ scale: 1.04 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        >
          <ProductImage
            src={product.img}
            alt={product.name}
            className="h-full w-full"
            relaySeed={product.id}
          />
        </motion.div>
      </div>
      <div className="flex flex-col gap-3 p-4 sm:gap-3 sm:p-5">
        <h3 className="text-[16px] font-bold leading-snug tracking-tight text-ink sm:text-[17px]">{product.name}</h3>
        <p className="text-sm leading-relaxed text-ink-muted">{product.desc}</p>
        <div className="mt-auto flex flex-col gap-3">
          <div className="inline-flex w-fit items-center rounded-apple-sm border-2 border-brand/25 bg-brand-muted/40 px-4 py-2 shadow-sm">
            <span className="text-lg font-bold tabular-nums text-brand">
              {product.price.toLocaleString("ru-RU")} ₽
            </span>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.01 }}
            onClick={(e) => {
              const rect = (e.currentTarget as HTMLButtonElement).getBoundingClientRect();
              onAdd(product, rect);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-apple-sm bg-brand py-3 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-brand-dark sm:py-3.5"
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            В корзину
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
