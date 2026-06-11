import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Showroom from "./components/Showroom";
import AeroVisualizer from "./components/AeroVisualizer";
import ChatService from "./components/ChatService";
import ContactMarketing from "./components/ContactMarketing";
import { 
  Trophy, 
  Wind, 
  Radio, 
  Handshake, 
  Copyright, 
  ArrowUp,
  Cpu,
  Sparkles
} from "lucide-react";

export default function App() {
  const [selectedCarYear, setSelectedCarYear] = useState<string>("2024");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0B131E] text-slate-100 flex flex-col antialiased scroll-smooth selection:bg-[#E10600] selection:text-white">
      {/* Top sticky Navigation Bar */}
      <Navbar />

      {/* Main Hero Launch Panel */}
      <Hero />

      {/* Primary Layout Chassis Container */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24 w-full">
        
        {/* SECTION 1: DETAILED F1 CAR CAROUSEL & SPECS */}
        <section id="car-showroom" className="scroll-mt-24">
          <div className="space-y-6">
            <Showroom 
              selectedCarYear={selectedCarYear} 
              onSelectCar={setSelectedCarYear} 
            />
          </div>
        </section>

        {/* INTERMEDIATE MOTIVATIONAL BANNER */}
        <section className="relative py-12 rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/5 to-white/10 px-6 text-center shadow-xl">
          <div className="absolute inset-0 bg-[#000000]/20" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-3.5">
            <Trophy className="w-8 h-8 text-[#FFCC00] mx-auto animate-bounce" />
            <h3 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter text-white font-sans">
              "Kemenangan Bukanlah Kebetulan, Ini Masalah Aerodinamika."
            </h3>
            <p className="text-xs md:text-sm text-white/60 font-light italic leading-relaxed">
              Di Oracle Red Bull Racing, kami memahat udara berkecepatan tinggi menjadi downforce grip sirkuit murni. Setiap sirip bodi, lengkungan lantai bodi, dan posisi sidepod dikonfigurasi melalui telemetri jutaan data uji coba sirkuit.
            </p>
          </div>
        </section>

        {/* SECTION 2: INTERACTIVE WIND TUNNEL STREAMLINES */}
        <section id="aero-tunnel" className="scroll-mt-24 space-y-6">
          <div className="text-center md:text-left">
            <span className="bg-[#E10600] text-white px-3 py-1 text-[10px] font-black uppercase tracking-tighter italic inline-flex items-center gap-1.5">
              <Wind className="w-3.5 h-3.5 text-[#FFCC00]" />
              Aerodynamics Fluid Dynamics Laboratory
            </span>
            <h2 className="text-2xl md:text-4xl font-black italic uppercase tracking-tighter text-white mt-3">
              Simulasi Hambatan Angin Interaktif
            </h2>
            <p className="text-sm text-white/60 max-w-3xl mt-2 font-light italic pb-2">
              Eksperimen langsung sirkulasi laminar di atas sasis mobil formula satu <strong className="text-[#FFCC00] font-extrabold font-sans">Red Bull {selectedCarYear}</strong> pilihan Anda. Aktifkan aliran udara kencang, atur DRS sayap belakang untuk mengurangi koefisien drag, dan saksikan penyebaran gesekan udara secara real-time.
            </p>
          </div>

          <AeroVisualizer carYear={selectedCarYear} />
        </section>

        {/* SECTION 3: TWO-COLUMN CONSOLE: AI RACE RADIO & PARTNERSHIP BOOKING */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch animate-fade-in">
          
          {/* Column Left: AI Pit Radio (Finer Chat UI) */}
          <div id="chatbot" className="lg:col-span-6 scroll-mt-24 flex flex-col justify-between h-full">
            <div className="mb-4 text-center lg:text-left">
              <span className="bg-white/5 border border-white/10 text-[#FFCC00] px-3 py-1 text-[10px] font-mono font-black uppercase tracking-widest inline-flex items-center gap-1.5 rounded-full">
                <Radio className="w-3.5 h-3.5 text-[#E10600] animate-pulse" />
                ORACLE RADIO TELEMETRY SYSTEM
              </span>
              <h2 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter text-white mt-3">
                Pitbox Radio Chat Service
              </h2>
              <p className="text-xs text-white/50 mt-1.5 leading-relaxed font-light italic">
                Tanyakan skema teknis suku cadang mobil Red Bull, performa balap, sejarah DRS, atau paket sirkuit eksklusif langsung ke pitbox.
              </p>
            </div>
            <ChatService />
          </div>

          {/* Column Right: VIP Marketing Partnership Booking Form */}
          <div id="vip-marketing" className="lg:col-span-6 scroll-mt-24 flex flex-col justify-between h-full">
            <div className="mb-4 text-center lg:text-left">
              <span className="bg-[#E10600] text-white px-3 py-1 text-[10px] font-black uppercase tracking-tighter italic inline-flex items-center gap-1.5">
                <Handshake className="w-3.5 h-3.5 text-[#FFCC00]" />
                VIP EXCLUSIVE RESERVATION
              </span>
              <h2 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter text-white mt-3">
                Kemitraan Komersial & Hospitality
              </h2>
              <p className="text-xs text-white/50 mt-1.5 leading-relaxed font-light italic">
                Amankan tiket Paddock Club VIP Pass Anda, hubungi tim pemasaran sponsor komersial Red Bull untuk meluncurkan keterlibatan merek global.
              </p>
            </div>
            <ContactMarketing />
          </div>

        </section>

      </main>

      {/* Decorative Technical Status Footer / Navigation anchors */}
      <footer className="bg-[#0B131E] border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8 mt-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-white/40 font-mono tracking-wider">
          
          {/* Copyright description */}
          <div className="flex flex-col md:flex-row items-center gap-2.5 text-center md:text-left font-sans">
            <div className="w-7 h-7 rounded bg-[#E10600] flex items-center justify-center text-white shadow-md shadow-[#E10600]/20">
              <Cpu className="w-4 h-4 animate-spin text-[#FFCC00]" />
            </div>
            <div>
              <p className="text-white font-black uppercase text-[11px] tracking-widest italic">Oracle Red Bull Racing Showroom Portal</p>
              <p className="flex items-center gap-1 justify-center md:justify-start mt-0.5 text-[10px] text-white/50 font-light italic">
                <Copyright className="w-3 h-3 text-[#FFCC00]" /> 2026. Dikembangkan untuk simulasi interaktif sirkuit F1 GP Indonesia.
              </p>
            </div>
          </div>

          {/* Core tech stack metrics */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="text-right font-mono">
              <span className="text-white/30 block text-[9px] uppercase">Telemetry Latency Rate</span>
              <span className="text-green-500 font-bold font-sans">12ms (Telemetry OK)</span>
            </div>
            <div className="text-right border-l border-white/10 pl-6 font-mono">
              <span className="text-white/30 block text-[9px] uppercase">AI Render Motor</span>
              <span className="text-[#FFCC00] font-bold font-sans">Gemini 3.5 Flash API</span>
            </div>
          </div>

          {/* Scroll to top button */}
          <button
            onClick={scrollToTop}
            className="px-5 py-2.5 bg-white text-black hover:bg-[#FFCC00] hover:text-black transition-colors cursor-pointer flex items-center gap-1.5 font-black uppercase tracking-wider text-[9px] rounded-sm shadow-md"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#E10600]" />
            Kembali ke atas
          </button>

        </div>
      </footer>
    </div>
  );
}
