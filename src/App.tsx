import { CartProvider } from "@/hooks/useCart";
import { Toaster } from "@/components/ui/sonner";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { StickyOrderBar } from "@/components/site/StickyOrderBar";
import { AppRoutes } from "@/routes/AppRoutes";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <Nav />
        <main className="flex-1 pt-16 overflow-x-clip">
          <AppRoutes />
        </main>
        <Footer />
        <StickyOrderBar />
        <Toaster position="top-center" theme="dark" richColors />
      </div>
    </CartProvider>
  );
}
