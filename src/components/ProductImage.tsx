import { useCallback, useEffect, useMemo, useState } from "react";
import { Armchair } from "lucide-react";
import { motion } from "framer-motion";

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** Если задан — вторая попытка загрузки идёт на picsum с этим seed (надёжнее случайного URL). */
  relaySeed?: number;
};

function hashToRelaySeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % 900 + 1;
}

function relayFromUnsplash(src: string, relaySeed?: number): string {
  const seed = relaySeed ?? hashToRelaySeed(src || "pm");
  return `https://picsum.photos/seed/planeta-${seed}/800/533`;
}

function isLocalProductImage(src: string) {
  const s = src.trim();
  return s.startsWith("/products/") || s.startsWith("./products/");
}

type Phase = "primary" | "relay" | "placeholder";

export function ProductImage({ src, alt, className = "", relaySeed }: Props) {
  const [phase, setPhase] = useState<Phase>(() => (src?.trim() ? "primary" : "placeholder"));

  const relayUrl = useMemo(() => relayFromUnsplash(src, relaySeed), [src, relaySeed]);

  useEffect(() => {
    setPhase(src?.trim() ? "primary" : "placeholder");
  }, [src, relaySeed]);

  const onError = useCallback(() => {
    setPhase((p) => {
      if (p === "primary") return isLocalProductImage(src) ? "placeholder" : "relay";
      return "placeholder";
    });
  }, [src]);

  if (phase === "placeholder") {
    return (
      <div
        className={`flex h-full min-h-full w-full items-center justify-center bg-gradient-to-br from-brand/25 via-emerald-100 to-brand-muted ${className}`}
        role="img"
        aria-label={alt}
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="rounded-apple-sm bg-white/60 p-6 shadow-soft backdrop-blur-sm"
        >
          <Armchair className="h-16 w-16 text-brand" strokeWidth={1.25} aria-hidden />
        </motion.div>
      </div>
    );
  }

  const effectiveSrc = phase === "primary" ? src.trim() : relayUrl;

  return (
    <img
      key={`${phase}-${effectiveSrc.slice(0, 120)}`}
      src={effectiveSrc}
      alt={alt}
      onError={onError}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
