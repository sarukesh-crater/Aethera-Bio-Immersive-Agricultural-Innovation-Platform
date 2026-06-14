"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Droplet, Sprout, Wind } from "lucide-react";

interface KPI {
  id: string;
  label: string;
  value: number;
  increment: number;
  suffix: string;
  icon: React.ReactNode;
  color: "green" | "gold";
}

export default function DataCenter() {
  // 1. Live Counters State
  const [carbonSaved, setCarbonSaved] = useState(128452.4);
  const [waterSaved, setWaterSaved] = useState(4829105);
  const [hectaresCovered, setHectaresCovered] = useState(38421.2);

  useEffect(() => {
    const timer = setInterval(() => {
      setCarbonSaved((prev) => prev + Math.random() * 0.08);
      setWaterSaved((prev) => prev + Math.floor(Math.random() * 4) + 1);
      setHectaresCovered((prev) => prev + Math.random() * 0.003);
    }, 150);

    return () => clearInterval(timer);
  }, []);

  // 2. Custom SVG Chart Interactive State
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; val: number; type: string } | null>(null);

  // Yield values over 6 milestones
  const baselineData = [20, 24, 25, 23, 27, 26];
  const hybridData = [20, 32, 38, 41, 46, 48];
  const aetheraData = [20, 48, 62, 75, 89, 98];

  // Map coordinates on 400x200 SVG canvas
  const getCoordinates = (data: number[]) => {
    const width = 450;
    const height = 180;
    const padding = 20;
    const stepX = (width - padding * 2) / (data.length - 1);
    
    return data.map((val, idx) => {
      const x = padding + idx * stepX;
      // Invert Y axis for SVG (0,0 is top-left)
      const y = height - padding - (val / 100) * (height - padding * 2);
      return { x, y, val };
    });
  };

  const baselinePoints = getCoordinates(baselineData);
  const hybridPoints = getCoordinates(hybridData);
  const aetheraPoints = getCoordinates(aetheraData);

  const getPathD = (points: { x: number; y: number }[]) => {
    return points.reduce((acc, p, idx) => {
      return idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
    }, "");
  };

  return (
    <section id="data" className="relative w-full bg-obsidian-light py-32 border-b border-white/5">
      {/* Background blurs */}
      <div className="absolute top-[30%] right-[10%] w-[35vw] h-[35vw] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[5%] w-[30vw] h-[30vw] bg-gold-600/5 rounded-full blur-[140px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-display text-xs font-bold tracking-widest text-gold-400 uppercase block mb-3">
            Real-Time Analytics
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            BIOMETRIC TELEMETRY CENTER
          </h2>
          <p className="mt-4 text-gray-400 font-sans font-light leading-relaxed">
            Consolidated live output values from global agricultural monitors tracking climate adjustment factors and resource retention rates.
          </p>
        </div>

        {/* Counters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          
          {/* Card 1: Carbon */}
          <motion.div
            whileHover={{ y: -6 }}
            className="glass-card-emerald p-8 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6">
                <Wind className="w-6 h-6" />
              </div>
              <h3 className="text-xs font-display font-bold tracking-widest text-gray-400 uppercase mb-2">
                CO2 Sequestered
              </h3>
              <p className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
                {carbonSaved.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
              <span>Telemetry: Live</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
          </motion.div>

          {/* Card 2: Water */}
          <motion.div
            whileHover={{ y: -6 }}
            className="glass-card-emerald p-8 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6">
                <Droplet className="w-6 h-6" />
              </div>
              <h3 className="text-xs font-display font-bold tracking-widest text-gray-400 uppercase mb-2">
                Freshwater Retained
              </h3>
              <p className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
                {waterSaved.toLocaleString()}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
              <span>Liters saved</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
          </motion.div>

          {/* Card 3: Hectares */}
          <motion.div
            whileHover={{ y: -6 }}
            className="glass-card-gold p-8 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 mb-6">
                <Sprout className="w-6 h-6" />
              </div>
              <h3 className="text-xs font-display font-bold tracking-widest text-gray-400 uppercase mb-2">
                Protected Canopy
              </h3>
              <p className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
                {hectaresCovered.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 })}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 text-[10px] font-mono text-gold-400 uppercase tracking-widest">
              <span>Hectares online</span>
              <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
            </div>
          </motion.div>

        </div>

        {/* Dashboard Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          
          {/* Chart Text */}
          <div className="lg:col-span-1">
            <span className="text-[10px] font-display font-bold text-emerald-400 tracking-widest uppercase block mb-3">
              Performance Projections
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-6">
              VITALITY & BIOMASS GENERATION
            </h3>
            <p className="text-sm text-gray-400 font-sans font-light leading-relaxed mb-8">
              Visualizing the relative grain biomass production curves across multi-year cycles. Aethera Bio lines outperform normal hybrid and baseline crops under high temperatures.
            </p>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 shadow-neon-green" />
                <span className="text-xs font-display tracking-widest text-white uppercase">Aethera Bio: +350% Yield</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-3.5 h-3.5 rounded-full bg-gold-500 shadow-neon-gold" />
                <span className="text-xs font-display tracking-widest text-white uppercase">Hybrid Canopy: +140% Yield</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-3.5 h-3.5 rounded-full bg-gray-600" />
                <span className="text-xs font-display tracking-widest text-white uppercase">Wild Baseline: Normal</span>
              </div>
            </div>
          </div>

          {/* Interactive Chart Visual */}
          <div className="lg:col-span-2 w-full glass-card p-6 sm:p-8 relative">
            
            {/* Chart Grid Values */}
            <div className="flex justify-between items-center mb-6 text-[10px] font-mono text-gray-500 uppercase tracking-widest border-b border-white/5 pb-4">
              <span>Biosystem Performance Curve (Biomass % / Time)</span>
              <span>Metric: mt/ha</span>
            </div>

            {/* Custom SVG Render */}
            <div className="relative w-full aspect-[2/1] min-h-[220px]">
              <svg
                viewBox="0 0 450 180"
                className="w-full h-full overflow-visible"
              >
                {/* Horizontal Guide Lines */}
                <line x1="20" y1="20" x2="430" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="20" y1="65" x2="430" y2="65" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="20" y1="110" x2="430" y2="110" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="20" y1="160" x2="430" y2="160" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />

                {/* Baseline Line */}
                <path
                  d={getPathD(baselinePoints)}
                  fill="none"
                  stroke="rgba(156, 163, 175, 0.4)"
                  strokeWidth="2"
                  strokeDasharray="4"
                />

                {/* Hybrid Line */}
                <path
                  d={getPathD(hybridPoints)}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                  strokeOpacity="0.6"
                />

                {/* Aethera Line */}
                <motion.path
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  d={getPathD(aetheraPoints)}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.5"
                  className="drop-shadow-neon"
                />

                {/* Interactive Dots & Hover areas */}
                {/* Baseline dots */}
                {baselinePoints.map((p, idx) => (
                  <circle key={`base-${idx}`} cx={p.x} cy={p.y} r="3" fill="#9ca3af" opacity="0.5" />
                ))}

                {/* Hybrid dots */}
                {hybridPoints.map((p, idx) => (
                  <circle key={`hyb-${idx}`} cx={p.x} cy={p.y} r="4" fill="#f59e0b" opacity="0.8" />
                ))}

                {/* Aethera dots */}
                {aetheraPoints.map((p, idx) => (
                  <g key={`aet-${idx}`} className="cursor-pointer">
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="6"
                      fill="#10b981"
                      className="transition-all hover:scale-150"
                      onMouseEnter={(e) => setHoveredPoint({ x: p.x, y: p.y, val: p.val, type: "Aethera Bio" })}
                      onMouseLeave={() => setHoveredPoint(null)}
                    />
                    <circle cx={p.x} cy={p.y} r="10" fill="transparent" />
                  </g>
                ))}
              </svg>

              {/* Chart Tooltip Overlay */}
              {hoveredPoint && (
                <div
                  className="absolute p-3 rounded-lg bg-obsidian-light border border-emerald-500/20 shadow-glass-sm text-[10px] font-mono text-white pointer-events-none z-40 backdrop-blur-md"
                  style={{
                    left: `${(hoveredPoint.x / 450) * 100}%`,
                    top: `${(hoveredPoint.y / 180) * 100 - 35}%`,
                    transform: "translateX(-50%)"
                  }}
                >
                  <p className="text-emerald-400 font-bold">{hoveredPoint.type}</p>
                  <p className="mt-1">Yield Factor: {hoveredPoint.val}%</p>
                </div>
              )}
            </div>

            {/* Time coordinates label */}
            <div className="flex justify-between items-center text-[9px] font-mono text-gray-500 uppercase tracking-widest mt-6 border-t border-white/5 pt-4">
              <span>Phase 1 (Baseline)</span>
              <span>Phase 2 (Genomics)</span>
              <span>Phase 3 (Testing)</span>
              <span>Phase 4 (Deployment)</span>
              <span>Phase 5 (Verified)</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
