import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-dark text-white min-h-[85vh] flex items-center">
      {/* Big Engine Background Image */}
      <div className="absolute inset-0 z-0">
        {/* High quality engine image */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-60"></div>
        {/* Gradient overlay for text readability - dark on the left, fading to transparent on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent"></div>
        {/* Subtle overall darkening to ensure white text pops everywhere */}
        <div className="absolute inset-0 bg-brand-dark/40"></div>
      </div>

      {/* Subtle Grid Overlay - keeping it for the Vercel texture, but no glowing */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)] z-0 opacity-50"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 z-10 w-full">
        <div className="max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-sm font-medium text-brand-yellow mb-8">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Kiwi Owned & Operated</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-display font-bold tracking-tight leading-[1.1] mb-6">
              Your Local <br />
              <span className="text-brand-teal">
                Auto Experts.
              </span>
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
              Experience premium vehicle servicing, diagnostics, and repairs with the added convenience of two central Auckland locations and courtesy cars available.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#book" 
                className="group relative inline-flex items-center justify-center gap-2 bg-brand-teal text-white px-8 py-4 rounded-md font-medium text-lg overflow-hidden transition-all hover:bg-brand-teal-dark"
              >
                <span className="relative z-10">Book a Service</span>
                <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <div className="flex gap-4">
                <a 
                  href="#newmarket" 
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-4 rounded-md font-medium transition-all backdrop-blur-sm"
                >
                  <MapPin className="w-5 h-5 text-gray-300" />
                  Newmarket
                </a>
                <a 
                  href="#mt-eden" 
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-4 rounded-md font-medium transition-all backdrop-blur-sm"
                >
                  <MapPin className="w-5 h-5 text-gray-300" />
                  Mt Eden
                </a>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                <span>Courtesy Cars</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                <span>Afterpay Available</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal" />
                <span>MTA Assured</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
