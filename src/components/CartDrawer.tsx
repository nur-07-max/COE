import { motion, AnimatePresence } from "motion/react";
import { X, Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { useCart } from "../contexts/CartContext";
import { useEffect, useState } from "react";
import { getSmartUpsell } from "../services/geminiService";
import { UPSELL_ITEMS } from "../constants";

export default function CartDrawer() {
  const { items, total, isOpen, setIsOpen, updateQuantity, addToCart } = useCart();
  const [upsell, setUpsell] = useState<any>(null);
  const [loadingUpsell, setLoadingUpsell] = useState(false);

  useEffect(() => {
    if (isOpen && items.length > 0) {
      setLoadingUpsell(true);
      getSmartUpsell(items).then(res => {
        if (res) {
          const item = UPSELL_ITEMS.find(i => i.id === res.id) || UPSELL_ITEMS[0];
          setUpsell({ ...item, reason: res.reason });
        }
        setLoadingUpsell(false);
      });
    }
  }, [isOpen, items.length]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-brand-secondary z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-brand-primary/10 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand-primary" />
                <h2 className="text-xl font-bold text-brand-primary">Your Order</h2>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-brand-primary/5 rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-neutral-400">
                  <ShoppingBag className="w-12 h-12 mb-4 opacity-20" />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map(item => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-brand-primary">{item.name}</h4>
                        <p className="text-brand-accent font-serif font-bold">${item.price}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <button onClick={() => updateQuantity(item.id, -1)} className="p-1 border border-brand-primary/10 rounded-lg">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-medium">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="p-1 border border-brand-primary/10 rounded-lg">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Smart Upsell Section */}
                  {upsell && !loadingUpsell && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-12 p-6 bg-brand-primary text-white rounded-3xl relative overflow-hidden"
                    >
                      <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-3">
                          <Sparkles className="w-4 h-4 text-brand-accent" />
                          <span className="text-[10px] font-bold uppercase tracking-wider">Chef's Recommendation</span>
                        </div>
                        <h5 className="text-lg font-bold mb-1">{upsell.name}</h5>
                        <p className="text-brand-secondary/70 text-xs mb-4 italic">"{upsell.reason}"</p>
                        <button 
                          onClick={() => addToCart(upsell)}
                          className="w-full py-3 bg-brand-accent text-white rounded-xl text-sm font-bold hover:bg-brand-accent/90 transition-colors"
                        >
                          Add for ${upsell.price}
                        </button>
                      </div>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl" />
                    </motion.div>
                  )}
                </div>
              )}
            </div>

            <div className="p-6 border-t border-brand-primary/10 bg-white">
              <div className="flex justify-between items-center mb-6">
                <span className="text-neutral-500 font-medium">Subtotal</span>
                <span className="text-2xl font-serif font-bold text-brand-primary">${total.toFixed(2)}</span>
              </div>
              <button className="w-full py-4 bg-brand-primary text-white rounded-2xl font-bold hover:bg-brand-primary/90 transition-all active:scale-[0.98]">
                Checkout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
