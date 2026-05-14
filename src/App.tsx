import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useAnimationControls,
} from "framer-motion";
import { Armchair, LayoutGrid, MapPin, Search, ShoppingBag } from "lucide-react";
import { CategoryRail } from "./components/CategoryRail";
import { ProductCard } from "./components/ProductCard";
import { CartDrawer } from "./components/CartDrawer";
import { CheckoutSheet } from "./components/CheckoutSheet";
import { ContactsCard } from "./components/ContactsCard";
import { AdminModal } from "./components/AdminModal";
import { initialCatalog } from "./data/catalog";
import { usePersistedState } from "./hooks/usePersistedState";
import type { CartLine, Category, Product } from "./types";

const DB_KEY = "pm_db_v8";
const CART_KEY = "pm_cart_v5";

type Page = "catalog" | "contacts";

export default function App() {
  const [catalog, setCatalog] = usePersistedState<Category[]>(DB_KEY, initialCatalog);
  const [cart, setCart] = usePersistedState<CartLine[]>(CART_KEY, []);

  const [page, setPage] = useState<Page>("catalog");
  const [activeCategoryId, setActiveCategoryId] = useState(catalog[0]?.id ?? "cat1");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [userName, setUserName] = useState("");
  const [userPhone, setUserPhone] = useState("");

  const cartBtnRef = useRef<HTMLButtonElement>(null);
  const badgeControls = useAnimationControls();
  const titleTapRef = useRef({ count: 0, timer: 0 });

  const activeCategory = useMemo(
    () => catalog.find((c) => c.id === activeCategoryId) ?? catalog[0],
    [catalog, activeCategoryId],
  );

  useEffect(() => {
    if (catalog.length && !catalog.some((c) => c.id === activeCategoryId)) {
      setActiveCategoryId(catalog[0]!.id);
    }
  }, [catalog, activeCategoryId]);

  const filteredProducts = useMemo(() => {
    if (!activeCategory) return [];
    const q = search.trim().toLowerCase();
    if (!q) return activeCategory.items;
    return activeCategory.items.filter(
      (p) => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q),
    );
  }, [activeCategory, search]);

  const totalQty = useMemo(() => cart.reduce((s, l) => s + l.qty, 0), [cart]);
  const totalRub = useMemo(() => cart.reduce((s, l) => s + l.price * l.qty, 0), [cart]);

  const bumpBadge = useCallback(async () => {
    await badgeControls.start({
      scale: [1, 1.45, 1],
      transition: { duration: 0.38, ease: "easeOut" },
    });
  }, [badgeControls]);

  const flyToCart = useCallback(
    (fromRect: DOMRect | null) => {
      if (!fromRect || !cartBtnRef.current) {
        void bumpBadge();
        return;
      }
      const to = cartBtnRef.current.getBoundingClientRect();
      const el = document.createElement("div");
      el.className =
        "pointer-events-none fixed z-[120] flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white shadow-lift";
      el.style.left = `${fromRect.left + fromRect.width / 2}px`;
      el.style.top = `${fromRect.top + fromRect.height / 2}px`;
      el.style.transform = "translate(-50%, -50%) scale(1)";
      el.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/></svg>`;
      document.body.appendChild(el);
      const tx = to.left + to.width / 2;
      const ty = to.top + to.height / 2;
      const fx = fromRect.left + fromRect.width / 2;
      const fy = fromRect.top + fromRect.height / 2;
      el.animate(
        [
          { transform: "translate(-50%, -50%) scale(1)", left: `${fx}px`, top: `${fy}px`, opacity: 1 },
          { transform: "translate(-50%, -50%) scale(0.45)", left: `${tx}px`, top: `${ty}px`, opacity: 0.15 },
        ],
        { duration: 620, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      ).finished.finally(() => {
        el.remove();
        void bumpBadge();
      });
    },
    [bumpBadge],
  );

  const addToCart = useCallback(
    (product: Product, anchor: DOMRect | null) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.id === product.id);
        if (existing) {
          return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
        }
        return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }];
      });
      flyToCart(anchor);
    },
    [setCart, flyToCart],
  );

  const updateQty = useCallback(
    (id: number, delta: number) => {
      setCart((prev) => {
        const next = prev
          .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
          .filter((i) => i.qty > 0);
        return next;
      });
    },
    [setCart],
  );

  const onTitlePointerDown = useCallback(() => {
    const t = titleTapRef.current;
    t.count += 1;
    window.clearTimeout(t.timer);
    if (t.count >= 3) {
      t.count = 0;
      setAdminOpen(true);
      return;
    }
    t.timer = window.setTimeout(() => {
      t.count = 0;
    }, 650);
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(titleTapRef.current.timer);
  }, []);

  const finishWhatsApp = useCallback(() => {
    setCart([]);
    localStorage.removeItem(CART_KEY);
    setCheckoutOpen(false);
    setCartOpen(false);
    setUserName("");
    setUserPhone("");
    setPage("catalog");
  }, [setCart]);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="sticky top-0 z-30 border-b border-black/[0.04] bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-apple-sm bg-gradient-to-br from-brand to-emerald-600 shadow-soft">
              <Armchair className="h-6 w-6 text-white" strokeWidth={1.75} />
            </div>
            <div className="min-w-0">
              <button
                type="button"
                onPointerDown={onTitlePointerDown}
                className="truncate text-left text-lg font-bold tracking-tight text-ink transition hover:text-brand"
              >
                Планета Мебель
              </button>
              <p className="truncate text-xs font-medium text-ink-muted">ст. Ленинградская · премиум-каталог</p>
            </div>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            <HeaderTab active={page === "catalog"} onClick={() => setPage("catalog")} icon={<LayoutGrid className="h-4 w-4" />} label="Каталог" />
            <HeaderTab active={page === "contacts"} onClick={() => setPage("contacts")} icon={<MapPin className="h-4 w-4" />} label="Связь" />
          </nav>

          <motion.button
            ref={cartBtnRef}
            type="button"
            aria-label="Корзина"
            onClick={() => setCartOpen(true)}
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.03 }}
            className="relative flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-3 py-2 text-xs font-semibold text-white shadow-soft sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Корзина</span>
            {totalQty > 0 ? (
              <motion.span
                animate={badgeControls}
                className="absolute -right-1 -top-1 flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-red-500 px-1.5 text-[11px] font-bold text-white ring-2 ring-white"
              >
                {totalQty > 99 ? "99+" : totalQty}
              </motion.span>
            ) : null}
          </motion.button>
        </div>

        <div className="mx-auto max-w-7xl border-t border-black/[0.04] px-4 py-2.5 sm:px-6 sm:py-3 md:hidden">
          <div className="flex gap-2">
            <MobileNav active={page === "catalog"} onClick={() => setPage("catalog")} label="Каталог" />
            <MobileNav active={page === "contacts"} onClick={() => setPage("contacts")} label="Связь" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 sm:pb-24 sm:pt-8">
        {page === "contacts" ? (
          <ContactsCard />
        ) : (
          <>
            <motion.section
              layout
              className="mb-8 overflow-hidden rounded-apple bg-gradient-to-br from-brand to-emerald-600 p-5 text-white shadow-lift sm:p-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <h1 className="mb-2 text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">Мебель для вашего уюта</h1>
              <p className="max-w-2xl text-sm leading-relaxed text-white/90 sm:text-[15px]">
                Более 50 моделей в наличии и под заказ. Доставка по Ленинградскому району.
              </p>
            </motion.section>

            <div className="mb-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">Категории</p>
              <CategoryRail
                categories={catalog}
                activeId={activeCategory?.id ?? ""}
                onSelect={(id) => {
                  setActiveCategoryId(id);
                  setSearch("");
                }}
              />
            </div>

            <div className="relative mb-8">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted sm:left-4" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Поиск в текущей категории..."
                className="w-full rounded-apple border border-black/[0.06] bg-white py-3.5 pl-11 pr-3 text-[16px] shadow-card outline-none ring-0 transition focus:border-brand/40 focus:shadow-soft sm:py-4 sm:pl-12 sm:pr-4 sm:text-[15px]"
              />
            </div>

            <LayoutGroup id="product-grid">
              <motion.div layout className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout" initial={false}>
                  {filteredProducts.map((product, index) => (
                    <ProductCard
                      key={`${activeCategory?.id}-${product.id}`}
                      product={product}
                      index={index}
                      categoryId={activeCategory?.id ?? ""}
                      onAdd={addToCart}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            </LayoutGroup>
          </>
        )}
      </main>

      <footer className="mx-auto max-w-7xl px-4 py-8 text-center text-[11px] leading-relaxed text-ink-muted sm:px-6 sm:py-10">
        ИП Федулова Т.В. © 2026. Дипломная работа.
        <br />
        Разработчик: Мамаев Д.А.
      </footer>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        lines={cart}
        onDelta={updateQty}
        total={totalRub}
        onCheckout={() => {
          setCheckoutOpen(true);
        }}
      />

      <CheckoutSheet
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        lines={cart}
        total={totalRub}
        name={userName}
        phone={userPhone}
        onName={setUserName}
        onPhone={setUserPhone}
        onSubmit={finishWhatsApp}
      />

      <AdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        data={catalog}
        onSave={(next) => {
          setCatalog(next);
        }}
      />
    </div>
  );
}

function HeaderTab({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  label: string;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
        active ? "bg-brand-muted text-brand" : "text-ink-muted hover:bg-canvas hover:text-ink"
      }`}
    >
      {icon}
      {label}
    </motion.button>
  );
}

function MobileNav({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 rounded-apple-sm py-2.5 text-sm font-semibold ${
        active ? "bg-brand text-white shadow-soft" : "bg-white text-ink-muted ring-1 ring-black/[0.06]"
      }`}
    >
      {label}
    </button>
  );
}
