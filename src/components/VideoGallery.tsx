"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, Volume2, Clock, Landmark, Trees } from "lucide-react";

interface Story {
  id: number;
  title: string;
  category: string;
  duration: string;
  scientist: string;
  location: string;
  summary: string;
  carbonImpact: string;
  biotechMetric: string;
}

const stories: Story[] = [
  {
    id: 1,
    title: "The Sahara Reclamation Initiative",
    category: "Arid Colonization",
    duration: "4:12 min",
    scientist: "Dr. Elena Rostova",
    location: "Sudan Sahel Zone",
    summary: "Documenting the deployment of Aethera-9 Arid Barley in depleted sub-desert environments, establishing local food production with zero irrigation.",
    carbonImpact: "14.2 Tons CO2/ha/yr",
    biotechMetric: "Soil moisture retention: +280%"
  },
  {
    id: 2,
    title: "Atmospheric Carbon Reversal",
    category: "Carbon Sequestration",
    duration: "6:45 min",
    scientist: "Dr. Marcus Vance",
    location: "Iowa Plains, USA",
    summary: "A deep dive into the enzymes embedded in Gen-V Maize. Discover how root nodes convert atmospheric gas directly into stable solid mineral carbonates.",
    carbonImpact: "38.5 Tons CO2/ha/yr",
    biotechMetric: "Root carbon conversion: +320%"
  },
  {
    id: 3,
    title: "Cerrado Biome Restoration",
    category: "Soil Acid Desensitization",
    duration: "5:20 min",
    scientist: "Prof. Thiago Silva",
    location: "Mato Grosso, Brazil",
    summary: "Visualizing our desensitized soybean strains thriving in high-salinity and high-aluminum acidic soils without fertilizer supplements.",
    carbonImpact: "22.0 Tons CO2/ha/yr",
    biotechMetric: "Aluminum toxicity blockage: 99.1%"
  }
];

export default function VideoGallery() {
  const [activeStory, setActiveStory] = useState<Story>(stories[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Waveform canvas loop
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let offset = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;
      const midY = h / 2;

      ctx.shadowBlur = 8;
      ctx.shadowColor = "rgba(16, 185, 129, 0.4)";

      // Draw background scan lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
      ctx.lineWidth = 1;
      for (let y = 10; y < h; y += 15) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw glowing soundwave nodes
      ctx.strokeStyle = isPlaying ? "#10b981" : "rgba(16, 185, 129, 0.4)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      const barWidth = 3;
      const spacing = 4;
      const count = Math.floor(w / (barWidth + spacing));

      for (let i = 0; i < count; i++) {
        const x = i * (barWidth + spacing);
        // Generates organic wave height
        const factor = isPlaying ? Math.sin(offset + i * 0.15) * Math.cos(offset * 0.5 + i * 0.05) : 0.1;
        const amplitude = Math.abs(factor) * (h * 0.35) + 3;
        
        ctx.fillStyle = isPlaying 
          ? `rgba(16, 185, 129, ${0.4 + Math.abs(factor) * 0.6})` 
          : "rgba(16, 185, 129, 0.25)";

        ctx.fillRect(x, midY - amplitude, barWidth, amplitude * 2);
      }

      if (isPlaying) {
        offset += 0.08;
        setPlaybackTime((prev) => (prev < 100 ? prev + 0.05 : 0));
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  return (
    <section id="gallery" className="relative w-full bg-obsidian py-32 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <span className="font-display text-xs font-bold tracking-widest text-emerald-400 uppercase block mb-3">
            Field Documentaries
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            BIOMASS IMPACT STORIES
          </h2>
          <p className="mt-4 text-gray-400 font-sans font-light max-w-xl">
            Watch real outcomes from Aethera Bio deployments. Witness local agricultural revitalization across global drylands.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* L: Selection Panel (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {stories.map((story) => {
              const isActive = activeStory.id === story.id;
              
              return (
                <button
                  key={story.id}
                  onClick={() => {
                    setActiveStory(story);
                    setIsPlaying(false);
                    setPlaybackTime(0);
                  }}
                  className={`text-left p-6 rounded-2xl border transition-all duration-500 cursor-pointer ${
                    isActive
                      ? "bg-obsidian-light border-emerald-500/25 shadow-neon-green bg-glass-emerald"
                      : "bg-transparent border-white/5 hover:border-white/10"
                  }`}
                >
                  <span className={`text-[9px] font-display font-bold tracking-widest uppercase mb-1.5 block ${
                    isActive ? "text-emerald-400" : "text-gray-500"
                  }`}>
                    {story.category}
                  </span>
                  <h4 className="text-sm sm:text-base font-display font-bold text-white mb-2 leading-tight">
                    {story.title}
                  </h4>
                  <p className="text-xs text-gray-400 font-sans font-light line-clamp-2 leading-relaxed">
                    {story.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* R: Player HUD Viewport (8 Columns) */}
          <div className="lg:col-span-8 w-full flex flex-col">
            <div className="glass-card p-6 sm:p-8 border border-white/5 bg-glass-gold flex-1 flex flex-col justify-between relative overflow-hidden">
              {/* Radar contours overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(16,185,129,0.02)_0%,transparent_60%)] pointer-events-none" />

              {/* Main player box screen */}
              <div className="relative w-full aspect-[16/9] bg-[#030805] rounded-xl border border-white/5 overflow-hidden flex flex-col justify-between p-6">
                
                {/* HUD Header Details */}
                <div className="flex justify-between items-center text-[8px] font-mono text-gray-500 uppercase tracking-widest z-10">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Live playback feed</span>
                  </div>
                  <span>Resolution: 1080p | 60FPS</span>
                </div>

                {/* Simulated Screen Body */}
                <div className="absolute inset-0 flex flex-col justify-center items-center p-8 z-0">
                  <AnimatePresence mode="wait">
                    {!isPlaying ? (
                      <motion.button
                        key="play-btn"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={() => setIsPlaying(true)}
                        className="w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-500 to-gold-400 flex items-center justify-center text-obsidian shadow-neon-green cursor-pointer hover:scale-105 transition-transform"
                      >
                        <Play className="w-6 h-6 fill-obsidian ml-1" />
                      </motion.button>
                    ) : (
                      <motion.div
                        key="playing-hud"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="w-full h-full flex flex-col justify-center items-center"
                      >
                        {/* Interactive scanning animation */}
                        <div className="w-24 h-24 rounded-full border border-emerald-500/20 flex items-center justify-center relative">
                          <div className="absolute inset-2 rounded-full border border-gold-500/10 animate-spin" style={{ animationDuration: "8s" }} />
                          <div className="w-4 h-4 rounded-full bg-emerald-500/20 animate-ping" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Animated Audio/Frequency Canvas */}
                <div className="w-full h-[60px] relative z-10 opacity-70">
                  <canvas ref={canvasRef} className="w-full h-full" />
                </div>

                {/* Player HUD Footer Details */}
                <div className="flex justify-between items-center z-10 border-t border-white/5 pt-4">
                  
                  {/* Playback Controls */}
                  <div className="flex items-center gap-4 text-gray-400">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => {
                        setIsPlaying(false);
                        setPlaybackTime(0);
                      }}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                    <Volume2 className="w-4 h-4" />
                  </div>

                  {/* Progress tracker */}
                  <div className="flex-1 max-w-[200px] sm:max-w-[300px] h-1 bg-white/5 rounded-full overflow-hidden mx-4">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-gold-400 transition-all duration-300"
                      style={{ width: `${playbackTime}%` }}
                    />
                  </div>

                  <span className="text-[10px] font-mono text-gray-400">
                    {activeStory.duration}
                  </span>
                </div>
              </div>

              {/* Story Details Card Metadata */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/5 pt-6 text-xs font-sans">
                
                {/* Meta L */}
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3 text-gray-300">
                    <Clock className="w-4.5 h-4.5 text-gold-400" />
                    <div>
                      <span className="text-[9px] text-gray-500 block uppercase">Lead researcher</span>
                      <span className="font-bold">{activeStory.scientist}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 text-gray-300">
                    <Landmark className="w-4.5 h-4.5 text-gold-400" />
                    <div>
                      <span className="text-[9px] text-gray-500 block uppercase">Deployment site</span>
                      <span className="font-bold">{activeStory.location}</span>
                    </div>
                  </div>
                </div>

                {/* Meta R */}
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3 text-gray-300">
                    <Trees className="w-4.5 h-4.5 text-emerald-400" />
                    <div>
                      <span className="text-[9px] text-gray-500 block uppercase">Annual carbon capture</span>
                      <span className="font-bold text-emerald-400">{activeStory.carbonImpact}</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded bg-emerald-500/5 border border-emerald-500/10 text-[10px] font-mono text-emerald-400">
                    {activeStory.biotechMetric}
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
