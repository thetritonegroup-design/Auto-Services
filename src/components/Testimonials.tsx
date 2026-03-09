import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Local Resident",
    rating: 5.0,
    text: "Absolutely fantastic service. They diagnosed an engine issue that two other mechanics missed. Transparent pricing, fast turnaround, and the courtesy car made life so much easier."
  },
  {
    name: "Mark Thompson",
    role: "Fleet Manager",
    rating: 5.0,
    text: "We use Auto Services for our entire company fleet. Their professionalism and reliability are unmatched. They understand that time off the road costs us money."
  },
  {
    name: "David Chen",
    role: "Commuter",
    rating: 4.9,
    text: "Got my WOF and a full service done here. The team is incredibly professional, the workshop is spotless, and they didn't try to upsell me on things I didn't need. Highly trusted."
  },
  {
    name: "Emma Williams",
    role: "Family SUV Owner",
    rating: 5.0,
    text: "I've always been intimidated by mechanics, but the team here explained everything clearly without jargon. I feel completely confident driving my kids around knowing my car is safe."
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-[0.3] pointer-events-none"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-teal/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-teal uppercase mb-3">Trusted by Locals</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-brand-dark mb-6 tracking-tight">
            Don't just take our word for it.
          </h3>
          <p className="text-gray-600 text-lg">
            Our mission is to deliver superior automotive care that exceeds expectations, every single time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex text-brand-yellow">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-700">{testimonial.rating.toFixed(1)}</span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                "{testimonial.text}"
              </p>
              <div>
                <p className="font-bold text-brand-dark text-sm">{testimonial.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
