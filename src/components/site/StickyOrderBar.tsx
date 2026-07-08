import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/data/menu";

export function StickyOrderBar() {
  const wa = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent("Hi Cheezistaan! I'd like to place an order.")}`;
  return (
    <div className="fixed bottom-4 inset-x-4 md:hidden z-30 flex gap-2">
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-full bg-gradient-flame text-primary-foreground font-semibold shadow-glow transition-transform active:scale-95"
      >
        <MessageCircle className="h-5 w-5" /> Order on WhatsApp
      </a>
      <a
        href={`tel:${BUSINESS.phoneRaw}`}
        className="h-12 w-12 grid place-items-center rounded-full bg-card border border-border shadow-card transition-transform active:scale-95"
        aria-label="Call now"
      >
        <Phone className="h-5 w-5 text-primary" />
      </a>
    </div>
  );
}
