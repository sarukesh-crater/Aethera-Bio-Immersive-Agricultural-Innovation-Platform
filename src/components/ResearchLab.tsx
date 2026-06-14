"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Atom, Beaker, Biohazard, Dna, Info } from "lucide-react";

interface Experiment {
  id: string;
  name: string;
  category: string;
  status: string;
  integrity: string;
  specs: { label: string; val: string }[];
  visualHelp: string;
}

const experiments: Experiment[] = [
  {
    id: "crispr",
    name: "CRISPR-Cas24 Gene Splicing",
    category: "Genetics Division",
    status: "Active Sequence",
    integrity: "99.85%",
    specs: [
      { label: "Target Gene", val: "ATH-HYD-04" },
      { label: "Splice Accuracy", val: "99.992%" },
      { label: "Viral Vector", val: "Agrobacterium v2" },
      { label: "Replication Cycles", val: "14 Generation Stable" }
    ],
    visualHelp: "Interactive Base pair alignment maps showing zero off-target DNA mutations."
  },
  {
    id: "quantum",
    name: "Quantum Photon Capture",
    category: "Biophysics Division",
    status: "Active Stimulation",
    integrity: "94.20%",
    specs: [
      { label: "Chloroplast Spin", val: "Coherent State" },
      { label: "Energy Transfer Rate", val: "+34% Increase" },
      { label: "Photonic Wavelength", val: "680nm - 700nm Peak" },
      { label: "Coherence Lifetime", val: "1.2 picoseconds" }
    ],
    visualHelp: "Excitation resonance structures transferring energy without heat dissipation."
  },
  {
    id: "microbiome",
    name: "Holographic Soil Rhizome",
    category: "Microbial Ecology",
    status: "Telemetry Active",
    integrity: "98.90%",
    specs: [
      { label: "Mycorrhizal Density", val: "4.8M spores/gram" },
      { label: "Nitrogen Fixation Speed", val: "+220% Delta" },
      { label: "Salinity Tolerance", val: "12,000 ppm Max" },
      { label: "Bio-capsule decay", val: "Stable (90 days)" }
    ],
    visualHelp: "Microbial matrix network forming high-integrity symbiotic root root nodes."
  }
];

export default function ResearchLab() {
  const [activeExp, setActiveExp] = useState<Experiment>(experiments[0]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Interactive Plexus Canvas Effect
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const width = canvas.width = canvas.clientWidth;
    const height = canvas.height = canvas.clientHeight;

    // Node items
    const nodeCount = 55;
    const nodes: { x: number; y: number; vx: number; vy: number; radius: number }[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2 + 1
    }));

    let mouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw grid lines
      ctx.strokeStyle = "rgba(16, 185, 129, 0.015)";
      ctx.lineWidth = 0.5;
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

      // Draw and update nodes
      nodes.forEach((n) => {
        ctx.fillStyle = "rgba(16, 185, 129, 0.4)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();

        // Move
        n.x += n.vx;
        n.y += n.vy;

        // Boundaries
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Mouse attraction
        const dxMouse = mouse.x - n.x;
        const dyMouse = mouse.y - n.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse < 100) {
          n.x += dxMouse * 0.02;
          n.y += dyMouse * 0.02;
        }
      });

      // Draw connecting plexus lines
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
          const n1 = nodes[i];
          const n2 = nodes[j];
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 75) {
            const alpha = (1 - dist / 75) * 0.18;
            ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section id="lab" className="relative w-full bg-obsidian py-32 border-b border-white/5">
      {/* Background radial overlays */}
      <div className="absolute top-[25%] right-[5%] w-[35vw] h-[35vw] bg-emerald-500/5 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[10%] w-[30vw] h-[30vw] bg-gold-600/5 rounded-full blur-[115px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-display text-xs font-bold tracking-widest text-emerald-400 uppercase block mb-3">
            Atmospheric Sandbox
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            AETHERA QUANTUM LAB
          </h2>
          <p className="mt-4 text-gray-400 font-sans font-light leading-relaxed">
            Examine our high-security simulation chambers in real-time. Observe gene-editing stress models and biophysical energy measurements.
          </p>
        </div>

        {/* Lab Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* L: Interactive Console Dashboard (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col justify-between glass-card p-6 sm:p-8 border border-white/5 bg-glass-emerald relative overflow-hidden">
            {/* Plexus canvas in background */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

            {/* Grid overlay controls */}
            <div className="relative z-10 flex flex-col h-full justify-between">
              
              {/* HUD Header */}
              <div className="flex justify-between items-center text-[8px] font-mono text-gray-500 uppercase tracking-widest border-b border-white/5 pb-4 mb-6">
                <div className="flex items-center gap-1.5">
                  <Biohazard className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Bio-containment: Level 4 Active</span>
                </div>
                <span>Telemetric Link: SECURE</span>
              </div>

              {/* Lab tabs */}
              <div className="flex gap-4 mb-8">
                {experiments.map((exp) => (
                  <button
                    key={exp.id}
                    onClick={() => setActiveExp(exp)}
                    className={`px-4 py-2 rounded-lg text-[10px] font-display font-bold tracking-widest uppercase transition-all duration-300 ${
                      activeExp.id === exp.id
                        ? "bg-emerald-500 text-obsidian shadow-neon-green"
                        : "bg-white/5 border border-white/5 text-gray-400 hover:text-white"
                    }`}
                  >
                    {exp.id.toUpperCase()} Probe
                  </button>
                ))}
              </div>

              {/* Active experiment description */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExp.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex-1"
                >
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-1">
                    {activeExp.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-4">
                    {activeExp.name}
                  </h3>
                  
                  {/* Grid details */}
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    {activeExp.specs.map((spec, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-obsidian-light/60 border border-white/5 backdrop-blur-sm">
                        <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">{spec.label}</span>
                        <p className="text-xs sm:text-sm font-mono text-white font-bold mt-1.5">{spec.val}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* HUD Footer */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                <span className="flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-gold-400" />
                  <span>Integrity verified</span>
                </span>
                <span className="text-emerald-400 font-bold">{activeExp.integrity}</span>
              </div>

            </div>
          </div>

          {/* R: Lab Visual Status console (5 Columns) */}
          <div className="lg:col-span-5 w-full flex flex-col justify-between glass-card p-8 border border-white/5 bg-glass-gold relative overflow-hidden">
            <div>
              {/* Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                <Atom className="w-5 h-5 text-gold-400 animate-spin" style={{ animationDuration: "12s" }} />
                <div>
                  <span className="text-[9px] font-display font-bold tracking-widest text-gold-400 uppercase">
                    Simulation Vector
                  </span>
                  <h4 className="text-sm sm:text-base font-display font-bold text-white uppercase tracking-tight">
                    PHYSIOLOGICAL HUD
                  </h4>
                </div>
              </div>

              {/* Graphic container */}
              <div className="w-full aspect-[4/3] rounded-xl bg-obsidian border border-white/5 flex items-center justify-center p-6 mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
                
                <AnimatePresence mode="wait">
                  {activeExp.id === "crispr" && (
                    <motion.div
                      key="crispr-vis"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center relative z-10"
                    >
                      <Dna className="w-16 h-16 text-emerald-400 mx-auto mb-4 drop-shadow-neon" />
                      <span className="text-[10px] font-mono text-emerald-400 tracking-widest uppercase font-bold block mb-1">Target Helix: Stable</span>
                      <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Base Splicing integrity: 99.992%</span>
                    </motion.div>
                  )}

                  {activeExp.id === "quantum" && (
                    <motion.div
                      key="quant-vis"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center relative z-10"
                    >
                      <div className="w-16 h-16 rounded-full border border-gold-500/30 flex items-center justify-center mx-auto mb-4 relative">
                        <span className="w-8 h-8 rounded-full border border-emerald-500/40 animate-ping absolute" />
                        <span className="w-4 h-4 rounded-full bg-gold-400 shadow-neon-gold" />
                      </div>
                      <span className="text-[10px] font-mono text-gold-400 tracking-widest uppercase font-bold block mb-1">Photon Coherence: Active</span>
                      <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Resonance Peak: 680nm</span>
                    </motion.div>
                  )}

                  {activeExp.id === "microbiome" && (
                    <motion.div
                      key="micro-vis"
                      initial={{ opacity: 0, rotate: -45 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: 45 }}
                      className="text-center relative z-10"
                    >
                      <Beaker className="w-16 h-16 text-emerald-400 mx-auto mb-4 drop-shadow-neon" />
                      <span className="text-[10px] font-mono text-emerald-400 tracking-widest uppercase font-bold block mb-1">Rhizosphere Spores: Rich</span>
                      <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Nitrogen Fixation Coefficient: 2.2</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <p className="text-[11px] text-gray-400 font-sans font-light leading-relaxed">
                {activeExp.visualHelp}
              </p>
            </div>

            <div className="mt-8 border-t border-white/5 pt-4 flex items-center justify-between text-[9px] font-mono text-gray-500 uppercase tracking-widest">
              <span>Chamber Isolation status</span>
              <span className="text-emerald-400 font-bold">Safe</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
