"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Leaf } from "lucide-react";

const navItems = [
  { name: "Initiative", href: "#hero" },
  { name: "The Journey", href: "#journey" },
  { name: "Data Center", href: "#data" },
  { name: "Showcase", href: "#showcase" },
  { name: "Global Map", href: "#map" },
  { name: "Research Lab", href: "#lab" }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 sm:px-8 py-4 transition-all duration-300">
      <nav className={`max-w-7xl mx-auto flex items-center justify-between px-6 py-3 rounded-full border transition-all duration-500 ${
        isScrolled
          ? "bg-obsidian/75 backdrop-blur-lg border-emerald-500/10 shadow-glass-md"
          : "bg-transparent border-transparent"
      }`}>
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            className="w-8.5 h-8.5 rounded-full bg-gradient-to-tr from-emerald-500 to-gold-400 flex items-center justify-center shadow-neon-green"
          >
            <Leaf className="w-4.5 h-4.5 text-obsidian" />
          </motion.div>
          <span className="font-display font-bold text-sm sm:text-base tracking-widest bg-gradient-to-r from-white via-emerald-100 to-gold-200 bg-clip-text text-transparent group-hover:opacity-85 transition-opacity">
            AETHERA <span className="text-gold-400 font-light">BIO</span>
          </span>
        </a>

        {/* Desktop Menu Linkage */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-[10px] sm:text-xs font-display tracking-widest text-gray-400 hover:text-emerald-400 transition-colors uppercase relative py-1 group"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Call to Action Button */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            data-cursor="explore"
            className="relative px-5 py-2.5 rounded-full overflow-hidden border border-emerald-500/30 group text-xs font-display tracking-widest uppercase transition-all duration-300 hover:border-gold-400 hover:shadow-neon-gold"
          >
            <span className="relative z-10 text-white group-hover:text-gold-300 transition-colors">Launch Portal</span>
            <span className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-1.5 text-gray-400 hover:text-white transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
        </button>
      </nav>

      {/* Mobile Menu Overlay Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="absolute top-20 left-4 right-4 bg-obsidian-light border border-white/5 shadow-glass-md rounded-3xl p-6 md:hidden backdrop-blur-xl z-50"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-display tracking-widest text-gray-300 hover:text-emerald-400 transition-colors uppercase py-3.5 border-b border-white/5"
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-4 w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-gold-500 hover:from-emerald-500 hover:to-gold-400 text-center font-display text-xs font-bold tracking-widest uppercase text-obsidian transition-colors shadow-neon-green"
              >
                Launch Portal
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
