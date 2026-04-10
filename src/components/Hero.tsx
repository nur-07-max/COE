import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-wider mb-6">
              Artisanal Wood-Fired Pizza
            </span>
            <h1 className="text-6xl md:text-8xl font-serif font-bold leading-[0.9] text-brand-primary mb-8">
              Crafted by <br />
              <span className="italic text-brand-accent">Fire & Stone.</span>
            </h1>
            <p className="text-lg text-neutral-600 mb-10 max-w-lg leading-relaxed">
              Experience the true art of Neapolitan pizza. 48-hour fermented dough, 
              hand-crushed San Marzano tomatoes, and the perfect char from our 900°F stone oven.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#menu" 
                className="inline-flex items-center gap-2 bg-brand-primary text-white px-8 py-4 rounded-full font-medium hover:bg-brand-primary/90 transition-all hover:scale-105 active:scale-95"
              >
                Order Now <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#about" 
                className="inline-flex items-center gap-2 border border-brand-primary/20 px-8 py-4 rounded-full font-medium hover:bg-brand-primary/5 transition-all"
              >
                Our Story
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-full overflow-hidden border-[12px] border-white shadow-2xl relative z-10">
              <img 
                src="https://picsum.photos/seed/pizza-hero/1200/1200" 
                alt="Artisanal Pizza" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-accent/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-brand-primary/5 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
