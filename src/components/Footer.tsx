import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-teal rounded-md flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">AS</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-brand-dark uppercase">
                Auto<span className="text-brand-teal">Services</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Premium automotive care, diagnostics, and repairs for all makes and models. 100% Kiwi owned and operated.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-brand-dark mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-teal transition-colors">General Servicing</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">WOF Inspections</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Brake & Clutch</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Engine Diagnostics</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Suspension</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-brand-dark mb-4 text-sm uppercase tracking-wider">Locations</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>
                <p className="font-medium text-brand-dark mb-1">Newmarket</p>
                <p>123 Broadway, Newmarket</p>
                <a href="tel:095225110" className="text-brand-teal hover:underline mt-1 inline-block">09 522 5110</a>
              </li>
              <li>
                <p className="font-medium text-brand-dark mb-1">Mt Eden</p>
                <p>456 Dominion Rd, Mt Eden</p>
                <a href="tel:095225111" className="text-brand-teal hover:underline mt-1 inline-block">09 522 5111</a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-brand-dark mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-teal transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Auto Services. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>MTA Assured</span>
            <span>•</span>
            <span>Afterpay Available</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
