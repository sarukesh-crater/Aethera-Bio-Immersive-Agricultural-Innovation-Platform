"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  organization: string;
  metric: string;
  metricLabel: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Aethera Bio's crop systems completely saved our southern grain outputs during the severe heat stress cycles. Witnessing crop yields maintain normal curves with eighty percent less hydration felt like scientific magic.",
    author: "Dr. Aris Thorne",
    role: "Director of Agronomy",
    organization: "EuroGrain Consortium",
    metric: "+38% Yield",
    metricLabel: "Under Heat stress"
  },
  {
    id: 2,
    quote: "Soil reclamation in the Cerrado was traditionally a multi-decade process requiring massive chemical additions. Aethera's bio-capsules thrive in high-salinity acidic soils natively, restoring local biodiversity.",
    author: "Gabriela Mendes",
    role: "Co-Founder",
    organization: "Cerrado BioTech Solutions",
    metric: "98% Reclamation",
    metricLabel: "Without Fertilizers"
  },
  {
    id: 3,
    quote: "The quantum biophysics data from our validation testing shows a massive leap in energy conversion. Aethera's plants harvest solar spectra with unprecedented efficiency, translating directly to rapid root structures.",
    author: "Dr. Kenji Tanaka",
    role: "Professor of Biophysics",
    organization: "Tokyo Institute of Agritech",
    metric: "+34% Energy",
    metricLabel: "Photosynthetic Delta"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto rotate every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="relative w-full bg-obsidian-light py-32 border-b border-white/5">
      {/* Background blurs */}
      <div className="absolute top-[30%] left-[10%] w-[30vw] h-[30vw] bg-emerald-500/5 rounded-full blur-[125px] pointer-events-none z-0" />
      <div className="absolute bottom-[25%] right-[5%] w-[35vw] h-[35vw] bg-gold-600/5 rounded-full blur-[140px] pointer-events-none z-0" />

      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="font-display text-xs font-bold tracking-widest text-gold-400 uppercase block mb-3">
            Global Alignment
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            PARTNER VALIDATIONS
          </h2>
          <p className="mt-4 text-gray-400 font-sans font-light">
            Insights from agronomy leaders, biophysics institutions, and large-scale soil reclamation partners.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full min-h-[350px] sm:min-h-[280px]">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="glass-card p-8 sm:p-12 border border-white/5 bg-glass-emerald flex flex-col md:flex-row gap-8 items-center justify-between"
            >
              {/* Quote details (Left) */}
              <div className="flex-1">
                <Quote className="w-10 h-10 text-emerald-500/20 mb-6" />
                <blockquote className="text-sm sm:text-lg text-gray-300 font-sans font-light leading-relaxed mb-6 italic">
                  "{testimonials[activeIndex].quote}"
                </blockquote>
                <div>
                  <h4 className="text-base font-display font-bold text-white">
                    {testimonials[activeIndex].author}
                  </h4>
                  <p className="text-xs text-gray-500 font-sans mt-0.5">
                    {testimonials[activeIndex].role}, <span className="text-emerald-400">{testimonials[activeIndex].organization}</span>
                  </p>
                </div>
              </div>

              {/* Side Metric Badge (Right) */}
              <div className="w-full md:w-auto min-w-[180px] p-6 rounded-2xl bg-white/5 border border-white/5 text-center flex flex-col justify-center">
                <span className="text-3xl font-display font-bold text-gold-400 drop-shadow-neon">
                  {testimonials[activeIndex].metric}
                </span>
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mt-2">
                  {testimonials[activeIndex].metricLabel}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Manual Arrow Controls */}
          <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-6 z-30">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-white/10 hover:border-emerald-500/50 hover:bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx ? "w-6 bg-gold-400" : "bg-white/10 hover:bg-white/20"
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-white/10 hover:border-emerald-500/50 hover:bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
