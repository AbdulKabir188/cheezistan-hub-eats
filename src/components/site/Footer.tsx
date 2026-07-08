import { Link } from "react-router-dom";
import { Pizza, MapPin, Phone, Clock } from "lucide-react";
import { BUSINESS } from "@/data/menu";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-flame">
              <Pizza className="h-5 w-5 text-primary-foreground" />
            </span>
            <span className="font-display text-2xl tracking-wide">
              Cheezi<span className="text-gradient-flame">staan</span>
            </span>
          </div>
          <p className="mt-4 text-muted-foreground max-w-md">
            Hyderabad's late-night favourite for cheesy pizzas, loaded rolls and hearty appetizers — hot, fresh, delivered.
          </p>
        </div>
        <div>
          <h4 className="font-display tracking-wide text-primary text-lg">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-foreground transition-colors">Home</Link></li>
            <li><Link to="/menu" className="hover:text-foreground transition-colors">Menu</Link></li>
            <li><Link to="/about" className="hover:text-foreground transition-colors">About</Link></li>
            <li><Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display tracking-wide text-primary text-lg">Reach Us</h4>
          <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /><span>{BUSINESS.address}</span></li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" /><a href={`tel:${BUSINESS.phoneRaw}`} className="hover:text-foreground transition-colors">{BUSINESS.phone}</a></li>
            <li className="flex gap-2"><Clock className="h-4 w-4 mt-0.5 text-primary shrink-0" /><span>{BUSINESS.hours}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Cheezistaan — Hyderabad, Pakistan. All rights reserved.
      </div>
    </footer>
  );
}
