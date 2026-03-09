import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar - Yellow */}
      <div className="bg-brand-yellow text-brand-dark py-2 px-4 text-sm font-medium text-center flex items-center justify-center gap-2">
        <span>Our WOFs start at only $79.</span>
        <a href="#book" className="underline hover:no-underline font-bold">Book One Now!</a>
      </div>

      {/* Main Navbar */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm' : 'bg-white border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-teal rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-xl">AS</span>
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-brand-dark uppercase">
                Auto<span className="text-brand-teal">Services</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-sm font-medium text-gray-600 hover:text-brand-teal transition-colors">Services</a>
              <a href="#locations" className="text-sm font-medium text-gray-600 hover:text-brand-teal transition-colors">Locations</a>
              <a href="#about" className="text-sm font-medium text-gray-600 hover:text-brand-teal transition-colors">About Us</a>
              <a href="#faq" className="text-sm font-medium text-gray-600 hover:text-brand-teal transition-colors">FAQ</a>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex flex-col items-end mr-4">
                <a href="tel:095225110" className="text-xs font-medium text-gray-500 hover:text-brand-teal flex items-center gap-1">
                  <Phone className="w-3 h-3" /> Newmarket: 09 522 5110
                </a>
                <a href="tel:095225111" className="text-xs font-medium text-gray-500 hover:text-brand-teal flex items-center gap-1">
                  <Phone className="w-3 h-3" /> Mt Eden: 09 522 5111
                </a>
              </div>
              <a 
                href="#book" 
                className="bg-brand-dark text-white px-6 py-2.5 rounded-md font-medium text-sm hover:bg-gray-800 transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                Book Online
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-600 hover:text-brand-dark p-2"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-6 space-y-4"
          >
            <a href="#services" className="block text-base font-medium text-gray-800 py-2">Services</a>
            <a href="#locations" className="block text-base font-medium text-gray-800 py-2">Locations</a>
            <a href="#about" className="block text-base font-medium text-gray-800 py-2">About Us</a>
            <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
              <a href="tel:095225110" className="flex items-center gap-2 text-sm font-medium text-gray-600">
                <Phone className="w-4 h-4 text-brand-teal" /> Newmarket: 09 522 5110
              </a>
              <a href="tel:095225111" className="flex items-center gap-2 text-sm font-medium text-gray-600">
                <Phone className="w-4 h-4 text-brand-teal" /> Mt Eden: 09 522 5111
              </a>
              <a 
                href="#book" 
                className="bg-brand-teal text-white text-center px-6 py-3 rounded-md font-medium mt-2"
              >
                Book Online
              </a>
            </div>
          </motion.div>
        )}
      </header>
    </>
  );
}
