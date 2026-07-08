import { Flame, Star, Truck, Clock, Wallet, ArrowRight, Phone, Utensils } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BUSINESS } from "@/data/menu";
import heroPizza from "@/assets/hero-pizza.jpg";
import burger from "@/assets/burger.jpg";
import roll from "@/assets/roll.jpg";
import sandwich from "@/assets/sandwich.jpg";

const trustBadges = [
  { icon: Star, label: "4.8 Rating", sub: "138+ reviews" },
  { icon: Truck, label: "Delivery", sub: "No-contact available" },
  { icon: Clock, label: "Open Late", sub: "Till 4:30 AM" },
  { icon: Wallet, label: "Affordable", sub: "From Rs 60" },
];

const bestsellers = [
  { name: "Lava Pizza (Signature)", price: "From Rs 550", desc: "Molten cheese, smoky chili oil — our most-loved signature pizza.", img: heroPizza },
  { name: "Mexican Sandwich (Signature)", price: "Rs 490", desc: "Loaded, toasted and packed with bold Mexican flavour.", img: sandwich },
  { name: "Kababish Roll", price: "Rs 280", desc: "Tender kabab, fresh chutneys, wrapped soft and hot.", img: roll },
];

const reviews = [
  { name: "Ali R.", text: "Best pizza in Hyderabad, always fresh and cheesy. The lava pizza is unreal!", stars: 5 },
  { name: "Sana K.", text: "Mexican sandwich is juicy and perfectly seasoned. Delivery was hot and fast.", stars: 5 },
  { name: "Bilal H.", text: "Lava pizza is loaded and delicious. My late-night go-to spot in Qasimabad.", stars: 5 },
  { name: "Hina M.", text: "Rolls are so juicy, the chutney is on point. Reasonable prices too.", stars: 4 },
];

const heroStagger = {
  animate: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const heroItem = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Home() {
  const wa = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent("Hi Cheezistaan! I'd like to place an order.")}`;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-hero-radial" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-10 pb-16 md:pt-16 md:pb-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div variants={heroStagger} initial="initial" animate="animate">
            <motion.div variants={heroItem} className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
              <Flame className="h-3.5 w-3.5" /> Hyderabad's Late-Night Cheese Fix
            </motion.div>
            <motion.h1 variants={heroItem} className="mt-5 font-display text-5xl sm:text-6xl md:text-7xl leading-[1.02] tracking-wide">
              Fresh, Cheesy &<br />
              <span className="text-gradient-flame">Irresistible</span><br />
              Fast Food.
            </motion.h1>
            <motion.p variants={heroItem} className="mt-5 text-lg text-muted-foreground max-w-lg">
              Signature pizzas, loaded rolls & hearty appetizers in Qasimabad —{" "}
              <span className="text-foreground font-semibold">delivered hot & fresh</span>, straight to your door.
            </motion.p>
            <motion.div variants={heroItem} className="mt-7 flex flex-wrap gap-3">
              <Link to="/menu" className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-gradient-flame text-primary-foreground font-semibold shadow-glow hover:opacity-95 transition">
                Order Online <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/menu" className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-border hover:border-primary transition font-semibold">
                <Utensils className="h-4 w-4" /> View Menu
              </Link>
              <a href={`tel:${BUSINESS.phoneRaw}`} className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-border hover:border-primary transition font-semibold">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </motion.div>

            <motion.div variants={heroItem} className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {trustBadges.map((b) => (
                <div key={b.label} className="rounded-2xl border border-border bg-card/60 backdrop-blur px-3 py-3">
                  <b.icon className="h-5 w-5 text-primary" />
                  <p className="mt-2 font-semibold text-sm">{b.label}</p>
                  <p className="text-xs text-muted-foreground">{b.sub}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-8 bg-gradient-flame/30 blur-3xl rounded-full opacity-40" />
            <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-glow border border-border">
              <img src={heroPizza} alt="Loaded cheesy lava pizza" width={1600} height={1600} className="h-full w-full object-cover" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="absolute -bottom-6 -left-4 sm:-left-8 rounded-2xl bg-card/95 backdrop-blur border border-border px-4 py-3 shadow-card"
            >
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-sm font-semibold mt-1">4.8 · 138+ reviews</p>
              <p className="text-xs text-muted-foreground">Loved across Hyderabad</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.5 }}
              className="hidden sm:block absolute -top-4 -right-4 rounded-2xl bg-card/95 backdrop-blur border border-border px-4 py-3 shadow-card"
            >
              <p className="text-xs text-muted-foreground">Delivery ETA</p>
              <p className="font-display text-2xl text-gradient-flame">~30 min</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CATEGORY QUICK STRIP */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-3 gap-3 sm:gap-6">
          {[
            { name: "Pizza", img: heroPizza },
            { name: "Rolls", img: roll },
            { name: "Appetizers", img: burger },
          ].map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link to="/menu" className="group relative block rounded-2xl overflow-hidden aspect-[4/3] border border-border">
                <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <span className="font-display text-xl sm:text-3xl tracking-wide">{c.name}</span>
                  <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BESTSELLERS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 mt-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-primary font-semibold text-sm uppercase tracking-widest">Bestsellers</p>
            <h2 className="font-display text-4xl md:text-5xl mt-1">Everyone's Ordering</h2>
          </div>
          <Link to="/menu" className="hidden sm:inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
            See full menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {bestsellers.map((m, i) => (
            <motion.article
              key={m.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl bg-card border border-border overflow-hidden shadow-card hover:border-primary/60 hover:shadow-glow transition-colors duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <img src={m.img} alt={m.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-xl tracking-wide">{m.name}</h3>
                  <span className="font-display text-base text-primary whitespace-nowrap">{m.price}</span>
                </div>
                <p className="text-sm text-muted-foreground">{m.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* PROMO STRIP */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-gradient-flame p-8 sm:p-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url(${heroPizza})`, backgroundSize: "cover", backgroundPosition: "center" }} />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-6 items-center">
            <div className="text-primary-foreground">
              <p className="font-semibold uppercase tracking-widest text-sm opacity-80">Craving Cheese?</p>
              <h3 className="font-display text-4xl md:text-5xl mt-2">Order now, we deliver till 4:30 AM.</h3>
              <p className="mt-3 opacity-90 max-w-xl">From loaded signature pizzas to hearty appetizers — hot, cheesy and always fresh.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-background text-foreground font-semibold hover:bg-background/90 transition-colors">
                WhatsApp Order
              </a>
              <a href={`tel:${BUSINESS.phoneRaw}`} className="inline-flex items-center gap-2 h-12 px-6 rounded-full border-2 border-primary-foreground text-primary-foreground font-semibold">
                <Phone className="h-4 w-4" /> Call
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* REVIEWS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 mt-20 pb-24">
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest">Loved by Hyderabad</p>
          <h2 className="font-display text-4xl md:text-5xl mt-1">4.8 ★ from 138+ reviews</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r, i) => (
            <motion.blockquote
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-card border border-border p-5 shadow-card hover:shadow-glow transition-shadow"
            >
              <div className="flex items-center gap-1 text-primary mb-2">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-foreground/90">"{r.text}"</p>
              <footer className="mt-4 flex items-center gap-3">
                <span className="h-9 w-9 rounded-full bg-gradient-flame grid place-items-center font-display text-primary-foreground">
                  {r.name[0]}
                </span>
                <span className="text-sm font-semibold">{r.name}</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>
    </>
  );
}
