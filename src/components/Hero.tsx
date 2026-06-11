import React from "react";
import { motion } from "motion/react";
import { Gauge, Zap, ChevronDown, Award, Globe, Fuel } from "lucide-react";

export default function Hero() {
  const stats = [
    { value: "6x", label: "Constructors' Titles", icon: Award, color: "text-[#E10600]" },
    { value: "7x", label: "Drivers' World Championships", icon: Zap, color: "text-[#FFCC00]" },
    { value: "120+", label: "Grand Prix Race Victories", icon: Fuel, color: "text-blue-400" },
    { value: "270+", label: "Podium Standings", icon: Globe, color: "text-green-400" },
  ];

  const handleScrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#0B131E] py-20 px-4 md:px-0 mt-20">
      {/* Decorative Vector Streamlines in the Background */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100,200 Q200,100 500,400 T1200,100 T1800,500" fill="none" stroke="rgba(225, 6, 0, 0.4)" strokeWidth="3" />
          <path d="M-100,450 Q300,250 800,600 T1400,200 T1800,800" fill="none" stroke="rgba(255, 204, 0, 0.3)" strokeWidth="2.5" />
          <path d="M-100,50 Q400,150 900,300 T1300,500 T1800,200" fill="none" stroke="rgba(59, 130, 246, 0.35)" strokeWidth="2" strokeDasharray="10 10" />
        </svg>
      </div>

      {/* Massive charging bull watermark overlay behind main center cards */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl opacity-[0.03] select-none pointer-events-none z-0">
        <svg viewBox="0 0 100 100" className="w-full h-auto">
          <circle cx="50" cy="50" r="45" fill="#FFCC00" />
          <path d="M10,55 C20,48 30,42 45,42 C55,42 62,46 70,40 C78,34 82,25 90,32 C98,39 92,50 82,52 C72,54 65,49 55,56 C45,63 35,65 20,64 Z" fill="#E10600" />
        </svg>
      </div>

      {/* Hero center wrapper */}
      <div className="relative z-10 max-w-6xl mx-auto text-center space-y-10 px-4">
        
        {/* Animated Speed Tag */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono font-black tracking-widest text-[#FFCC00] uppercase">
          <span className="w-2 h-2 rounded-full bg-[#E10600] animate-ping" />
          <span>GARASI RED BULL INDONESIA: ONLINE PORTAL</span>
        </div>

        {/* Master Heading */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <div className="mb-2">
            <span className="bg-[#E10600] text-white px-3 py-1 my-2 text-[10px] font-black uppercase tracking-tighter italic">CHAMPIONSHIP LEADER</span>
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black italic uppercase leading-none tracking-tighter text-white">
            Precision <br />
            <span className="text-[#FFCC00]">Engineered</span>
          </h1>
          <p className="text-sm md:text-lg text-white/60 max-w-2xl mx-auto font-light italic leading-relaxed pt-2">
            Masuki laboratorium sirkuit virtual Oracle Red Bull Racing. Saksikan detail jet darat tercepat di dunia, uji coba aliran angin aerodinamika nyata, dan jalin kolaborasi kemitraan eksklusif bersama tim kami.
          </p>
        </div>

        {/* Active Speed telemetry indicators */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-5 max-w-xl mx-auto relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#FFCC00] to-[#E10600]" />
          <div className="flex justify-between items-center text-xs font-mono mb-2">
            <span className="text-white/60 flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px]">
              <Gauge className="w-4 h-4 text-[#FFCC00] animate-spin" /> Live Telemetry Engine Load
            </span>
            <span className="text-[#FFCC00] font-black italic text-sm">14,800 RPM</span>
          </div>
          <div className="w-full h-2 bg-black/45 rounded-full overflow-hidden flex p-0.5 border border-white/5">
            <div className="h-full bg-gradient-to-r from-[#FFCC00] to-[#E10600] animate-[pulse_1.5s_infinite] rounded-full" style={{ width: "88%" }} />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-6 max-w-lg mx-auto pt-4">
          <button
            onClick={() => handleScrollToSection("#car-showroom")}
            className="px-8 py-4 bg-[#E10600] text-white font-black italic uppercase text-xs tracking-widest skew-x-[-12deg] hover:brightness-110 transition-all shadow-[0_0_20px_rgba(225,6,0,0.3)] cursor-pointer"
          >
            <div className="skew-x-[12deg] flex items-center justify-center gap-2">JELAJAHI SHOWROOM</div>
          </button>
          <button
            onClick={() => handleScrollToSection("#aero-tunnel")}
            className="px-8 py-4 border border-white/20 text-white font-black italic uppercase text-xs tracking-widest skew-x-[-12deg] hover:bg-white/10 transition-all cursor-pointer"
          >
            <div className="skew-x-[12deg] flex items-center justify-center gap-2 font-black uppercase text-xs">WIND TUNNEL SIMULATOR</div>
          </button>
        </div>

        {/* Dynamic World Statistics Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-10 border-t border-white/10">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 rounded-xl text-center space-y-1.5 transition-all hover:border-[#FFCC00]/40"
            >
              <stat.icon className={`w-6 h-6 mx-auto ${stat.color}`} />
              <div className="text-2xl md:text-3.5xl font-black italic text-white">{stat.value}</div>
              <div className="text-[10px] text-white/40 font-mono uppercase tracking-widest leading-tight">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Animated Chevron Indicator */}
        <div className="pt-6 animate-bounce">
          <button
            onClick={() => handleScrollToSection("#car-showroom")}
            className="p-2 rounded-full border border-white/10 bg-white/5 text-slate-400 hover:text-white"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
}
