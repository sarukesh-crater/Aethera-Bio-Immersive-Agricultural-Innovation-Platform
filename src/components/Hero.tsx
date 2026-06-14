"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";
import { ArrowDown, Flame, ShieldCheck } from "lucide-react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Set up sizing
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // Scene & Perspective camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(70, width / height, 0.1, 1000);
    camera.position.z = 5.5;

    // WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particle Group 1: Bioluminescent DNA/Gene Nodes (Emerald Green)
    const greenCount = 140;
    const greenGeo = new THREE.BufferGeometry();
    const greenPos = new Float32Array(greenCount * 3);
    const greenVel = new Float32Array(greenCount * 3);
    
    for (let i = 0; i < greenCount * 3; i += 3) {
      greenPos[i] = (Math.random() - 0.5) * 11;
      greenPos[i + 1] = (Math.random() - 0.5) * 9;
      greenPos[i + 2] = (Math.random() - 0.5) * 5;
      
      greenVel[i] = (Math.random() - 0.5) * 0.006;
      greenVel[i + 1] = (Math.random() - 0.5) * 0.006;
      greenVel[i + 2] = (Math.random() - 0.5) * 0.006;
    }
    
    greenGeo.setAttribute("position", new THREE.BufferAttribute(greenPos, 3));
    
    const greenMat = new THREE.PointsMaterial({
      color: 0x10b981,
      size: 0.14,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });
    
    const greenParticles = new THREE.Points(greenGeo, greenMat);
    scene.add(greenParticles);

    // Particle Group 2: Amber Solar Yield Dust (Gold)
    const goldCount = 280;
    const goldGeo = new THREE.BufferGeometry();
    const goldPos = new Float32Array(goldCount * 3);
    const goldVel = new Float32Array(goldCount * 3);

    for (let i = 0; i < goldCount * 3; i += 3) {
      goldPos[i] = (Math.random() - 0.5) * 13;
      goldPos[i + 1] = (Math.random() - 0.5) * 11;
      goldPos[i + 2] = (Math.random() - 0.5) * 6;

      goldVel[i] = (Math.random() - 0.5) * 0.008;
      // Force slow upward drift representing solar-thermal columns
      goldVel[i + 1] = Math.random() * 0.007 + 0.003;
      goldVel[i + 2] = (Math.random() - 0.5) * 0.008;
    }

    goldGeo.setAttribute("position", new THREE.BufferAttribute(goldPos, 3));
    
    const goldMat = new THREE.PointsMaterial({
      color: 0xf59e0b,
      size: 0.05,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });

    const goldParticles = new THREE.Points(goldGeo, goldMat);
    scene.add(goldParticles);

    // Interactive mouse positioning
    let mouse = { x: 0, y: 0 };
    let targetMouse = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", onMouseMove);

    // Render loop
    const clock = new THREE.Clock();
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Damp mouse vectors
      mouse.x += (targetMouse.x - mouse.x) * 0.04;
      mouse.y += (targetMouse.y - mouse.y) * 0.04;

      const elapsed = clock.getElapsedTime();

      // Update Emerald Nodes
      const greenPositions = greenParticles.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < greenCount * 3; i += 3) {
        greenPositions[i] += greenVel[i];
        greenPositions[i + 1] += greenVel[i + 1];
        greenPositions[i + 2] += greenVel[i + 2];

        // Boundary bounce
        if (Math.abs(greenPositions[i]) > 7.5) greenVel[i] *= -1;
        if (Math.abs(greenPositions[i + 1]) > 5.5) greenVel[i + 1] *= -1;
        
        greenPositions[i] += Math.sin(elapsed * 0.5 + i) * 0.0008;

        // Interaction with mouse pointer
        const dx = greenPositions[i] - mouse.x * 6;
        const dy = greenPositions[i + 1] - mouse.y * 4.5;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 1.8) {
          greenPositions[i] += dx * 0.012;
          greenPositions[i + 1] += dy * 0.012;
        }
      }
      greenParticles.geometry.attributes.position.needsUpdate = true;

      // Update Gold Dust
      const goldPositions = goldParticles.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < goldCount * 3; i += 3) {
        goldPositions[i] += goldVel[i];
        goldPositions[i + 1] += goldVel[i + 1];
        goldPositions[i + 2] += goldVel[i + 2];

        // Recirculate top-out drift
        if (goldPositions[i + 1] > 6) {
          goldPositions[i + 1] = -6;
          goldPositions[i] = (Math.random() - 0.5) * 13;
        }
        if (Math.abs(goldPositions[i]) > 8) goldVel[i] *= -1;
        
        // Push from mouse
        const dx = goldPositions[i] - mouse.x * 6;
        const dy = goldPositions[i + 1] - mouse.y * 4.5;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 1.2) {
          goldPositions[i] += dx * 0.018;
          goldPositions[i + 1] += dy * 0.018;
        }
      }
      goldParticles.geometry.attributes.position.needsUpdate = true;

      // Rotate camera very slightly based on cursor tracking
      camera.position.x += (mouse.x * 0.4 - camera.position.x) * 0.05;
      camera.position.y += (mouse.y * 0.4 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!canvasRef.current) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", handleResize);
      greenGeo.dispose();
      greenMat.dispose();
      goldGeo.dispose();
      goldMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section id="hero" className="relative w-full min-h-screen overflow-hidden bg-obsidian flex flex-col justify-center items-center px-4 sm:px-8 py-24 z-10">
      {/* High-Performance Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Atmospheric lighting layers */}
      <div className="absolute top-[15%] left-[5%] w-[35vw] h-[35vw] bg-emerald-500/10 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[15%] right-[5%] w-[40vw] h-[40vw] bg-gold-600/5 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Ambient Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.015)_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl text-center flex flex-col items-center">
        {/* Futuristic Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 px-4.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-display text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-8 shadow-neon-green"
        >
          <Flame className="w-3.5 h-3.5" /> Cultivating the Next Era of Biotech
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-6xl md:text-8xl font-display font-bold tracking-tight text-white mb-6 leading-none"
        >
          <span className="block mb-3">RE-ENGINEERING</span>
          <span className="bg-gradient-to-r from-emerald-400 via-emerald-100 to-gold-400 bg-clip-text text-transparent text-glow-green">
            PLANETARY RESILIENCE
          </span>
        </motion.h1>

        {/* Subtitle description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl text-sm sm:text-base md:text-lg text-gray-400 font-sans font-light leading-relaxed mb-10 px-4"
        >
          Aethera Bio merges atmospheric gene intelligence with quantum biophysics, developing ultra-resilient agricultural platforms designed to feed a changing world.
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <a
            href="#journey"
            data-cursor="explore"
            className="w-full sm:w-auto text-center px-8 py-4 rounded-full bg-gradient-to-r from-emerald-600 to-gold-500 hover:from-emerald-500 hover:to-gold-400 text-obsidian font-display text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-neon-green hover:scale-103"
          >
            Explore Platform
          </a>
          <a
            href="#lab"
            data-cursor="view"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/10 hover:border-emerald-500/50 hover:bg-white/5 text-white font-display text-xs font-bold tracking-widest uppercase transition-all duration-300"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Enter Research Lab
          </a>
        </motion.div>
      </div>

      {/* Parallax field contours at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[25vh] overflow-hidden pointer-events-none z-0 opacity-35">
        <svg
          viewBox="0 0 1440 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 w-full min-w-[1200px] left-1/2 -translate-x-1/2 h-full object-cover"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120C150 145 300 105 480 135C660 165 840 185 1020 155C1200 125 1350 145 1440 155V200H0V120Z"
            fill="#030704"
          />
          <path
            d="M0 150C200 125 400 175 600 145C800 115 1000 165 1200 135C1300 120 1390 135 1440 140V200H0V150Z"
            fill="#050e09"
            stroke="#10b981"
            strokeWidth="0.5"
            strokeOpacity="0.15"
          />
          <path
            d="M0 175C300 150 600 195 900 170C1200 145 1350 175 1440 180V200H0V175Z"
            fill="#07140b"
            stroke="#f59e0b"
            strokeWidth="0.5"
            strokeOpacity="0.15"
          />
        </svg>
      </div>

      {/* Down indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        className="absolute bottom-6 flex flex-col items-center gap-1.5 text-gray-500 text-[9px] font-display font-bold tracking-widest uppercase select-none cursor-pointer"
        onClick={() => {
          const section = document.getElementById("journey");
          if (section) section.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span>Discover Bio-Tech</span>
        <ArrowDown className="w-3.5 h-3.5 text-emerald-400" />
      </motion.div>
    </section>
  );
}
