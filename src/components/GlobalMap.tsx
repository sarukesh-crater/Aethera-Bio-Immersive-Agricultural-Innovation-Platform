"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, MapPin, ShieldAlert, Sparkles, Thermometer } from "lucide-react";

interface DeploymentNode {
  id: string;
  region: string;
  location: string;
  cropType: string;
  coords: { x: number; y: number }; // SVG percentages
  temperature: string;
  waterSavings: string;
  yieldIncrease: string;
  phase: string;
  status: "active" | "testing" | "stabilized";
}

const deployments: DeploymentNode[] = [
  {
    id: "us-midwest",
    region: "North America",
    location: "Iowa Corn Belt, USA",
    cropType: "Resilient Zea Mays (Aether-4)",
    coords: { x: 22, y: 35 },
    temperature: "94°F Average",
    waterSavings: "65% Saved",
    yieldIncrease: "+38% Yield Increase",
    phase: "Phase 4 - Production Scale",
    status: "stabilized"
  },
  {
    id: "br-cerrado",
    region: "South America",
    location: "Cerrado Biome, Brazil",
    cropType: "Glycine Max (Aether-9)",
    coords: { x: 34, y: 70 },
    temperature: "102°F Average",
    waterSavings: "72% Saved",
    yieldIncrease: "+44% Yield Increase",
    phase: "Phase 3 - Field Optimization",
    status: "active"
  },
  {
    id: "eu-loire",
    region: "Western Europe",
    location: "Loire Valley, France",
    cropType: "Hordeum Vulgare (Aether-2)",
    coords: { x: 49, y: 30 },
    temperature: "88°F Average",
    waterSavings: "55% Saved",
    yieldIncrease: "+28% Yield Increase",
    phase: "Phase 5 - Carbon Certify",
    status: "stabilized"
  },
  {
    id: "af-rift",
    region: "East Africa",
    location: "Great Rift Valley, Kenya",
    cropType: "Sorghum Bicolor (Aether-7)",
    coords: { x: 58, y: 60 },
    temperature: "109°F Average",
    waterSavings: "82% Saved",
    yieldIncrease: "+52% Yield Increase",
    phase: "Phase 3 - Field Validation",
    status: "active"
  },
  {
    id: "as-viet",
    region: "Southeast Asia",
    location: "Mekong Delta, Vietnam",
    cropType: "Oryza Sativa (Aether-11)",
    coords: { x: 78, y: 52 },
    temperature: "101°F Saline Saturation",
    waterSavings: "78% Saved",
    yieldIncrease: "+41% Yield Increase",
    phase: "Phase 2 - Stress Chamber",
    status: "testing"
  }
];

export default function GlobalMap() {
  const [selectedNode, setSelectedNode] = useState<DeploymentNode>(deployments[0]);
  const [hoveredNode, setHoveredNode] = useState<DeploymentNode | null>(null);

  return (
    <section id="map" className="relative w-full bg-obsidian-light py-32 border-b border-white/5">
      {/* Background illumination nodes */}
      <div className="absolute bottom-[20%] left-[10%] w-[35vw] h-[35vw] bg-emerald-500/5 rounded-full blur-[135px] pointer-events-none z-0" />
      <div className="absolute top-[20%] right-[5%] w-[30vw] h-[30vw] bg-gold-600/5 rounded-full blur-[115px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-display text-xs font-bold tracking-widest text-gold-400 uppercase block mb-3">
            Ecosystem Integration
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            GLOBAL IMPACT TELEMETRY
          </h2>
          <p className="mt-4 text-gray-400 font-sans font-light leading-relaxed">
            Monitoring planetary deployments in real-time. Trace crop development across high-stress environments.
          </p>
        </div>

        {/* Console Interface Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* L: The World Map (8 Columns) */}
          <div className="lg:col-span-8 w-full glass-card p-6 sm:p-8 bg-glass-emerald border-emerald-500/5 relative overflow-hidden">
            {/* HUD Scanning Line */}
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(16,185,129,0.015)_50%,transparent_50%)] bg-[size:100%_4px] pointer-events-none" />

            {/* Coordinates Overlay */}
            <div className="absolute top-4 left-6 text-[8px] font-mono text-gray-500 tracking-widest uppercase">
              GRID SYSTEM ACCURACY: SECURE 25.4m
            </div>
            <div className="absolute bottom-4 right-6 text-[8px] font-mono text-gray-500 tracking-widest uppercase">
              AETHERA SYS MAP v9.42
            </div>

            {/* Stylized Vector World Map */}
            <div className="relative w-full aspect-[2/1] min-h-[220px]">
              <svg
                viewBox="0 0 1000 500"
                className="w-full h-full object-contain overflow-visible opacity-75"
              >
                {/* Simplified Vector Map Contours */}
                <g fill="rgba(16, 185, 129, 0.08)" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="0.8">
                  {/* North America */}
                  <path d="M 50 100 L 150 70 L 250 80 L 320 120 L 280 200 L 240 230 L 180 220 L 120 180 Z" />
                  <path d="M 100 80 L 120 40 L 180 50 L 140 80 Z" /> {/* Greenland */}
                  
                  {/* South America */}
                  <path d="M 280 250 L 320 280 L 370 330 L 360 420 L 310 480 L 290 400 L 260 320 L 270 280 Z" />
                  
                  {/* Europe / Northern Asia */}
                  <path d="M 450 150 L 520 80 L 600 70 L 750 90 L 920 110 L 900 220 L 850 250 L 750 200 L 650 220 L 580 180 L 480 230 L 450 190 Z" />
                  
                  {/* Africa */}
                  <path d="M 460 250 L 540 230 L 590 280 L 620 330 L 610 400 L 580 460 L 550 470 L 520 430 L 460 340 L 440 280 Z" />
                  <path d="M 620 410 L 640 400 L 650 440 L 630 460 Z" /> {/* Madagascar */}

                  {/* Southern Asia / India */}
                  <path d="M 680 230 L 720 240 L 760 270 L 730 300 L 700 280 Z" />
                  <path d="M 760 250 L 810 240 L 840 280 L 800 330 L 760 300 Z" />

                  {/* Australia */}
                  <path d="M 800 380 L 880 370 L 910 420 L 860 470 L 780 430 Z" />
                </g>

                {/* Latitude/Longitude lines */}
                <line x1="0" y1="250" x2="1000" y2="250" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
                <line x1="500" y1="0" x2="500" y2="500" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
              </svg>

              {/* Node Hotspots Overlay */}
              {deployments.map((node) => {
                const isSelected = selectedNode.id === node.id;
                const isHovered = hoveredNode?.id === node.id;
                
                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    onMouseEnter={() => setHoveredNode(node)}
                    onMouseLeave={() => setHoveredNode(null)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
                    style={{ left: `${node.coords.x}%`, top: `${node.coords.y}%` }}
                  >
                    <span className="relative flex h-4 w-4">
                      {/* Pulsing ring */}
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                        isSelected ? "bg-gold-400" : "bg-emerald-400"
                      }`} />
                      
                      {/* Central Point */}
                      <span className={`relative inline-flex rounded-full h-4 w-4 items-center justify-center border border-white/20 transition-all duration-300 ${
                        isSelected || isHovered ? "bg-gold-500 scale-125 shadow-neon-gold" : "bg-emerald-500 scale-100 shadow-neon-green"
                      }`}>
                        <MapPin className="w-2.5 h-2.5 text-obsidian" />
                      </span>
                    </span>
                  </button>
                );
              })}

              {/* Mini Tooltip overlay on Hover */}
              <AnimatePresence>
                {hoveredNode && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 5 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 5 }}
                    transition={{ duration: 0.2 }}
                    className="absolute bg-obsidian-light/95 border border-emerald-500/20 shadow-glass-md rounded-lg p-3 text-[10px] font-mono pointer-events-none z-40 backdrop-blur-md"
                    style={{
                      left: `${hoveredNode.coords.x}%`,
                      top: `${hoveredNode.coords.y - 12}%`,
                      transform: "translateX(-50%)"
                    }}
                  >
                    <p className="text-white font-bold font-display uppercase tracking-widest text-[9px]">{hoveredNode.location}</p>
                    <p className="text-emerald-400 mt-1">{hoveredNode.yieldIncrease}</p>
                    <p className="text-gray-400">{hoveredNode.cropType}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* R: Sidebar Control Console (4 Columns) */}
          <div className="lg:col-span-4 w-full">
            <div className="glass-card p-8 border border-white/5 bg-glass-gold">
              {/* Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                <Globe className="w-5 h-5 text-gold-400" />
                <div>
                  <span className="text-[9px] font-display font-bold tracking-widest text-gold-400 uppercase">
                    Monitoring Feed
                  </span>
                  <h4 className="text-lg font-display font-bold text-white uppercase tracking-tight">
                    {selectedNode.region} Node
                  </h4>
                </div>
              </div>

              {/* Stats details */}
              <div className="flex flex-col gap-5">
                <div>
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">Active deployment location</span>
                  <p className="text-sm font-display font-bold text-white mt-1">{selectedNode.location}</p>
                </div>

                <div>
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">Modified crop strain</span>
                  <p className="text-xs font-mono text-emerald-400 font-bold mt-1">{selectedNode.cropType}</p>
                </div>

                {/* Divider */}
                <div className="border-b border-white/5" />

                {/* Metrics list */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2.5 p-2 rounded bg-white/5 border border-white/5">
                    <Thermometer className="w-4 h-4 text-gold-400" />
                    <div>
                      <span className="text-[8px] font-sans text-gray-500 uppercase">Climate stress</span>
                      <p className="text-[10px] font-mono font-bold text-white">{selectedNode.temperature}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2.5 p-2 rounded bg-white/5 border border-white/5">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <div>
                      <span className="text-[8px] font-sans text-gray-500 uppercase">Resource impact</span>
                      <p className="text-[10px] font-mono font-bold text-white">{selectedNode.waterSavings}</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400">Yield output</span>
                  <span className="text-emerald-400 font-bold">{selectedNode.yieldIncrease}</span>
                </div>

                {/* Status indicator */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[9px] font-mono uppercase tracking-widest">
                  <span className="text-gray-500">{selectedNode.phase}</span>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${
                      selectedNode.status === "stabilized" ? "bg-emerald-500 shadow-neon-green" : "bg-gold-500 shadow-neon-gold"
                    }`} />
                    <span className="text-white font-bold">{selectedNode.status}</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
