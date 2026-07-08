import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, MessageCircle } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { BUSINESS } from "@/data/menu";

export function CartSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { lines, setQty, remove, total, clear, count } = useCart();

  const message = encodeURIComponent(
    `Hello Cheezistaan! I'd like to order:\n\n${lines
      .map((l) => `• ${l.qty}x ${l.item.name} — Rs ${l.qty * l.item.price}`)
      .join("\n")}\n\nTotal: Rs ${total}\n\nName:\nAddress:`
  );
  const wa = `https://wa.me/${BUSINESS.whatsapp}?text=${message}`;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md flex flex-col bg-card border-border">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl tracking-wide">Your Order ({count})</SheetTitle>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex-1 grid place-items-center text-center px-6">
            <div>
              <p className="text-muted-foreground">Your cart is empty.</p>
              <p className="text-sm text-muted-foreground/70 mt-1">Add something cheesy from the menu.</p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto -mx-6 px-6 space-y-3">
              {lines.map((l) => (
                <div key={l.item.id} className="flex gap-3 p-3 rounded-xl bg-secondary/50 border border-border">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold truncate">{l.item.name}</p>
                      <button onClick={() => remove(l.item.id)} className="text-muted-foreground hover:text-destructive transition-colors" aria-label="Remove">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-primary font-semibold">Rs {l.item.price}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => setQty(l.item.id, l.qty - 1)} className="h-7 w-7 grid place-items-center rounded-md border border-border hover:border-primary transition-colors">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm font-semibold w-6 text-center">{l.qty}</span>
                      <button onClick={() => setQty(l.item.id, l.qty + 1)} className="h-7 w-7 grid place-items-center rounded-md border border-border hover:border-primary transition-colors">
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4 space-y-3">
              <div className="flex items-center justify-between text-lg">
                <span className="text-muted-foreground">Total</span>
                <span className="font-display text-2xl text-gradient-flame">Rs {total}</span>
              </div>
              <Button asChild size="lg" className="w-full bg-gradient-flame text-primary-foreground font-semibold shadow-glow hover:opacity-95">
                <a href={wa} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" /> Order on WhatsApp
                </a>
              </Button>
              <div className="flex gap-2">
                <Button asChild variant="outline" className="flex-1">
                  <a href={`tel:${BUSINESS.phoneRaw}`}>Call to Order</a>
                </Button>
                <Button variant="ghost" onClick={clear} className="text-muted-foreground">Clear</Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
