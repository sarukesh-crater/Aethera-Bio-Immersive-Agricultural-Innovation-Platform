"use client";

import { useState } from "react";
import { Leaf, Github, Twitter, Linkedin, Send, Mail } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative w-full bg-obsidian-light border-t border-white/5 pt-20 pb-10 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Col 1: Brand Info (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <a href="#hero" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-gold-400 flex items-center justify-center">
                <Leaf className="w-4 h-4 text-obsidian" />
              </div>
              <span className="font-display font-bold text-base tracking-widest text-white">
                AETHERA <span className="text-gold-400 font-light">BIO</span>
              </span>
            </a>
            <p className="text-xs text-gray-400 font-sans font-light leading-relaxed max-w-sm">
              Re-engineering crop resilience and biosystem dynamics through atmospheric genetic intelligence and quantum bio-agriculture.
            </p>
            <div className="flex items-center gap-4 text-gray-400">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold-400 transition-colors">
                <Twitter className="w-4.5 h-4.5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">
                <Linkedin className="w-4.5 h-4.5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                <Github className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Col 2: Research Divisions (2 Columns) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-[10px] font-display font-bold text-white uppercase tracking-widest border-b border-white/5 pb-2">
              Divisions
            </h4>
            <div className="flex flex-col gap-2 text-xs font-sans text-gray-400">
              <a href="#lab" className="hover:text-emerald-400 transition-colors">Genomics Lab</a>
              <a href="#lab" className="hover:text-emerald-400 transition-colors">Quantum Physics</a>
              <a href="#lab" className="hover:text-emerald-400 transition-colors">Rhizosphere Probe</a>
              <a href="#showcase" className="hover:text-emerald-400 transition-colors">Seed Engineering</a>
            </div>
          </div>

          {/* Col 3: Active Deployments (2 Columns) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-[10px] font-display font-bold text-white uppercase tracking-widest border-b border-white/5 pb-2">
              Deployments
            </h4>
            <div className="flex flex-col gap-2 text-xs font-sans text-gray-400">
              <a href="#map" className="hover:text-gold-400 transition-colors">Midwest Corn Belt</a>
              <a href="#map" className="hover:text-gold-400 transition-colors">Cerrado Biome</a>
              <a href="#map" className="hover:text-gold-400 transition-colors">Loire Valley</a>
              <a href="#map" className="hover:text-gold-400 transition-colors">Mekong Delta</a>
            </div>
          </div>

          {/* Col 4: Newsletter Signup (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h4 className="text-[10px] font-display font-bold text-white uppercase tracking-widest border-b border-white/5 pb-2">
              Bi-Weekly Telemetry Reports
            </h4>
            <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
              Subscribe to receive updates on stress chamber benchmarks, field trial indexes, and molecular sequencing launches.
            </p>
            
            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="flex gap-2 mt-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter secure email"
                    className="glass-input text-xs pl-10 w-full"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4.5 rounded-xl bg-gradient-to-tr from-emerald-600 to-gold-500 hover:from-emerald-500 hover:to-gold-400 text-obsidian flex items-center justify-center cursor-pointer transition-colors shadow-neon-green"
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="mt-2 p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/15 text-[11px] font-mono text-emerald-400 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>Subscription Secured. Tunnel Established.</span>
              </div>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Aethera Bio Systems. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Protocol</a>
            <a href="#" className="hover:text-white transition-colors">USDA Compliance</a>
            <a href="#" className="hover:text-white transition-colors">Security Keys</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
