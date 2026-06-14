"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Layers, Shield, Zap } from "lucide-react";

interface Hotspot {
  id: number;
  title: string;
  tagline: string;
  icon: React.ReactNode;
  coords: { x: number; y: number }; // Percentage positions
  description: string;
  specs: string[];
}

const hotspots: Hotspot[] = [
  {
    id: 1,
    title: "Genetic Core Engine",
    tagline: "Cellular Stress Adaptation",
    icon: <Zap className="w-4 h-4 text-emerald-400" />,
    coords: { x: 50, y: 50 },
    description: "The synthetic plant embryo, optimized with CRISPR sequence edits for thermal protection, preventing cell dehydration and protein denaturing under extreme climates.",
    specs: ["Drought trigger threshold: 12%", "Cellular hydration matrix: +240%", "Enzymatic self-repair loops"]
  },
  {
    id: 2,
    title: "Bioluminescent Nano-Membrane",
    tagline: "Smart Filtration System",
    icon: <Layers className="w-4 h-4 text-emerald-400" />,
    coords: { x: 30, y: 35 },
    description: "An organic silica-polymer casing wrapping the core. It selectively admits moisture while locking out toxic salts and agricultural chemical residues.",
    specs: ["Salinity exclusion rate: 98.4%", "Moisture capture index: +180%", "Biodegradable lifetime: 12 months"]
  },
  {
    id: 3,
    title: "Silica Root Accelerator",
    tagline: "Structural Anchor Mechanics",
    icon: <Shield className="w-4 h-4 text-gold-400" />,
    coords: { x: 45, y: 78 },
    description: "A coating that releases localized bio-stimulants, triggering deep root elongation to reach sub-surface water reserves while binding surrounding soils.",
    specs: ["Average root depth: +6.5 meters", "Soil binding index: +400%", "Mycorrhizal integration: 100%"]
  },
  {
    id: 4,
    title: "Carbon Fixation Catalyst",
    tagline: "Atmospheric Sequestration",
    icon: <Award className="w-4 h-4 text-gold-400" />,
    coords: { x: 70, y: 45 },
    description: "Microscopic enzyme catalysts embedded in the outer shell. They accelerate cellular uptake of gaseous CO2, converting it to solid mineral carbonates.",
    specs: ["Sequestration speed: +3.2x normal", "Carbon carbonate stability: 100+ years", "Biomass conversion index: 0.85"]
  }
];

export default function TechShowcase() {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot>(hotspots[0]);

  return (
    <section id="showcase" className="relative w-full bg-obsidian py-32 border-b border-white/5">
      {/* Background grids */}
      <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] bg-emerald-500/5 rounded-full blur-[110px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vw] bg-gold-600/5 rounded-full blur-[130px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Title */}
        <div className="max-w-3xl mb-20">
          <span className="font-display text-xs font-bold tracking-widest text-emerald-400 uppercase block mb-3">
            Product Engineering
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            AETHERA GEN-V CAPSULE
          </h2>
          <p className="mt-4 text-gray-400 font-sans font-light max-w-xl">
            Explore the structural engineering of our bio-capsule. Tap hotspots to inspect the micro-technologies integrated into each crop kernel.
          </p>
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Schematic Diagram (L: 7 Columns) */}
          <div className="lg:col-span-7 flex justify-center items-center relative aspect-square max-w-[500px] lg:max-w-none mx-auto w-full glass-card p-8 bg-glass-emerald border-emerald-500/5">
            {/* Grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />

            {/* Central SVG Seed Schematic */}
            <svg
              viewBox="0 0 400 400"
              className="w-full h-full object-contain overflow-visible opacity-85"
            >
              {/* Outer Glow Halo */}
              <circle cx="200" cy="200" r="140" fill="none" stroke="rgba(16,185,129,0.03)" strokeWidth="4" />
              <circle cx="200" cy="200" r="160" fill="none" stroke="rgba(245,158,11,0.02)" strokeWidth="2" strokeDasharray="5" />

              {/* Central Capsule Outline */}
              {/* Outer Shell Membrane */}
              <path
                d="M200 40 C100 120 70 240 200 360 C330 240 300 120 200 40 Z"
                fill="none"
                stroke="rgba(16, 185, 129, 0.2)"
                strokeWidth="1.5"
              />
              
              {/* Inner Shell Lining */}
              <path
                d="M200 60 C120 135 90 235 200 340 C310 235 280 135 200 60 Z"
                fill="none"
                stroke="rgba(245, 158, 11, 0.15)"
                strokeWidth="1"
                strokeDasharray="4"
              />

              {/* Seed Embryo Nucleus (Core) */}
              <ellipse cx="200" cy="200" rx="35" ry="50" fill="none" stroke="#10b981" strokeWidth="2" className="drop-shadow-neon" />
              <ellipse cx="200" cy="200" rx="20" ry="30" fill="none" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />
              
              {/* Cellular Root nodes extending below */}
              <path
                d="M200 345 C190 365 180 375 160 380 M200 350 C205 370 215 385 235 390"
                stroke="rgba(245, 158, 11, 0.4)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Microscopic carbon carbon catalyst pores on sides */}
              <circle cx="270" cy="180" r="3" fill="#f59e0b" opacity="0.6" />
              <line x1="270" y1="180" x2="290" y2="180" stroke="rgba(245,158,11,0.3)" strokeWidth="1" />
              
              <circle cx="130" cy="180" r="3" fill="#10b981" opacity="0.6" />
              <line x1="130" y1="180" x2="110" y2="180" stroke="rgba(16,185,129,0.3)" strokeWidth="1" />
            </svg>

            {/* Interactive Hotspot Buttons Overlay */}
            {hotspots.map((spot) => {
              const isActive = activeHotspot.id === spot.id;
              
              return (
                <button
                  key={spot.id}
                  onClick={() => setActiveHotspot(spot)}
                  className="absolute p-2 -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
                  style={{ left: `${spot.coords.x}%`, top: `${spot.coords.y}%` }}
                >
                  <span className="relative flex h-5 w-5">
                    {/* Ring Pulse */}
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      isActive ? "bg-gold-400" : "bg-emerald-400"
                    }`} />
                    
                    {/* Core Dot */}
                    <span className={`relative inline-flex rounded-full h-5 w-5 items-center justify-center text-[9px] font-bold text-obsidian border border-white/25 transition-all duration-300 ${
                      isActive ? "bg-gold-500 scale-125 shadow-neon-gold" : "bg-emerald-500 scale-100 shadow-neon-green"
                    }`}>
                      {spot.id}
                    </span>
                  </span>

                  {/* Tiny tooltip indicator */}
                  <span className="absolute left-1/2 -translate-x-1/2 top-7 px-2.5 py-1 rounded bg-obsidian-light border border-white/5 text-[9px] font-display font-bold text-white uppercase tracking-widest pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {spot.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Feature Breakdown (R: 5 Columns) */}
          <div className="lg:col-span-5 w-full flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHotspot.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-8 border border-white/5 relative bg-glass-gold"
              >
                {/* Active Indicator details */}
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="w-9 h-9 rounded-lg bg-gold-500/10 border border-gold-500/25 flex items-center justify-center">
                    {activeHotspot.icon}
                  </div>
                  <div>
                    <span className="text-[9px] font-display font-bold tracking-widest text-gold-400 uppercase">
                      Component Spec {activeHotspot.id}
                    </span>
                    <h4 className="text-lg font-display font-bold text-white">
                      {activeHotspot.title}
                    </h4>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed mb-8">
                  {activeHotspot.description}
                </p>

                {/* Sub specifications checklist */}
                <div className="flex flex-col gap-3">
                  <h5 className="text-[10px] font-display font-bold text-white uppercase tracking-widest mb-1 border-b border-white/5 pb-2">
                    Operational Metrics
                  </h5>
                  {activeHotspot.specs.map((spec, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-xs font-mono py-1 text-gray-300 border-b border-white/5"
                    >
                      <span className="text-gray-500">
                        {spec.split(":")[0]}
                      </span>
                      <span className="text-emerald-400 font-bold">
                        {spec.split(":")[1] || ""}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
