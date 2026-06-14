"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dna, Database, Lightbulb, CloudSun, CheckCircle2, TrendingUp } from "lucide-react";
import * as THREE from "three";

// --- Types & Data ---
interface JourneyStep {
  id: number;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  description: string;
  details: string[];
}

const steps: JourneyStep[] = [
  {
    id: 1,
    title: "Genetic Sequencing",
    subtitle: "Atmospheric Genomics",
    icon: <Dna className="w-5 h-5" />,
    description: "Sequencing wild plant DNA resilient to extreme atmospheric conditions. We locate specific gene clusters responsible for cell hydration and thermal regulation.",
    details: ["4.8B genome base pairs mapped", "CRISPR-Cas24 sequence precision", "Atmospheric enzyme isolates"]
  },
  {
    id: 2,
    title: "Data Intelligence",
    subtitle: "Biosystem Analytics",
    icon: <Database className="w-5 h-5" />,
    description: "Simulating molecular stress levels using AI algorithms. Predictive models forecast crop behavior over 50-year climate disruption curves.",
    details: ["99.4% prediction accuracy", "Simulating 1.2M weather patterns", "Sensing leaf thermal gradients"]
  },
  {
    id: 3,
    title: "Bio-Tech Innovation",
    subtitle: "Structural Optimization",
    icon: <Lightbulb className="w-5 h-5" />,
    description: "Developing cellular matrices that encapsulate roots, enabling autonomous carbon capture and nitrogen fixation without chemical fertilizers.",
    details: ["Cell-wall crystalline strengthening", "300% root surface area boost", "Atmospheric carbon trapping"]
  },
  {
    id: 4,
    title: "Field Testing",
    subtitle: "Climate chamber simulation",
    icon: <CloudSun className="w-5 h-5" />,
    description: "Testing crops in environmental simulators, subjecting them to simulated category 4 hurricanes, 115°F droughts, and high salinity soil conditions.",
    details: ["-40°F to 130°F test range", "Salinity saturation testing", "UV intensity customization"]
  },
  {
    id: 5,
    title: "Validation",
    subtitle: "Comparative verification",
    icon: <CheckCircle2 className="w-5 h-5" />,
    description: "Analyzing physiological health of modified crops side-by-side with wild/control variants. Verification of nutrient concentration and cell structure.",
    details: ["Leaf chlorophyll density index", "Zero residual gene drift", "FDA / USDA biosafety alignment"]
  },
  {
    id: 6,
    title: "Proven Results",
    subtitle: "Yield & Impact metrics",
    icon: <TrendingUp className="w-5 h-5" />,
    description: "Deploying crops in global dry-zones. Witnessing unprecedented growth rate, robust nutrient outputs, and significant ecosystem hydration.",
    details: ["+45% grain yield increase", "-80% water requirement", "Net-negative carbon footprint"]
  }
];

export default function Journey() {
  const [activeStep, setActiveStep] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Interactive visuals state
  const [weatherMode, setWeatherMode] = useState<"drought" | "storm">("drought");
  const [sliderPosition, setSliderPosition] = useState(50);
  const isDragging = useRef(false);

  // References for visual canvases
  const dnaCanvasRef = useRef<HTMLCanvasElement>(null);
  const hudCanvasRef = useRef<HTMLCanvasElement>(null);
  const seedCanvasRef = useRef<HTMLCanvasElement>(null);
  const weatherCanvasRef = useRef<HTMLCanvasElement>(null);

  // 1. DNA Helix Animation (Step 1)
  useEffect(() => {
    if (activeStep !== 1 || !dnaCanvasRef.current) return;
    const canvas = dnaCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let angle = 0;
    const dotsCount = 20;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const radius = 60;
      const spacing = 12;

      ctx.shadowBlur = 10;
      ctx.shadowColor = "rgba(16, 185, 129, 0.5)";

      for (let i = 0; i < dotsCount; i++) {
        const y = cy - (dotsCount * spacing) / 2 + i * spacing;
        const xOffset = Math.sin(angle + i * 0.4) * radius;
        const zOffset = Math.cos(angle + i * 0.4);

        const x1 = cx + xOffset;
        const x2 = cx - xOffset;
        
        const size1 = (zOffset + 1.5) * 3;
        const size2 = (-zOffset + 1.5) * 3;

        // Draw connector
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.max(0.05, (zOffset + 1) * 0.15)})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Node 1 (Green)
        ctx.beginPath();
        ctx.arc(x1, y, size1, 0, Math.PI * 2);
        ctx.fillStyle = zOffset > 0 ? "#10b981" : "#047857";
        ctx.fill();

        // Node 2 (Gold)
        ctx.beginPath();
        ctx.arc(x2, y, size2, 0, Math.PI * 2);
        ctx.fillStyle = zOffset < 0 ? "#f59e0b" : "#b45309";
        ctx.fill();
      }

      angle += 0.02;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [activeStep]);

  // 2. HUD Scan Animation (Step 2)
  useEffect(() => {
    if (activeStep !== 2 || !hudCanvasRef.current) return;
    const canvas = hudCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let scanLineY = 0;
    const values: number[] = Array.from({ length: 15 }, () => Math.random() * 80 + 20);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      // Draw grid
      ctx.strokeStyle = "rgba(16, 185, 129, 0.05)";
      ctx.lineWidth = 1;
      const gridSize = 25;
      for (let x = 0; x < w; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw active sensor lines
      ctx.strokeStyle = "rgba(16, 185, 129, 0.25)";
      ctx.beginPath();
      const stepX = w / (values.length - 1);
      values.forEach((val, idx) => {
        // Fluctuating lines
        if (Math.random() > 0.98) values[idx] = Math.random() * 80 + 20;
        const x = idx * stepX;
        const y = h - (val / 100) * (h - 40) - 20;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Scan HUD line
      ctx.strokeStyle = "rgba(245, 158, 11, 0.4)";
      ctx.lineWidth = 2;
      ctx.shadowBlur = 8;
      ctx.shadowColor = "rgba(245, 158, 11, 0.5)";
      ctx.beginPath();
      ctx.moveTo(0, scanLineY);
      ctx.lineTo(w, scanLineY);
      ctx.stroke();
      ctx.shadowBlur = 0;

      scanLineY = (scanLineY + 1.5) % h;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [activeStep]);

  // 3. Three.js Wireframe Seed (Step 3)
  useEffect(() => {
    if (activeStep !== 3 || !seedCanvasRef.current) return;
    const canvas = seedCanvasRef.current;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 3;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true
    });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);

    // Crystalline seed geometry
    const geometry = new THREE.IcosahedronGeometry(0.8, 1);
    const material = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.6
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Outer ring
    const outerGeo = new THREE.RingGeometry(1.05, 1.1, 32);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.3
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    outerMesh.rotation.x = Math.PI / 3;
    scene.add(outerMesh);

    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      mesh.rotation.x += 0.005;
      mesh.rotation.y += 0.01;
      outerMesh.rotation.z -= 0.003;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!canvas) return;
      camera.aspect = 1;
      camera.updateProjectionMatrix();
      renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      outerGeo.dispose();
      outerMat.dispose();
      renderer.dispose();
    };
  }, [activeStep]);

  // 4. Weather Simulation (Step 4)
  useEffect(() => {
    if (activeStep !== 4 || !weatherCanvasRef.current) return;
    const canvas = weatherCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: { x: number; y: number; speed: number; len: number }[] = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      speed: Math.random() * 4 + 4,
      len: Math.random() * 10 + 10
    }));

    let thermalPulseRadius = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      if (weatherMode === "storm") {
        // Render falling rain particles
        ctx.strokeStyle = "rgba(16, 185, 129, 0.4)";
        ctx.lineWidth = 1;
        particles.forEach((p) => {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + 0.5, p.y + p.len);
          ctx.stroke();

          p.y += p.speed;
          if (p.y > h) {
            p.y = -p.len;
            p.x = Math.random() * w;
          }
        });
      } else {
        // Render drought heatwaves
        ctx.strokeStyle = `rgba(245, 158, 11, ${1 - thermalPulseRadius / (w / 1.5)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, thermalPulseRadius, 0, Math.PI * 2);
        ctx.stroke();

        thermalPulseRadius += 1.5;
        if (thermalPulseRadius > w / 1.5) {
          thermalPulseRadius = 0;
        }

        // Add smaller secondary pulse
        if (thermalPulseRadius > w / 3) {
          ctx.strokeStyle = `rgba(245, 158, 11, ${1 - (thermalPulseRadius - w / 3) / (w / 1.5)})`;
          ctx.beginPath();
          ctx.arc(w / 2, h / 2, thermalPulseRadius - w / 3, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [activeStep, weatherMode]);

  // Step Observer triggers
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px",
      threshold: 0
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const stepId = parseInt(entry.target.getAttribute("data-step-id") || "1");
          setActiveStep(stepId);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const elements = document.querySelectorAll("[data-step-id]");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleSliderMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const offset = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (offset / rect.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <section id="journey" ref={containerRef} className="relative w-full bg-obsidian py-32 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Title */}
        <div className="max-w-3xl mb-20">
          <span className="font-display text-xs font-bold tracking-widest text-emerald-400 uppercase block mb-3">
            Operational Lifecycle
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            THE REVOLUTIONARY JOURNEY
          </h2>
          <p className="mt-4 text-gray-400 font-sans font-light max-w-xl">
            Tracing Aethera Bio's scientific architecture from baseline genomics isolation to verified global abundance yields.
          </p>
        </div>

        {/* Storytelling Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative">
          
          {/* Left Side: Sticky Visual Box */}
          <div className="hidden lg:block sticky top-32 w-full aspect-[4/3] rounded-2xl overflow-hidden glass-card z-20">
            <div className="absolute inset-0 bg-glass-gradient pointer-events-none" />
            
            <AnimatePresence mode="wait">
              {activeStep === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full h-full flex flex-col justify-center items-center p-8"
                >
                  <canvas ref={dnaCanvasRef} width={400} height={300} className="max-w-full" />
                  <span className="text-[10px] font-display font-bold text-emerald-400 tracking-widest uppercase mt-4">
                    Base Genomes Real-Time DNA Mapping
                  </span>
                </motion.div>
              )}

              {activeStep === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full flex flex-col justify-center items-center p-8"
                >
                  <canvas ref={hudCanvasRef} width={400} height={260} className="w-full" />
                  <span className="text-[10px] font-display font-bold text-gold-400 tracking-widest uppercase mt-4">
                    AI Predictor Gradients & Fluid Metrics
                  </span>
                </motion.div>
              )}

              {activeStep === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, rotate: -10 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 10 }}
                  className="w-full h-full flex flex-col justify-center items-center p-8"
                >
                  <canvas ref={seedCanvasRef} className="w-[280px] h-[280px]" />
                  <span className="text-[10px] font-display font-bold text-emerald-400 tracking-widest uppercase">
                    3D Crystalline Plant Root Capsule
                  </span>
                </motion.div>
              )}

              {activeStep === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full flex flex-col justify-center items-center p-8"
                >
                  {/* Tabs */}
                  <div className="flex gap-4 mb-6 relative z-30">
                    <button
                      onClick={() => setWeatherMode("drought")}
                      className={`px-4 py-1.5 rounded-full text-[10px] font-display font-bold tracking-widest uppercase transition-all duration-300 ${
                        weatherMode === "drought"
                          ? "bg-gold-500 text-obsidian shadow-neon-gold"
                          : "border border-white/10 text-gray-400 hover:text-white"
                      }`}
                    >
                      Drought
                    </button>
                    <button
                      onClick={() => setWeatherMode("storm")}
                      className={`px-4 py-1.5 rounded-full text-[10px] font-display font-bold tracking-widest uppercase transition-all duration-300 ${
                        weatherMode === "storm"
                          ? "bg-emerald-500 text-obsidian shadow-neon-green"
                          : "border border-white/10 text-gray-400 hover:text-white"
                      }`}
                    >
                      Deluge
                    </button>
                  </div>
                  
                  <canvas ref={weatherCanvasRef} width={400} height={220} className="w-full" />
                  
                  <span className="text-[10px] font-display font-bold text-gray-400 tracking-widest uppercase mt-4">
                    Weather chamber stress simulator
                  </span>
                </motion.div>
              )}

              {activeStep === 5 && (
                <motion.div
                  key="step-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full flex flex-col justify-center items-center p-8 select-none"
                >
                  {/* Slider Element */}
                  <div
                    className="relative w-full aspect-[16/9] border border-white/5 rounded-xl overflow-hidden cursor-ew-resize"
                    onMouseMove={handleSliderMove}
                    onTouchMove={handleSliderMove}
                    onMouseDown={() => { isDragging.current = true; }}
                    onMouseUp={() => { isDragging.current = false; }}
                    onTouchStart={() => { isDragging.current = true; }}
                    onTouchEnd={() => { isDragging.current = false; }}
                    onMouseLeave={() => { isDragging.current = false; }}
                  >
                    {/* Control Crop (Left / Background) */}
                    <div className="absolute inset-0 bg-[#0e0a05] flex items-center justify-center p-4">
                      <div className="text-center">
                        {/* Control Leaf drawing */}
                        <svg className="w-24 h-24 mx-auto mb-2 text-gold-900/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                          <path d="M12 2C12 2 4 10 4 16C4 19.3 6.7 22 10 22C12.5 22 14 20 15 19C17 21 20 20 20 20C20 20 20 16 18 14C20 8 12 2 12 2Z" />
                        </svg>
                        <p className="text-[10px] font-mono tracking-widest text-gold-500 uppercase">Control: Cellular collapse</p>
                      </div>
                    </div>

                    {/* Aethera Crop (Right / Foreground sliding overlay) */}
                    <div
                      className="absolute inset-y-0 right-0 bg-[#06140c] overflow-hidden flex items-center justify-center p-4 border-l border-emerald-500"
                      style={{ left: `${sliderPosition}%` }}
                    >
                      {/* Negative translate so contents remain centered */}
                      <div
                        className="absolute w-full h-full flex items-center justify-center"
                        style={{
                          width: "100%",
                          left: `-${sliderPosition}%`,
                          transform: `translateX(${sliderPosition}%)`
                        }}
                      >
                        <div className="text-center">
                          <svg className="w-24 h-24 mx-auto mb-2 text-emerald-400 drop-shadow-neon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M12 2C12 2 4 10 4 16C4 19.3 6.7 22 10 22C12.5 22 14 20 15 19C17 21 20 20 20 20C20 20 20 16 18 14C20 8 12 2 12 2Z" />
                          </svg>
                          <p className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase">Aethera: Strengthened cell matrix</p>
                        </div>
                      </div>
                    </div>

                    {/* Handle bar */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-white z-40 pointer-events-none"
                      style={{ left: `${sliderPosition}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-display font-bold text-gray-400 tracking-widest uppercase mt-4">
                    Drag slider to evaluate physiological outcomes
                  </span>
                </motion.div>
              )}

              {activeStep === 6 && (
                <motion.div
                  key="step-6"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="w-full h-full flex flex-col justify-center p-8 gap-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-2xl font-display font-bold text-emerald-400">+45%</span>
                      <p className="text-[10px] font-sans text-gray-400 uppercase mt-1">Grain output yield</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-2xl font-display font-bold text-emerald-400">-80%</span>
                      <p className="text-[10px] font-sans text-gray-400 uppercase mt-1">Water supply intake</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-2xl font-display font-bold text-gold-400">Net-Neg</span>
                      <p className="text-[10px] font-sans text-gray-400 uppercase mt-1">CO2 capture imprint</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                      <span className="text-2xl font-display font-bold text-emerald-400">Zero</span>
                      <p className="text-[10px] font-sans text-gray-400 uppercase mt-1">Somatic gene leakage</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-display font-bold text-gold-400 tracking-widest uppercase text-center mt-2">
                    Verified Bio-performance Outputs
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Side: Scrollable timeline cards */}
          <div className="flex flex-col gap-24 relative pl-8 sm:pl-12">
            
            {/* Vertical Progress Line */}
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/5">
              <motion.div
                className="w-full bg-gradient-to-b from-emerald-500 to-gold-400 origin-top"
                style={{
                  height: `${((activeStep - 1) / (steps.length - 1)) * 100}%`,
                  transition: "height 0.4s ease-out"
                }}
              />
            </div>

            {steps.map((step) => {
              const isActive = activeStep === step.id;
              
              return (
                <div
                  key={step.id}
                  data-step-id={step.id}
                  className={`relative flex flex-col items-start transition-all duration-500 ${
                    isActive ? "opacity-100 scale-100" : "opacity-45 scale-98 blur-[0.5px]"
                  }`}
                >
                  {/* Timeline Node marker */}
                  <div className={`absolute -left-8 sm:-left-12 top-0 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-500 ${
                    isActive
                      ? "bg-obsidian border-emerald-400 text-emerald-400 shadow-neon-green"
                      : "bg-obsidian border-white/10 text-gray-600"
                  }`}>
                    <span className="text-[9px] font-display font-bold">{step.id}</span>
                  </div>

                  {/* Mobile viewer block (only shown when screen matches mobile layout) */}
                  <div className="lg:hidden w-full aspect-[4/3] rounded-xl overflow-hidden glass-card my-6 relative flex items-center justify-center p-4">
                    {step.id === 1 && <canvas width={280} height={200} className="w-auto h-full opacity-60" ref={step.id === activeStep ? dnaCanvasRef : null} />}
                    {step.id === 2 && <canvas width={280} height={180} className="w-full h-auto opacity-60" ref={step.id === activeStep ? hudCanvasRef : null} />}
                    {step.id === 3 && <canvas className="w-[180px] h-[180px] opacity-60" ref={step.id === activeStep ? seedCanvasRef : null} />}
                    {step.id === 4 && <canvas width={280} height={180} className="w-full h-auto opacity-60" ref={step.id === activeStep ? weatherCanvasRef : null} />}
                    {step.id === 5 && (
                      <div className="text-center p-4 border border-emerald-500/20 bg-emerald-500/5 rounded-lg">
                        <span className="text-xs font-display font-bold text-emerald-400 uppercase">Interactive Validation</span>
                        <p className="text-[10px] text-gray-400 mt-2">Mobile interactive comparison available on desktop devices.</p>
                      </div>
                    )}
                    {step.id === 6 && (
                      <div className="grid grid-cols-2 gap-2 w-full">
                        <div className="p-2 rounded bg-white/5 border border-white/5 text-center">
                          <span className="text-lg font-display font-bold text-emerald-400">+45%</span>
                        </div>
                        <div className="p-2 rounded bg-white/5 border border-white/5 text-center">
                          <span className="text-lg font-display font-bold text-emerald-400">-80%</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Text Details */}
                  <span className="font-display text-[10px] font-bold tracking-widest text-gold-400 uppercase mb-1">
                    {step.subtitle}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-4">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed mb-6">
                    {step.description}
                  </p>

                  {/* Custom spec cards */}
                  <div className="flex flex-col gap-2 w-full">
                    {step.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-3 py-1 border-b border-white/5 text-[11px] sm:text-xs font-sans text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}
