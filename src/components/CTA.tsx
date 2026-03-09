import React from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar, ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-brand-dark">
      {/* Animated Background similar to Hero but subtler */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-brand-teal opacity-20 blur-[100px]"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm text-white mb-8 shadow-2xl">
            <Calendar className="w-8 h-8" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 tracking-tight">
            Ready to get back on the road?
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Book your service online or call our expert team today. Fast turnaround, transparent pricing, and guaranteed workmanship.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#book" 
              className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-2 bg-white text-brand-dark px-8 py-4 rounded-md font-bold text-lg overflow-hidden transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              <span className="relative z-10">Book Online Now</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a 
              href="tel:095225110" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-transparent border border-gray-600 text-white hover:bg-white/5 px-8 py-4 rounded-md font-medium text-lg transition-all"
            >
              <Phone className="w-5 h-5" />
              Call Newmarket
            </a>
          </div>
          
          <p className="mt-8 text-sm text-gray-500">
            Courtesy cars available upon request. Afterpay accepted.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
