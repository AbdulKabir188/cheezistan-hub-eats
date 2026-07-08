import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { categories, menu, pizzaSizeChart, type Category } from "@/data/menu";
import { PizzaFlavourCard, SignaturePizzaCard, SimpleItemCard, DipChip, SizeChartCard } from "@/components/site/MenuCards";

export default function Menu() {
  const [cat, setCat] = useState<Category>("All");
  const [q, setQ] = useState("");

  const items = useMemo(() => {
    return menu.filter((m) => {
      if (cat !== "All" && m.category !== cat) return false;
      if (q && !m.name.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [cat, q]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof items>();
    for (const item of items) {
      const key = item.group ?? item.category;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(item);
    }
    return map;
  }, [items]);

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-8 pb-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="text-primary font-semibold text-sm uppercase tracking-widest">Our Menu</p>
          <h1 className="font-display text-5xl md:text-6xl mt-1">
            Pick your <span className="text-gradient-flame">cheesy</span> favourite
          </h1>
          <p className="text-muted-foreground mt-3 max-w-2xl">
            Hand-crafted with fresh ingredients, loaded with cheese, delivered fast across Hyderabad.
          </p>
        </motion.div>

        <div className="mt-6 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the menu..."
            className="w-full h-12 pl-11 pr-4 rounded-full bg-card border border-border focus:border-primary outline-none transition-colors"
          />
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`shrink-0 h-10 px-5 rounded-full text-sm font-semibold transition-all ${
                cat === c ? "bg-gradient-flame text-primary-foreground shadow-glow" : "bg-card border border-border hover:border-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-24 space-y-12">
        {items.length === 0 ? (
          <p className="text-center text-muted-foreground py-20">No items match your search.</p>
        ) : (
          Array.from(grouped.entries()).map(([groupName, groupItems]) => {
            const firstItem = groupItems[0];
            const isPizzaGroup = firstItem.category === "Pizza";
            const isSignature = firstItem.category === "Signature Pizzas";
            const isDip = firstItem.category === "Dip Sauces";

            return (
              <div key={groupName}>
                <h2 className="font-display text-2xl sm:text-3xl tracking-wide mb-5">{groupName}</h2>

                {isPizzaGroup && groupName === "Chicken / Veg Base Flavours" && (
                  <div className="mb-5">
                    <SizeChartCard sizes={pizzaSizeChart} />
                  </div>
                )}

                {isDip ? (
                  <div className="flex flex-wrap gap-2.5">
                    {groupItems.map((item) => (
                      <DipChip key={item.id} item={item} />
                    ))}
                    <p className="w-full text-xs text-muted-foreground mt-1">
                      Partial list shown — ask our staff for the full range of dip sauces and prices.
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {groupItems.map((item) =>
                      isPizzaGroup ? (
                        <PizzaFlavourCard key={item.id} item={item} />
                      ) : isSignature ? (
                        <SignaturePizzaCard key={item.id} item={item} />
                      ) : (
                        <SimpleItemCard key={item.id} item={item} />
                      )
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </section>
    </>
  );
}
