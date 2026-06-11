import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { RED_BULL_CARS } from "../data/cars";
import { F1Car } from "../types";
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Settings, 
  Zap, 
  ShieldAlert, 
  Award, 
  Gauge, 
  Volume2,
  Sliders,
  Sparkles
} from "lucide-react";

interface ShowroomProps {
  onSelectCar: (carYear: string) => void;
  selectedCarYear: string;
}

export default function Showroom({ onSelectCar, selectedCarYear }: ShowroomProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedTab, setSelectedTab] = useState<"specs" | "telemetry" | "tech">("specs");
  const [isPlayingSound, setIsPlayingSound] = useState<boolean>(false);
  const [revLevel, setRevLevel] = useState<string>("idle"); // idle, revving, shift, decel

  const currentCar: F1Car = RED_BULL_CARS[currentIndex];

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % RED_BULL_CARS.length;
    setCurrentIndex(nextIdx);
    onSelectCar(RED_BULL_CARS[nextIdx].year);
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + RED_BULL_CARS.length) % RED_BULL_CARS.length;
    setCurrentIndex(prevIdx);
    onSelectCar(RED_BULL_CARS[prevIdx].year);
  };

  const selectCarDirectly = (idx: number) => {
    setCurrentIndex(idx);
    onSelectCar(RED_BULL_CARS[idx].year);
  };

  // F1 Engine Sound Synthesizer using Web Audio API
  const playEngineSound = () => {
    if (isPlayingSound) return;
    setIsPlayingSound(true);
    setRevLevel("Rev up");

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) {
        setIsPlayingSound(false);
        return;
      }
      
      const audioCtx = new AudioContextClass();
      
      // We will model the throaty roaring V6 hybrid of Honda with multiple saw wave harmonics
      const mainOsc = audioCtx.createOscillator();
      const subOsc = audioCtx.createOscillator();
      const noiseNode = audioCtx.createGain(); // add subtle wind turbine/turbo whistle 
      const gainNode = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      mainOsc.type = "sawtooth";
      subOsc.type = "triangle";

      // Base pitches
      const baseFreq = 95; // Low rich idle rumble
      mainOsc.frequency.setValueAtTime(baseFreq, audioCtx.currentTime);
      subOsc.frequency.setValueAtTime(baseFreq * 0.5, audioCtx.currentTime);

      // RED BULL POWER UNIT REV CHOREOGRAPHY
      // 0.0s - 0.4s: Low idle vibration
      // 0.4s - 1.5s: Extreme acceleration up to peak RPM
      // 1.5s - 1.8s: Quick throttle release & gear shifts pitch drop
      // 1.8s - 3.2s: Rev peak screaming limit
      // 3.2s - 4.2s: Deceleration back down with exhaust pops
      
      // Revving main frequency curves
      mainOsc.frequency.linearRampToValueAtTime(baseFreq, audioCtx.currentTime + 0.4);
      mainOsc.frequency.exponentialRampToValueAtTime(1100, audioCtx.currentTime + 1.5);
      
      // Simulate Gear Shift 1
      mainOsc.frequency.setValueAtTime(680, audioCtx.currentTime + 1.52);
      mainOsc.frequency.exponentialRampToValueAtTime(1450, audioCtx.currentTime + 2.5);
      
      // Over-rev limit squeal
      mainOsc.frequency.linearRampToValueAtTime(1200, audioCtx.currentTime + 2.8);
      mainOsc.frequency.exponentialRampToValueAtTime(1550, audioCtx.currentTime + 3.2);
      
      // Decline/Throttle release
      mainOsc.frequency.exponentialRampToValueAtTime(baseFreq, audioCtx.currentTime + 4.2);

      // Sub-harmonic oscillator matches main frequency with minor divergence for throatiness
      subOsc.frequency.linearRampToValueAtTime(baseFreq * 0.5, audioCtx.currentTime + 0.4);
      subOsc.frequency.exponentialRampToValueAtTime(550, audioCtx.currentTime + 1.5);
      subOsc.frequency.setValueAtTime(340, audioCtx.currentTime + 1.52);
      subOsc.frequency.exponentialRampToValueAtTime(725, audioCtx.currentTime + 2.5);
      subOsc.frequency.exponentialRampToValueAtTime(75, audioCtx.currentTime + 4.2);

      // Amplitude Envelope (Master volume)
      gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.35, audioCtx.currentTime + 0.3); // idle volume
      
      // Rev roar increases intensity & exhaust pressure
      gainNode.gain.linearRampToValueAtTime(0.65, audioCtx.currentTime + 1.4);
      
      // Shift volume dip
      gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime + 1.5);
      gainNode.gain.linearRampToValueAtTime(0.70, audioCtx.currentTime + 2.8);
      
      // Decel decline volume to zero
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 4.3);

      // High-tech peaking filter to boost engine exhaust scream harmonics around 1.3kHz - 3.5kHz
      filter.type = "peaking";
      filter.frequency.setValueAtTime(350, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(2200, audioCtx.currentTime + 1.5);
      filter.Q.setValueAtTime(3.5, audioCtx.currentTime);

      // Connect wires
      mainOsc.connect(filter);
      subOsc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      // Timing notifications on interface helper
      setTimeout(() => setRevLevel("Gear Shift 1"), 1500);
      setTimeout(() => setRevLevel("Engine Screaming (15,000 RPM)"), 2500);
      setTimeout(() => setRevLevel("Throttle Release"), 3200);

      // Start synths
      mainOsc.start();
      subOsc.start();

      mainOsc.stop(audioCtx.currentTime + 4.3);
      subOsc.stop(audioCtx.currentTime + 4.3);

      setTimeout(() => {
        setIsPlayingSound(false);
        setRevLevel("idle");
        audioCtx.close();
      }, 4500);

    } catch (e) {
      console.error("Web Audio Synthesizer error", e);
      setIsPlayingSound(false);
      setRevLevel("idle");
    }
  };

  return (
    <div className="space-y-8" id="car-showroom">
      {/* SECTION TABS FOR NAV */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6">
        <div>
          <span className="bg-[#E10600] text-white px-3 py-1 text-[10px] font-black uppercase tracking-tighter italic inline-flex items-center gap-1.5 justify-center">
            <Sparkles className="w-3.5 h-3.5 text-[#FFCC00]" />
            Red Bull Racing Showroom
          </span>
          <h2 className="text-2xl md:text-4xl font-black italic uppercase tracking-tighter text-white mt-2 text-center lg:text-left">
            Galeri Jet Darat Formula 1
          </h2>
        </div>
        
        {/* Rapid Selector Bullets */}
        <div className="flex flex-wrap justify-center items-center gap-2 bg-white/5 border border-white/10 px-2 md:px-3 py-2 rounded-xl self-center">
          {RED_BULL_CARS.map((car, idx) => (
            <button
              key={car.id}
              onClick={() => selectCarDirectly(idx)}
              className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                currentIndex === idx
                  ? "bg-[#E10600] text-white scale-105 shadow-md shadow-[#E10600]/25"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {car.year}
            </button>
          ))}
        </div>
      </div>

      {/* CAROUSEL ZONE */}
      <div className="relative bg-[#0c1624] border border-white/10 rounded-xl overflow-hidden shadow-2xl p-6 md:p-10">
        {/* Tech background graphic */}
        <div className="absolute top-1/2 left-12 -translate-y-1/2 select-none opacity-[0.04] font-black text-[12vw] text-white italic">
          {currentCar.year}
        </div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT CHASSIS VISUAL PROFILE & PRESETS */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-center space-y-6">
            
            {/* Nav Arrows */}
            <div className="flex justify-between items-center bg-white/5 border border-white/10 p-3 rounded-xl w-full">
              <button 
                onClick={handlePrev} 
                className="p-2 border border-white/10 rounded-lg hover:bg-white/10 transition-colors text-slate-300"
              >
                <ChevronLeft className="w-5 h-5 text-[#FFCC00]" />
              </button>
              <div className="text-center">
                <span className="text-[10px] text-white/40 font-mono uppercase tracking-widest block">MASTERPIECE</span>
                <span className="text-base font-black italic text-white tracking-tighter uppercase">{currentCar.year} SEASON</span>
              </div>
              <button 
                onClick={handleNext} 
                className="p-2 border border-white/10 rounded-lg hover:bg-white/10 transition-colors text-slate-300"
              >
                <ChevronRight className="w-5 h-5 text-[#FFCC00]" />
              </button>
            </div>

            {/* Car Name & Header info */}
            <div className="space-y-2">
              <span className="text-[10px] font-black tracking-widest text-[#FFCC00] uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-sm inline-block">
                {currentCar.driverName.split(" / ")[0]} Edition
              </span>
              <h1 className="text-3xl md:text-5xl font-black italic uppercase leading-none tracking-tighter text-white">
                {currentCar.name}
              </h1>
              <p className="text-[#E10600] font-sans font-semibold text-sm tracking-wide italic">
                "{currentCar.tagline}"
              </p>
              <p className="text-white/60 text-sm leading-relaxed pt-2 font-light italic">
                {currentCar.description}
              </p>
            </div>

            {/* Simulated interactive engine roar segment */}
            <div className="bg-gradient-to-br from-[#E10600]/10 to-white/5 border border-white/10 rounded-xl p-5 space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-[#FFCC00]" />
                  <span className="text-xs font-mono text-white/80 font-bold uppercase tracking-wider">Engine Sound Simulator</span>
                </div>
                {isPlayingSound && (
                  <span className="text-[10px] text-[#FFCC00] animate-pulse font-mono tracking-widest uppercase">
                    💥 {revLevel}
                  </span>
                )}
              </div>
              
              <button
                onClick={playEngineSound}
                disabled={isPlayingSound}
                className={`w-full py-4 text-xs font-black italic uppercase tracking-widest skew-x-[-12deg] transition-all cursor-pointer ${
                  isPlayingSound
                    ? "bg-white/10 text-white/50 border border-white/10"
                    : "bg-[#E10600] text-white hover:brightness-110 shadow-[0_0_20px_rgba(225,6,0,0.3)]"
                }`}
              >
                <div className="skew-x-[12deg] flex items-center justify-center gap-3">
                  <Play className={`w-4 h-4 ${isPlayingSound ? 'animate-ping' : ''}`} />
                  {isPlayingSound ? "REV UNIT ACTIVE..." : "REV HONDA V6 TURBO HYBRID"}
                </div>
              </button>
              
              <p className="text-[10px] text-white/40 font-mono text-center font-light">
                *Synthesized live in browser with real-time Web Audio oscillators to mimic high rev limits.
              </p>
            </div>

          </div>

          {/* CENTRE GRAPHIC: HERO DECORATIVE BULB CHASSIS (SVG Articulated vector representation) */}
          <div className="col-span-1 lg:col-span-7 flex flex-col space-y-6">
            
            {/* Vector Illustration mimicking official redbull CAD schematics */}
            <div className="relative w-full h-48 md:h-64 bg-black/40 rounded-xl border border-white/10 overflow-hidden flex items-center justify-center p-4">
              
              {/* Telemetry sweep scanline overlay */}
              <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-blue-500/20 to-transparent border-r border-blue-500/50 animate-pulse transition-all" style={{
                animationDuration: "4s",
                animationIterationCount: "infinite"
              }} />

              {/* F1 Outline Canvas Schematic */}
              <svg viewBox="0 0 600 220" className="w-full max-h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                <defs>
                  <linearGradient id="aeroColor" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#E10600" />
                    <stop offset="50%" stopColor="#FFCC00" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
                
                {/* Background telemetry axes */}
                <line x1="30" y1="20" x2="30" y2="200" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="4" />
                <line x1="30" y1="200" x2="580" y2="200" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="4" />
                <line x1="160" y1="20" x2="160" y2="200" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="4" />
                <line x1="380" y1="20" x2="380" y2="200" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="4" />

                {/* SVG Car wireframe */}
                <path
                  d="M10,180 L50,175 L60,158 L82,158 L90,176 L150,162 L210,148 L250,110 L285,93 L330,93 L440,136 L515,136 L518,78 L560,78 L560,115 L518,115 L515,175 L565,180 Z"
                  fill="rgba(11, 19, 30, 0.5)"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="2"
                />

                {/* DRS active wing indicator line */}
                {selectedTab === "tech" && (
                  <path d="M518,78 L560,78" stroke="#FFCC00" strokeWidth="3" strokeDasharray="4" className="animate-pulse" />
                )}

                {/* Aerodynamic windflow streamlines overlay */}
                <path
                  d="M 20,90 Q 140,80 200,110 T 350,70 T 520,70 T 580,200"
                  fill="none"
                  stroke="url(#aeroColor)"
                  strokeWidth="2.5"
                  strokeDasharray="8 5"
                  className="animate-[dash_10s_linear_infinite]"
                  style={{
                    strokeDashoffset: isPlayingSound ? -180 : 0,
                    transition: "stroke-dashoffset 2s ease"
                  }}
                />
                <path
                  d="M 20,130 Q 150,120 180,140 T 320,100 T 500,100 T 580,150"
                  fill="none"
                  stroke="#FFCC00"
                  strokeWidth="1.5"
                  className="opacity-30"
                />
                
                {/* Wheels */}
                <circle cx="135" cy="192" r="38" fill="#0B131E" stroke="rgba(255,255,255,0.15)" strokeWidth="2.5" />
                <circle cx="135" cy="192" r="22" fill="none" stroke="#E10600" strokeWidth="2" />
                <circle cx="135" cy="192" r="6" fill="#FFCC00" />

                <circle cx="465" cy="192" r="42" fill="#0B131E" stroke="rgba(255,255,255,0.15)" strokeWidth="2.5" />
                <circle cx="465" cy="192" r="25" fill="none" stroke="#E10600" strokeWidth="2" />
                <circle cx="465" cy="192" r="7" fill="#FFCC00" />

                {/* Driver safety helmet outline */}
                <circle cx="280" cy="115" r="12" fill="#FFCC00" />
                <path d="M280,115 L292,118 L288,127 L276,124 Z" fill="#E10600" />
                
                {/* Tech specifications markers */}
                <circle cx="82" cy="158" r="4" fill="#E10600" className="animate-ping" />
                <circle cx="285" cy="93" r="4" fill="#FFCC00" className="animate-ping" />
                <circle cx="530" cy="78" r="4" fill="#3b82f6" className="animate-ping" />
              </svg>

              {/* Schematic HUD Legend */}
              <div className="absolute top-3 left-4 flex flex-wrap gap-x-3 gap-y-1 text-[10px] font-mono text-white/50">
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#E10600]" />Front Wing G-Force</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#FFCC00]" />Intake Halo</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-blue-500" />DRS Flap</span>
              </div>
            </div>

            {/* TAB SELECTOR CONSOLE */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-1.5">
              <div className="grid grid-cols-3 gap-1">
                {[
                  { id: "specs", label: "Specs Overview" },
                  { id: "telemetry", label: "Live Telemetry" },
                  { id: "tech", label: "Innovation Tech" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedTab(tab.id as any)}
                    className={`py-2 px-3 rounded-lg text-center text-xs font-black uppercase tracking-wider transition-all font-sans cursor-pointer ${
                      selectedTab === tab.id
                        ? "bg-white text-black shadow-sm transform scale-[1.02]"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* TAB INTERACTIVE DISPLAY PANELS */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 min-h-[170px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {selectedTab === "specs" && (
                  <motion.div
                    key="specs"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm font-semibold text-slate-100"
                  >
                    <div className="space-y-2 border-b border-white/10 pb-2 md:border-b-0 md:pb-0">
                      <div className="flex justify-between border-b border-white/10 py-1.5">
                        <span className="font-mono text-white/40 uppercase">Power Unit:</span>
                        <span className="text-right text-slate-200">{currentCar.engine}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 py-1.5">
                        <span className="font-mono text-white/40 uppercase">Horsepower:</span>
                        <span className="text-[#FFCC00] font-black italic">{currentCar.horsepower} HP</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span className="font-mono text-white/40 uppercase">Bobot Berat:</span>
                        <span className="text-slate-200">{currentCar.weight} KG (Minimum)</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between border-b border-white/10 py-1.5">
                        <span className="font-mono text-white/40 uppercase">Top Speed:</span>
                        <span className="text-[#FFCC00] font-black italic">{currentCar.topSpeed} KM/H</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 py-1.5">
                        <span className="font-mono text-white/40 uppercase">Chassis Mono:</span>
                        <span className="text-right text-slate-200 truncate max-w-[160px]">{currentCar.chassis}</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span className="font-mono text-white/40 uppercase">Aero Efficiency:</span>
                        <span className="text-[#E10600] font-black italic">{currentCar.aeroEfficiency}%</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {selectedTab === "telemetry" && (
                  <motion.div
                    key="telemetry"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="space-y-3"
                  >
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-white/40">Curve Downforce vs Speed (Digital Sensor output)</span>
                      <span className="text-[#E10600] flex items-center gap-1 font-bold">
                        <div className="w-2 h-2 rounded-full bg-[#E10600] animate-ping" /> Live Telemetry
                      </span>
                    </div>
                    
                    {/* SVG Speedometer/Downforce Line Chart */}
                    <div className="w-full h-24 bg-black/40 rounded-xl relative p-2 border border-white/10 flex items-end">
                      <svg viewBox="0 0 400 80" className="w-full h-full">
                        {/* Grid Lines */}
                        <line x1="0" y1="20" x2="400" y2="20" stroke="rgba(255,255,255,0.04)" />
                        <line x1="0" y1="40" x2="400" y2="40" stroke="rgba(255,255,255,0.04)" />
                        <line x1="0" y1="60" x2="400" y2="60" stroke="rgba(255,255,255,0.04)" />

                        {/* Speed Curve (Yellow) */}
                        <path
                          d="M10,75 L80,68 L160,52 L260,30 L390,10"
                          fill="none"
                          stroke="#FFCC00"
                          strokeWidth="2.5"
                        />
                        {/* Downforce Curve (Red) */}
                        <path
                          d="M10,78 L80,72 L160,58 L260,32 L390,8"
                          fill="none"
                          stroke="#E10600"
                          strokeWidth="2.5"
                          strokeDasharray="4 2"
                        />

                        {/* Interactive dots representing current telemetryPoints from array */}
                        <circle cx="390" cy="10" r="4.5" fill="#FFCC00" />
                        <circle cx="390" cy="8" r="4.5" fill="#E10600" />
                      </svg>
                    </div>
                    
                    <div className="grid grid-cols-2 text-[10px] font-mono text-white/40 pt-1">
                      <div className="flex items-center gap-1.5">
                        <span className="inline-block w-2.5 h-0.5 bg-[#FFCC00]" />
                        <span>Sumbu Kecepatan Max ({currentCar.topSpeed} km/h)</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="inline-block w-2.5 h-0.5 bg-[#E10600] border-dashed border" />
                        <span>Downforce optimal sirkuit</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {selectedTab === "tech" && (
                  <motion.div
                    key="tech"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold text-slate-100"
                  >
                    <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-1">
                      <span className="font-mono text-[#E10600] uppercase tracking-widest text-[9px] block font-bold">Desain Aero Sidepod</span>
                      <p className="text-slate-200 text-xs font-bold leading-relaxed">{currentCar.sidepodFeature}</p>
                    </div>
                    <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-1">
                      <span className="font-mono text-[#FFCC00] uppercase tracking-widest text-[9px] block font-bold">Arsitektur Pendinginan</span>
                      <p className="text-slate-200 text-xs font-bold leading-relaxed">{currentCar.coolingTech}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>
        
        {/* DYNAMIC TELEMETRY SPECS (Elegant Dark Spec Cards) */}
        <div className="border-t border-white/10 mt-8 pt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 bg-white/5 border-l-4 border-[#FFCC00] rounded-r-lg">
            <div className="text-[10px] uppercase text-white/40 tracking-widest font-mono">AERO EFFICIENCY</div>
            <div className="text-2xl md:text-3.5xl font-black italic text-white flex items-baseline mt-1">
              {currentCar.aeroEfficiency}
              <span className="text-xs text-[#FFCC00] ml-1 uppercase font-bold">% DRAG</span>
            </div>
          </div>

          <div className="p-5 bg-white/5 border-l-4 border-[#E10600] rounded-r-lg">
            <div className="text-[10px] uppercase text-white/40 tracking-widest font-mono">POWER OUTPUT</div>
            <div className="text-2xl md:text-3.5xl font-black italic text-white flex items-baseline mt-1">
              {currentCar.horsepower}
              <span className="text-xs text-[#E10600] ml-1 uppercase font-bold">HP</span>
            </div>
          </div>

          <div className="p-5 bg-white/5 border-l-4 border-blue-500 rounded-r-lg">
            <div className="text-[10px] uppercase text-white/40 tracking-widest font-mono">ACCELERATION</div>
            <div className="text-2xl md:text-3.5xl font-black italic text-white flex items-baseline mt-1">
              {currentCar.acceleration}
              <span className="text-xs text-blue-400 ml-1 uppercase font-bold">SECONDS</span>
            </div>
          </div>

          <div className="p-5 bg-white/5 border-l-4 border-green-500 rounded-r-lg">
            <div className="text-[10px] uppercase text-white/40 tracking-widest font-mono">TOP SPEED</div>
            <div className="text-2xl md:text-3.5xl font-black italic text-white flex items-baseline mt-1">
              {currentCar.topSpeed}
              <span className="text-xs text-green-400 ml-1 uppercase font-bold">KM/H</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
