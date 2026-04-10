import { motion } from "motion/react";
import { MENU_ITEMS } from "../constants";
import { Plus } from "lucide-react";
import { useCart } from "../contexts/CartContext";

export default function Menu() {
  const { addToCart } = useCart();

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-primary mb-4">Our Menu</h2>
          <p className="text-neutral-500 max-w-2xl mx-auto">
            Each pizza is handcrafted with premium ingredients sourced directly from Italy and local organic farms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-brand-secondary/30 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider rounded-full text-brand-primary">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-brand-primary">{item.name}</h3>
                  <span className="text-xl font-serif font-bold text-brand-accent">${item.price}</span>
                </div>
                <p className="text-neutral-600 text-sm leading-relaxed mb-8">
                  {item.description}
                </p>
                <button 
                  onClick={() => addToCart(item)}
                  className="w-full py-4 rounded-2xl bg-brand-primary text-white font-medium flex items-center justify-center gap-2 hover:bg-brand-primary/90 transition-colors group/btn"
                >
                  Add to Cart
                  <Plus className="w-4 h-4 transition-transform group-hover/btn:rotate-90" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
