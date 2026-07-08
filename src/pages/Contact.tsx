import { motion } from "framer-motion";
import { BUSINESS } from "@/data/menu";
import { MapPin, Phone, Clock, MessageCircle, Navigation } from "lucide-react";

export default function Contact() {
  const wa = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent("Hi Cheezistaan! I'd like to place an order.")}`;
  const mapQ = encodeURIComponent("Alamdar Chowk, Abdullah Valley, Qasimabad, Hyderabad, Pakistan");
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${mapQ}`;

  const cards = [
    { href: `tel:${BUSINESS.phoneRaw}`, icon: Phone, label: "Call to Order", value: BUSINESS.phone, cta: "Tap to call →", external: false },
    { href: wa, icon: MessageCircle, label: "WhatsApp Order", value: "Chat with us", cta: "Send order on WhatsApp →", external: true },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <p className="text-primary font-semibold text-sm uppercase tracking-widest">Contact</p>
        <h1 className="font-display text-5xl md:text-6xl mt-2">
          Come <span className="text-gradient-flame">say hi</span> — or just order in.
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl">We're open late every day. Call, WhatsApp or drop by our Qasimabad spot.</p>
      </motion.div>

      <div className="mt-10 grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {cards.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="flex items-start gap-4 rounded-2xl bg-card border border-border p-5 hover:border-primary hover:shadow-glow transition-all"
            >
              <span className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-flame shrink-0">
                <c.icon className="h-5 w-5 text-primary-foreground" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</p>
                <p className="font-display text-2xl mt-1">{c.value}</p>
                <p className="text-sm text-primary mt-1">{c.cta}</p>
              </div>
            </motion.a>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="flex items-start gap-4 rounded-2xl bg-card border border-border p-5"
          >
            <span className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-flame shrink-0">
              <MapPin className="h-5 w-5 text-primary-foreground" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Visit Us</p>
              <p className="mt-1 font-semibold">{BUSINESS.address}</p>
              <a href={directions} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-primary">
                <Navigation className="h-3.5 w-3.5" /> Get directions
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex items-start gap-4 rounded-2xl bg-card border border-border p-5"
          >
            <span className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-flame shrink-0">
              <Clock className="h-5 w-5 text-primary-foreground" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Opening Hours</p>
              <p className="font-display text-2xl mt-1">6 PM – 4:30 AM</p>
              <p className="text-sm text-muted-foreground">Open every day · Late-night delivery</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-3 rounded-3xl overflow-hidden border border-border bg-card min-h-[400px]"
        >
          <iframe
            title="Cheezistaan location"
            src={`https://www.google.com/maps?q=${mapQ}&output=embed`}
            className="w-full h-full min-h-[400px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
