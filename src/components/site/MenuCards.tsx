import { useState } from "react";
import { Plus, Pizza } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import type { MenuItem, SizePrice } from "@/data/menu";
import { useCart } from "@/hooks/useCart";

const cardMotion = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

function firstAvailable(sizes: SizePrice[]) {
  return sizes.find((s) => s.price !== null) ?? sizes[0];
}

export function PizzaFlavourCard({ item }: { item: MenuItem }) {
  const { add } = useCart();
  const sizes = item.sizes ?? [];
  const [selected, setSelected] = useState<SizePrice>(() => firstAvailable(sizes));

  return (
    <motion.article
      {...cardMotion}
      whileHover={{ y: -4, scale: 1.015 }}
      className="rounded-2xl bg-card border border-border overflow-hidden shadow-card hover:border-primary/60 hover:shadow-glow transition-colors duration-300"
    >
      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center h-9 w-9 rounded-lg bg-gradient-flame shrink-0">
              <Pizza className="h-4 w-4 text-primary-foreground" />
            </span>
            <h3 className="font-display text-lg tracking-wide leading-tight">{item.name}</h3>
          </div>
          <span className="font-display text-lg text-primary whitespace-nowrap">
            {selected.price !== null ? `Rs ${selected.price}` : "—"}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {sizes.map((s) => (
            <button
              key={s.label}
              disabled={s.price === null}
              onClick={() => setSelected(s)}
              className={`h-8 px-3 rounded-full text-xs font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
                selected.label === s.label
                  ? "bg-gradient-flame text-primary-foreground shadow-glow"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <button
          disabled={selected.price === null}
          onClick={() => {
            add({ id: `${item.id}-${selected.label}`, name: `${item.name} (${selected.label})`, price: selected.price! });
            toast.success(`${item.name} (${selected.label}) added to cart`);
          }}
          className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-xl bg-secondary hover:bg-gradient-flame hover:text-primary-foreground border border-border hover:border-transparent transition-all font-semibold text-sm disabled:opacity-40 disabled:pointer-events-none"
        >
          <Plus className="h-4 w-4" /> Add to Cart
        </button>
      </div>
    </motion.article>
  );
}

export function SignaturePizzaCard({ item }: { item: MenuItem }) {
  const { add } = useCart();
  const sizes = item.sizes ?? [];
  const [selected, setSelected] = useState<SizePrice>(() => firstAvailable(sizes));

  return (
    <motion.article
      {...cardMotion}
      whileHover={{ y: -4, scale: 1.015 }}
      className="rounded-2xl bg-card border border-border overflow-hidden shadow-card hover:border-primary/60 hover:shadow-glow transition-colors duration-300"
    >
      <div className="p-5 space-y-4">
        <h3 className="font-display text-xl tracking-wide">{item.name}</h3>

        <div className="grid grid-cols-4 gap-1.5 text-center">
          {sizes.map((s) => (
            <button
              key={s.label}
              disabled={s.price === null}
              onClick={() => setSelected(s)}
              className={`rounded-lg py-2 transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
                selected.label === s.label && s.price !== null
                  ? "bg-gradient-flame text-primary-foreground shadow-glow"
                  : "bg-secondary hover:bg-secondary/70"
              }`}
            >
              <p className="text-[10px] uppercase tracking-wider opacity-80">{s.label.slice(0, 2)}</p>
              <p className="text-sm font-bold">{s.price !== null ? s.price : "—"}</p>
            </button>
          ))}
        </div>

        <button
          disabled={selected.price === null}
          onClick={() => {
            add({ id: `${item.id}-${selected.label}`, name: `${item.name} (${selected.label})`, price: selected.price! });
            toast.success(`${item.name} (${selected.label}) added to cart`);
          }}
          className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-xl bg-secondary hover:bg-gradient-flame hover:text-primary-foreground border border-border hover:border-transparent transition-all font-semibold text-sm disabled:opacity-40 disabled:pointer-events-none"
        >
          <Plus className="h-4 w-4" /> Add {selected.label} — Rs {selected.price ?? "—"}
        </button>
      </div>
    </motion.article>
  );
}

export function SimpleItemCard({ item }: { item: MenuItem }) {
  const { add } = useCart();
  return (
    <motion.article
      {...cardMotion}
      whileHover={{ y: -4, scale: 1.015 }}
      className="rounded-2xl bg-card border border-border overflow-hidden shadow-card hover:border-primary/60 hover:shadow-glow transition-colors duration-300"
    >
      <div className="p-5 flex items-center justify-between gap-3">
        <h3 className="font-display text-lg tracking-wide leading-tight">{item.name}</h3>
        <span className="font-display text-lg text-primary whitespace-nowrap">Rs {item.price}</span>
      </div>
      <div className="px-5 pb-5">
        <button
          onClick={() => {
            add({ id: item.id, name: item.name, price: item.price! });
            toast.success(`${item.name} added to cart`);
          }}
          className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-xl bg-secondary hover:bg-gradient-flame hover:text-primary-foreground border border-border hover:border-transparent transition-all font-semibold text-sm"
        >
          <Plus className="h-4 w-4" /> Add to Cart
        </button>
      </div>
    </motion.article>
  );
}

export function DipChip({ item }: { item: MenuItem }) {
  return (
    <motion.span
      {...cardMotion}
      className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-4 py-2 text-sm font-medium hover:border-primary/60 transition-colors"
    >
      {item.name}
    </motion.span>
  );
}

export function SizeChartCard({ sizes }: { sizes: SizePrice[] }) {
  return (
    <motion.div
      {...cardMotion}
      className="rounded-2xl bg-gradient-flame p-5 sm:p-6 shadow-glow"
    >
      <p className="text-primary-foreground/80 text-xs font-semibold uppercase tracking-widest">Pizza Sizes</p>
      <p className="text-primary-foreground font-display text-xl mt-1">Applies to every regular flavour below</p>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {sizes.map((s) => (
          <div key={s.label} className="rounded-xl bg-background/15 backdrop-blur px-2 py-3 text-center">
            <p className="text-[11px] text-primary-foreground/80 uppercase tracking-wider">{s.label}</p>
            <p className="text-primary-foreground font-display text-lg">Rs {s.price}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
