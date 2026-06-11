import React, { useState } from "react";
import { Menu, X, Radio, ChevronRight, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Car Showroom", href: "#car-showroom" },
    { label: "Wind Tunnel Aero", href: "#aero-tunnel" },
    { label: "Radio Pitbox Chat", href: "#chatbot" },
    { label: "VIP Kemitraan", href: "#vip-marketing" },
  ];

  const handleMenuClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0B131E]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section with Charging Bull SVG */}
          <div className="flex items-center gap-3 select-none">
            {/* Custom Charging Bull / Yellow Sun emblem in tiny vector */}
            <div className="w-10 h-10 bg-[#E10600] rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(225,6,0,0.3)]">
              <div className="w-7 h-3 bg-[#FFCC00] rounded-full rotate-12"></div>
            </div>
            
            <div className="leading-none">
              <span className="block font-black text-xl tracking-tighter uppercase italic text-white">ORACLE RED BULL</span>
              <span className="block text-[10px] uppercase tracking-[0.25em] font-bold text-white/60">Racing Showroom</span>
            </div>
          </div>

          {/* Navigation Links - Desktop and Larger */}
          <div className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-widest font-bold">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleMenuClick(item.href)}
                className="text-white/70 hover:text-[#FFCC00] hover:border-b-[#FFCC00] border-b-2 border-transparent pb-1 transition-all cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right side CTA or indicators */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => handleMenuClick("#vip-marketing")}
              className="px-5 py-2 bg-white text-black text-[10px] font-black uppercase tracking-wider rounded-sm hover:bg-[#FFCC00] transition-colors"
            >
              Request Private View
            </button>
          </div>

          {/* Hamburger Menu - Mobile and Tablets */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900 transition-colors focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown Panel */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-[#0B131E] border-b border-white/10 ${
          isOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2.5">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleMenuClick(item.href)}
              className="w-full text-left py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white/70 hover:text-[#FFCC00] hover:bg-white/5 transition-all flex items-center justify-between"
            >
              <span>{item.label}</span>
              <ChevronRight className="w-4 h-4 text-[#E10600]" />
            </button>
          ))}
          
          <div className="px-4 pt-4">
            <button 
              onClick={() => handleMenuClick("#vip-marketing")}
              className="w-full py-2.5 bg-white text-black text-center text-[10px] font-black uppercase tracking-wider rounded-sm hover:bg-[#FFCC00] transition-colors"
            >
              Request Private View
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
