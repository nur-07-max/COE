/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import CartDrawer from "./components/CartDrawer";
import { CartProvider } from "./contexts/CartContext";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <Menu />
          {/* Social Proof Section */}
          <section className="py-20 bg-brand-primary text-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="max-w-md">
                  <h2 className="text-4xl font-bold mb-6 italic">"The best wood-fired crust outside of Naples."</h2>
                  <p className="text-brand-secondary/60">— Culinary Times</p>
                </div>
                <div className="flex gap-12 opacity-50 grayscale invert">
                  <span className="text-2xl font-bold tracking-widest uppercase">Gourmet</span>
                  <span className="text-2xl font-bold tracking-widest uppercase">Vogue</span>
                  <span className="text-2xl font-bold tracking-widest uppercase">Eater</span>
                </div>
              </div>
            </div>
          </section>
        </main>
        
        <footer className="py-20 bg-brand-secondary border-t border-brand-primary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-3xl font-serif font-bold text-brand-primary mb-8 block">Slice & Stone</span>
            <div className="flex justify-center gap-8 mb-12">
              <a href="#" className="text-sm font-medium hover:text-brand-accent transition-colors">Instagram</a>
              <a href="#" className="text-sm font-medium hover:text-brand-accent transition-colors">Twitter</a>
              <a href="#" className="text-sm font-medium hover:text-brand-accent transition-colors">Facebook</a>
            </div>
            <p className="text-neutral-400 text-xs">© 2026 Slice & Stone Artisanal Pizza. All rights reserved.</p>
          </div>
        </footer>

        <CartDrawer />
      </div>
    </CartProvider>
  );
}

