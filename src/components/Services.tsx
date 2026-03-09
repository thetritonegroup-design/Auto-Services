import React from 'react';
import { motion } from 'motion/react';
import { Car, Battery, Disc, Settings, Activity, ArrowRight, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: <Settings />,
    title: "General Servicing",
    desc: "Comprehensive maintenance to keep your vehicle running smoothly and efficiently."
  },
  {
    icon: <Activity />,
    title: "Diagnostics",
    desc: "Advanced computer diagnostics to accurately identify and resolve complex engine issues."
  },
  {
    icon: <ShieldCheck />,
    title: "WOF Inspections",
    desc: "Thorough Warrant of Fitness inspections starting from just $79."
  },
  {
    icon: <Disc />,
    title: "Brake Repairs",
    desc: "Pad replacement, rotor machining, and complete brake system safety checks."
  },
  {
    icon: <Car />,
    title: "Suspension & Steering",
    desc: "Shock absorbers, struts, and steering rack repairs for a safe, comfortable ride."
  },
  {
    icon: <Battery />,
    title: "Batteries & Electrical",
    desc: "Battery testing, replacement, and auto-electrical fault finding."
  }
];

export default function Services() {
  return (
    <section className="py-24 bg-gray-50 relative" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest text-brand-teal uppercase mb-3">Our Capabilities</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-brand-dark tracking-tight">
              Complete automotive solutions.
            </h3>
          </div>
          <a href="#all-services" className="inline-flex items-center gap-2 text-sm font-medium text-brand-dark hover:text-brand-teal transition-colors group">
            View all services 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl p-8 border border-gray-200 hover:border-brand-teal/30 hover:shadow-lg transition-all duration-300 group cursor-pointer relative overflow-hidden"
            >
              {/* Subtle background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-10 h-10 text-gray-400 group-hover:text-brand-teal transition-colors duration-300 mb-6">
                  {React.cloneElement(service.icon as React.ReactElement, { className: "w-full h-full stroke-[1.5]" })}
                </div>
                <h4 className="text-xl font-bold text-brand-dark mb-3 font-display group-hover:text-brand-teal transition-colors">{service.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <div className="flex items-center text-sm font-medium text-gray-400 group-hover:text-brand-teal transition-colors">
                  Learn more <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
