import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Flame, Leaf, Clock, Heart } from "lucide-react";
import hero from "@/assets/hero-pizza.jpg";

const values = [
  { icon: Leaf, title: "Fresh Daily", text: "Ingredients sourced fresh, prepped daily — nothing sits, nothing stales." },
  { icon: Flame, title: "Loaded with Cheese", text: "We don't skimp. Every bite is stretchy, gooey, unforgettable." },
  { icon: Clock, title: "Late-Night Ready", text: "Open till 4:30 AM — because cravings don't sleep." },
  { icon: Heart, title: "Hyderabad's Favourite", text: "138+ reviews, 4.8 average. Loved across Qasimabad and beyond." },
];

export default function About() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="text-primary font-semibold text-sm uppercase tracking-widest">Our Story</p>
          <h1 className="font-display text-5xl md:text-6xl mt-2 leading-tight">
            Born in <span className="text-gradient-flame">Hyderabad</span>, built on cheese.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Cheezistaan started with a simple obsession — pizza with{" "}
            <span className="text-foreground font-semibold">so much cheese</span> it defies gravity, and rolls that keep the
            neighbourhood coming back at 2 AM.
          </p>
          <p className="mt-4 text-muted-foreground">
            Tucked into Alamdar Chowk in Abdullah Valley, Qasimabad, we've become Hyderabad's go-to late-night fast food spot.
            Fresh ingredients, honest prices, and a menu that keeps evolving — that's the Cheezistaan promise.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/menu" className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-gradient-flame text-primary-foreground font-semibold shadow-glow hover:opacity-95 transition">
              See the Menu
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-border hover:border-primary font-semibold transition-colors">
              Visit Us
            </Link>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute -inset-6 bg-gradient-flame/20 blur-3xl rounded-full" />
          <img src={hero} alt="Cheezistaan food" loading="lazy" className="relative rounded-3xl w-full aspect-square object-cover border border-border shadow-glow" />
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-card border border-border p-6 shadow-card hover:shadow-glow transition-shadow"
            >
              <span className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-flame">
                <v.icon className="h-5 w-5 text-primary-foreground" />
              </span>
              <h3 className="font-display text-xl mt-4 tracking-wide">{v.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-border bg-card p-8 sm:p-12 grid md:grid-cols-3 gap-6 text-center"
        >
          <div>
            <p className="font-display text-5xl text-gradient-flame">4.8★</p>
            <p className="text-muted-foreground mt-1">Average Rating</p>
          </div>
          <div>
            <p className="font-display text-5xl text-gradient-flame">138+</p>
            <p className="text-muted-foreground mt-1">Happy Customers</p>
          </div>
          <div>
            <p className="font-display text-5xl text-gradient-flame">4:30 AM</p>
            <p className="text-muted-foreground mt-1">Open Late Every Night</p>
          </div>
        </motion.div>
      </section>
    </>
  );
}
