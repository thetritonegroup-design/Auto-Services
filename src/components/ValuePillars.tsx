import React from 'react';
import { motion } from 'motion/react';
import { Wrench, Clock, ShieldCheck, HeartHandshake } from 'lucide-react';

const pillars = [
  {
    icon: <Wrench className="w-6 h-6" />,
    title: "Expert Diagnostics & Repairs",
    description: "State-of-the-art diagnostic equipment paired with decades of mechanical expertise to fix it right the first time."
  },
  {
    icon: <HeartHandshake className="w-6 h-6" />,
    title: "Honest & Transparent",
    description: "Clear communication, upfront pricing, and no unexpected bills. We explain what needs fixing and why."
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Fast Turnaround",
    description: "We respect your time. Efficient service scheduling and courtesy cars keep you moving while we work."
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Dependable Workmanship",
    description: "Premium parts, MTA assured standards, and a guarantee on all our work for your complete peace of mind."
  }
];

export default function ValuePillars() {
  return (
    <section className="py-24 bg-white relative border-b border-gray-200">
      {/* Vercel-style dotted grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.4] pointer-events-none"></div>
      
      {/* Horizontal and Vertical crisp lines for structure */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gray-100 hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-teal uppercase mb-3">Why Choose Us</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-brand-dark mb-6 tracking-tight">
            The standard for automotive care.
          </h3>
          <p className="text-gray-600 text-lg">
            We combine technical excellence with genuine customer care to deliver a service experience you can trust.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200 rounded-xl overflow-hidden shadow-sm">
          {pillars.map((pillar, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 group hover:bg-gray-50 transition-colors relative"
            >
              {/* Subtle hover beam effect on top border */}
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-brand-teal to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-brand-dark mb-6 group-hover:scale-110 group-hover:text-brand-teal transition-all duration-300 shadow-sm">
                {pillar.icon}
              </div>
              <h4 className="text-lg font-bold text-brand-dark mb-3 font-display">{pillar.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
