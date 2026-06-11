import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Wind, Gauge, Activity, Radio, HelpCircle } from "lucide-react";

interface AeroVisualizerProps {
  carYear: string;
}

export default function AeroVisualizer({ carYear }: AeroVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [speed, setSpeed] = useState<number>(280); // in km/h
  const [drsActive, setDrsActive] = useState<boolean>(false);
  const [showFlowViz, setShowFlowViz] = useState<boolean>(false);
  const [turbulence, setTurbulence] = useState<number>(2); // 1 = Low, 2 = Medium, 3 = High
  
  // Stats calculated dynamically based on input variables
  const dragCoefficient = drsActive ? "0.78 Cd" : "1.12 Cd";
  const downforceKg = Math.round((speed * speed * (drsActive ? 1.6 : 2.5)) / 70); 
  const aeroEfficiency = drsActive ? "96%" : "99%";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    // Handle resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    
    window.addEventListener("resize", handleResize);

    // Streamline particles
    interface Particle {
      x: number;
      y: number;
      speed: number;
      size: number;
      opacity: number;
      flowVizStyle: boolean;
      history: { x: number; y: number }[];
    }

    const particles: Particle[] = [];
    const maxParticles = 120;

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(true));
    }

    function createParticle(randomX = false): Particle {
      const startX = randomX ? Math.random() * width : -10;
      return {
        x: startX,
        y: Math.random() * height,
        speed: (speed / 100) * (4 + Math.random() * 2),
        size: 1 + Math.random() * 2,
        opacity: 0.3 + Math.random() * 0.7,
        flowVizStyle: showFlowViz && Math.random() < 0.45,
        history: [],
      };
    }

    // Mathematical piece-wise F1 Car Outer Hull deflection points (relative screen % coordinates)
    const carLeft = 0.25; // 25% of width
    const carLength = 0.55; // 55% of width
    const carCenterY = 0.65; // Floor is at 65% height

    // Bending math based on car geometry
    const getDeflection = (x: number, startY: number): { dy: number; speedMultiplier: number; colorHex: string } => {
      const carStart = width * carLeft;
      const carEnd = width * (carLeft + carLength);
      
      if (x < carStart || x > carEnd) {
        return { dy: 0, speedMultiplier: 1.0, colorHex: "#3b82f6" }; // standard ambient blue
      }

      // Progress along the chassis (0 to 1)
      const progress = (x - carStart) / (width * carLength);
      
      // Calculate how close the stream is to the car's general centerline
      const targetY = height * carCenterY;
      const distanceToHull = Math.abs(startY - targetY);
      
      // Deflection only affects streams near the car body height
      if (distanceToHull > height * 0.28) {
        return { dy: 0, speedMultiplier: 1.0, colorHex: "#3b82f6" };
      }

      const proximityFactor = (1 - distanceToHull / (height * 0.28)); // 0 to 1

      let deflectionAmount = 0;
      let localSpeedMultiplier = 1.0;
      let thermalColor = "rgba(59, 130, 246, 0.8)"; // Ice blue

      // Front splitter / Wing area (0% to 15% of car progress)
      if (progress >= 0 && progress < 0.15) {
        const wingProgress = progress / 0.15;
        deflectionAmount = -22 * Math.sin(wingProgress * Math.PI / 2) * proximityFactor;
        localSpeedMultiplier = 1.15;
        thermalColor = "#cbd5e1"; // flow high speed white
      }
      // Front Wheel / Suspension Area (15% to 35% of progress)
      else if (progress >= 0.15 && progress < 0.35) {
        // High wheel arch obstruction, pushes air up and creates slight pocket of turbulence
        const wheelProgress = (progress - 0.15) / 0.20;
        deflectionAmount = (-22 - 38 * Math.sin(wheelProgress * Math.PI)) * proximityFactor;
        localSpeedMultiplier = 0.85; // drag slows down air slightly
        thermalColor = "rgba(239, 68, 68, 0.95)"; // high friction Red
      }
      // Cockpit / Halo Dome Area (35% to 65% of progress)
      else if (progress >= 0.35 && progress < 0.65) {
        const cockpitProgress = (progress - 0.35) / 0.30;
        // Peak of windshield/halo
        deflectionAmount = (-22 - 55 * Math.sin(cockpitProgress * Math.PI)) * proximityFactor;
        localSpeedMultiplier = 1.35; // high speed slipstream acceleration
        thermalColor = "rgba(234, 179, 8, 0.95)"; // accelerated Yellow
      }
      // Sidepods slope down & engine cover extraction (65% to 85% of progress)
      else if (progress >= 0.65 && progress < 0.85) {
        const rearProgress = (progress - 0.65) / 0.20;
        const peakHeight = -22 - 55; // cockpit release height
        // Aerodynamic drop over engine cover Coke-bottle shape
        deflectionAmount = (peakHeight + (70 * Math.sin(rearProgress * Math.PI / 2))) * proximityFactor;
        localSpeedMultiplier = 1.45; // extreme low pressure suction zone
        thermalColor = "rgba(34, 197, 94, 0.85)"; // laminar smooth flow green
      }
      // Rear Wing / Diffuser Area (85% to 100% of progress)
      else {
        const wingProgress = (progress - 0.85) / 0.15;
        const slopeHeight = -22 - 55 + 75; // release point height
        
        if (drsActive) {
          // Open wing lets stream pass nearly flat with lower deflection and higher speed
          deflectionAmount = (slopeHeight - 12 * wingProgress) * proximityFactor;
          localSpeedMultiplier = 1.60;
          thermalColor = "#fff700"; // high velocity flow viz neon yellow
        } else {
          // High deflection up, creates strong downforce vortex
          deflectionAmount = (slopeHeight - 65 * Math.sin(wingProgress * Math.PI / 2)) * proximityFactor;
          localSpeedMultiplier = 0.90; // high drag
          thermalColor = "rgba(239, 68, 68, 1)"; // heavy drag friction Red
        }
      }

      // Add slight turbulence vibrations
      const time = Date.now() * 0.005;
      const waveNoise = Math.sin(x * 0.08 + time) * (turbulence * 1.5) * proximityFactor;

      return {
        dy: deflectionAmount + waveNoise,
        speedMultiplier: localSpeedMultiplier,
        colorHex: thermalColor,
      };
    };

    // Game loop
    const render = () => {
      // Clear with dark subtle fade trail to look high-tech and let speedlines glowing
      ctx.fillStyle = "rgba(10, 17, 30, 0.18)";
      ctx.fillRect(0, 0, width, height);

      // Draw high-tech wind tunnel backgroundgrid lines
      ctx.strokeStyle = "rgba(59, 130, 246, 0.03)";
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const tX = width * carLeft;
      const tY = height * carCenterY;
      const scale = width * carLength / 600; // auto-fit car chassis dynamically

      // Save context to render Formula 1 Car chassis wireframe profile path
      ctx.save();
      ctx.translate(tX, tY);
      ctx.scale(scale, scale);

      // Draw shadow glow underbody
      ctx.shadowBlur = 20;
      ctx.shadowColor = "rgba(220, 38, 38, 0.4)"; // Red bull red floor glow
      ctx.fillStyle = "rgba(220, 38, 38, 0.1)";
      ctx.fillRect(80, -2, 450, 5);
      ctx.shadowBlur = 0; // reset

      // F1 Chassis silhouette path
      ctx.lineWidth = 3;
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
      ctx.fillStyle = "rgba(15, 23, 42, 0.95)"; // deep interior

      ctx.beginPath();
      // Start at front splitter (x: 0, y: 0)
      ctx.moveTo(10, 0);
      ctx.lineTo(50, -5); // Front wing edge
      ctx.lineTo(60, -22); // Front wing flap
      ctx.lineTo(82, -22);
      ctx.lineTo(90, -4); // Nose cone start
      ctx.lineTo(150, -18); // Nose cone sweep
      ctx.lineTo(210, -32); // Front chassis gradient
      ctx.lineTo(250, -68); // Cockpit slope
      ctx.lineTo(285, -85); // Halo / Max helmet top
      ctx.lineTo(330, -85); // Airbox intake top
      ctx.lineTo(440, -42); // Engine cover decline
      ctx.lineTo(515, -42); // Exhaust pipe release
      
      // Rear Wing profile
      if (drsActive) {
        ctx.lineTo(518, -100); // Wing pillar
        ctx.lineTo(555, -100); // DR Wing open (flat)
        ctx.lineTo(555, -92);
        ctx.lineTo(518, -92);
      } else {
        ctx.lineTo(518, -115); // High Wing profile
        ctx.lineTo(560, -115); // Top closed wing flap
        ctx.lineTo(560, -85);
        ctx.lineTo(518, -85);
      }

      ctx.lineTo(515, -5); // Rear beam diffuser element
      ctx.lineTo(565, 0);  // Diffuser floor release
      ctx.lineTo(10, 0);   // Close back to splitter

      ctx.fill();
      ctx.stroke();

      // Draw aggressive Red Bull design aesthetics (yellow nose, red lines)
      ctx.strokeStyle = "#eab308"; // Gold nose accent
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(60, -10);
      ctx.lineTo(130, -16);
      ctx.stroke();

      ctx.strokeStyle = "#ef4444"; // Red Bull red striping down side
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(220, -36);
      ctx.bezierCurveTo(280, -40, 360, -30, 430, -20);
      ctx.stroke();

      // Red Bull Yellow / Sun emblem on tail engine cover
      ctx.fillStyle = "#eab308";
      ctx.beginPath();
      ctx.arc(380, -38, 14, 0, Math.PI * 2);
      ctx.fill();

      // Draw high-fidelity F1 Racing Tires (Front & Rear)
      ctx.fillStyle = "#090d16";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
      ctx.lineWidth = 1;

      // Front tire
      ctx.beginPath();
      ctx.arc(135, 12, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Tyre inner hub compound coloring (Red Bull yellow soft tire rings)
      ctx.strokeStyle = "#ef4444"; // optional Soft Red tyre ring
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(135, 12, 22, 0, Math.PI * 2);
      ctx.stroke();

      // Rear tire
      ctx.fillStyle = "#090d16";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(465, 12, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#ef4444"; // Red soft tyre ring
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(465, 12, 25, 0, Math.PI * 2);
      ctx.stroke();

      // Restore translate context
      ctx.restore();

      // Live Telemetry stream particle update
      particles.forEach((p) => {
        // Find current deflection parameters for this point
        const { dy, speedMultiplier, colorHex } = getDeflection(p.x, p.y + dyOffsetForParticle(p.y));

        // Save trace trail history
        p.history.push({ x: p.x, y: p.y + dy });
        if (p.history.length > 10) {
          p.history.shift();
        }

        // Move particle forward based on user inputs
        p.x += p.speed * speedMultiplier;

        // Draw flowing particle paths as glowing speedlines
        if (p.history.length > 2) {
          ctx.beginPath();
          ctx.moveTo(p.history[0].x, p.history[0].y);
          for (let k = 1; k < p.history.length; k++) {
            ctx.lineTo(p.history[k].x, p.history[k].y);
          }
          
          if (showFlowViz && p.flowVizStyle) {
            // Neon Green/Yellow Flow-Viz Paint effect trails sticking on the body boundaries
            ctx.strokeStyle = "rgba(57, 255, 20, 0.75)"; // Chemical Neon green flow-viz lines
            ctx.lineWidth = p.size * 1.5;
          } else {
            ctx.strokeStyle = colorHex;
            ctx.lineWidth = p.size;
          }
          ctx.stroke();
        }

        // If particle goes off right edge, recycle back to left
        if (p.x > width + 20) {
          const index = particles.indexOf(p);
          particles[index] = createParticle(false);
          // Maintain y index to avoid cluster resets
          particles[index].y = Math.random() * height;
        }
      });

      // Special helper to anchor specific height streams
      function dyOffsetForParticle(y: number): number {
        // returns dynamic offsets
        return 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [speed, drsActive, showFlowViz, turbulence]);

  return (
    <div className="w-full bg-[#0c1624] border border-white/10 rounded-xl overflow-hidden shadow-2xl relative">
      {/* Decorative cybernetic grid styling */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#E10600] to-[#FFCC00]" />
      
      {/* Terminal Header */}
      <div className="px-6 py-4 border-b border-white/10 bg-black/40 flex flex-wrap justify-between items-center gap-3">
        <div className="flex items-center gap-3">
          <Activity className="w-5 h-5 text-[#E10600] animate-pulse" />
          <div>
            <h3 className="text-sm font-black italic tracking-tighter uppercase text-white flex items-center gap-2">
              <span>Oracle Red Bull Racing Wind Tunnel Simulator</span>
              <span className="text-[10px] bg-[#E10600]/20 text-[#E10600] border border-[#E10600]/30 px-2 py-0.5 font-black uppercase tracking-tighter italic animate-pulse">
                Dynamic Telemetry
              </span>
            </h3>
            <p className="text-[11px] text-white/50 font-mono">MODEL CHASSIS DESIGN: RED BULL {carYear.toUpperCase()}</p>
          </div>
        </div>
        
        {/* Status Indicators */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-1.5 text-white/85">
            <Radio className="w-3.5 h-3.5 animate-bounce text-[#E10600]" />
            <span>DRS: <strong className={drsActive ? "text-green-400 font-bold" : "text-[#E10600] font-bold"}>{drsActive ? "OPEN (ACTIVE)" : "CLOSED"}</strong></span>
          </div>
          <div className="flex items-center gap-1.5 text-white/50">
            <span>Airflow: <strong className="text-white">Laminar</strong></span>
          </div>
        </div>
      </div>

      {/* Primary Simulator Canvas Container */}
      <div className="relative h-auto min-h-[260px] md:h-80 w-full bg-[#0B131E] p-1 flex flex-col justify-between md:block pb-4 md:pb-1">
        <canvas ref={canvasRef} className="w-full h-64 md:h-full block shrink-0" />
        
        {/* Overlay Telemetry HUD stats (Exclusive Red Bull design HUD) */}
        <div className="relative md:absolute mt-auto md:mt-0 mx-4 md:mx-0 bottom-auto md:bottom-4 left-auto md:left-6 bg-[#0c1624]/90 backdrop-blur-md border border-white/10 rounded-lg p-3 md:p-4 grid grid-cols-3 gap-2 md:gap-4 md:min-w-[340px] shadow-lg pointer-events-none">
          <div className="text-center md:text-left">
            <span className="text-[10px] uppercase font-mono text-white/40 block">Kekuatan Downforce</span>
            <span className="text-base md:text-lg font-mono font-black italic text-[#FFCC00] tracking-tight">
              {downforceKg} <span className="text-xs text-white/60 font-light">kg</span>
            </span>
          </div>
          <div className="text-center md:text-left border-l border-white/10 pl-3">
            <span className="text-[10px] uppercase font-mono text-white/40 block">Aerodynamic Drag</span>
            <span className="text-base md:text-lg font-mono font-black italic text-[#E10600] tracking-tight">
              {dragCoefficient}
            </span>
          </div>
          <div className="text-center md:text-left border-l border-white/10 pl-3">
            <span className="text-[10px] uppercase font-mono text-white/40 block">Aero Efficiency</span>
            <span className="text-base md:text-lg font-mono font-black italic text-green-400 tracking-tight">
              {aeroEfficiency}
            </span>
          </div>
        </div>

        {/* Small active badge corner */}
        <div className="absolute top-4 right-6 bg-black/60 backdrop-blur-sm px-2 py-1 border border-white/10 rounded-sm pointer-events-none text-[10px] text-white/40 font-mono flex items-center gap-1.5 matches-desktop">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
          <span>REAL-TIME MULTI-FLOW MATRIX v4.9</span>
        </div>
      </div>

      {/* Simulator Control Dashboard */}
      <div className="p-6 bg-black/40 border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          
          {/* Speed Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-white/60 flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-[#FFCC00]" />
                Velo Tunnel Wind Speed
              </span>
              <span className="text-[#FFCC00] font-black italic">{speed} km/h</span>
            </div>
            <input
              type="range"
              min="100"
              max="350"
              step="10"
              value={speed}
              onChange={(e) => setSpeed(parseInt(e.target.value))}
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#E10600] focus:outline-none"
            />
          </div>

          {/* DRS Activator Toggle */}
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-white/40 block mb-1 uppercase tracking-wider">Drag Reduction System (DRS)</span>
            <button
              onClick={() => setDrsActive(!drsActive)}
              className={`w-full py-2.5 px-4 font-black italic uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 skew-x-[-12deg] border cursor-pointer ${
                drsActive
                  ? "bg-green-600 text-white border-green-400 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                  : "bg-white/5 text-white/80 border-white/10 hover:bg-white/10"
              }`}
            >
              <div className="skew-x-[12deg] flex items-center justify-center gap-2 text-xs">
                <Wind className="w-4 h-4" />
                {drsActive ? "DRS OPEN (DRAG MINIMIZED)" : "ACTIVATE DRS (FLAT WING)"}
              </div>
            </button>
          </div>

          {/* Flow Viz Paint Toggle */}
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-white/40 block mb-1 uppercase tracking-wider">Fluorescent Flow-Viz Paint</span>
            <button
              onClick={() => setShowFlowViz(!showFlowViz)}
              className={`w-full py-2.5 px-4 font-black italic uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 skew-x-[-12deg] border cursor-pointer ${
                showFlowViz
                  ? "bg-lime-600 text-white border-lime-400 shadow-[0_0_12px_rgba(132,204,22,0.3)]"
                  : "bg-white/5 text-white/80 border-white/10 hover:bg-white/10"
              }`}
            >
              <div className="skew-x-[12deg] flex items-center justify-center gap-2 text-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-lime-400 border border-white" />
                {showFlowViz ? 'FLOW-VIZ PAINT: ACTIVE' : 'APPLY FLOW-VIZ PAINT'}
              </div>
            </button>
          </div>

          {/* Turbulence Level Selector */}
          <div>
            <span className="text-[10px] font-mono text-white/40 block mb-2 uppercase tracking-wider">Sirkulasi Turbulensi Udara</span>
            <div className="grid grid-cols-3 gap-1.5 bg-white/5 p-1 rounded-lg border border-white/10">
              {[1, 2, 3].map((level) => (
                <button
                  key={level}
                  onClick={() => setTurbulence(level)}
                  className={`py-1 rounded text-[10px] font-mono uppercase font-bold tracking-wider transition-all cursor-pointer ${
                    turbulence === level
                      ? "bg-[#E10600] text-white font-black italic"
                      : "text-white/40 hover:text-white"
                  }`}
                >
                  {level === 1 ? "Low" : level === 2 ? "Mid" : "High"}
                </button>
              ))}
            </div>
          </div>

        </div>
        
        {/* Aerodynamic Concept Note */}
        <div className="mt-5 p-4 rounded-xl bg-white/5 border border-white/10 text-[11px] text-white/60 flex gap-2.5">
          <HelpCircle className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-white font-black italic text-xs uppercase tracking-tighter mr-1">Teknik Analisis Aliran Udara:</strong> Udara berwarna biru menandakan tekanan normal, kuning menandakan aliran berkecepatan tinggi di atas bodi kokpit, hijau menandakan penyesuaian laminar bawah lantai (ground-effect), dan merah menandakan efek turbulensi atau hambatan udara kinetik di sekitar sayap belakang & roda. Aktifkan <strong className="text-white">Flow-Viz Paint</strong> untuk melihat partikel neon fluorescent melekat pada tepi aerodinamis mobil layaknya di uji coba nyata!
          </p>
        </div>
      </div>
    </div>
  );
}
