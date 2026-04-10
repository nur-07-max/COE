import { ShoppingCart, Menu as MenuIcon } from "lucide-react";
import { motion } from "motion/react";
import { useCart } from "../contexts/CartContext";

export default function Navbar() {
  const { setIsOpen, itemCount } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-secondary/80 backdrop-blur-md border-b border-brand-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-serif font-bold tracking-tight text-brand-primary">Slice & Stone</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#menu" className="text-sm font-medium hover:text-brand-accent transition-colors">Menu</a>
            <a href="#about" className="text-sm font-medium hover:text-brand-accent transition-colors">Our Story</a>
            <a href="#locations" className="text-sm font-medium hover:text-brand-accent transition-colors">Locations</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsOpen(true)}
              className="p-2 hover:bg-brand-primary/5 rounded-full transition-colors relative"
            >
              <ShoppingCart className="w-6 h-6 text-brand-primary" />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-brand-accent text-white text-[10px] flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 hover:bg-brand-primary/5 rounded-full">
              <MenuIcon className="w-6 h-6 text-brand-primary" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
