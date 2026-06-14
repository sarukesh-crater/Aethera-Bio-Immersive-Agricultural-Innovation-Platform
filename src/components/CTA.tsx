"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, ShieldAlert, Sparkles, Send } from "lucide-react";

export default function CTA() {
  const [formData, setFormData] = useState({
    name: "",
    org: "",
    email: "",
    region: "North America",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setStatus("submitting");

    // Simulate secure telemetry linkage setup
    setTimeout(() => {
      setStatus("success");
    }, 2000);
  };

  return (
    <section id="contact" className="relative w-full bg-obsidian py-32 border-b border-white/5 overflow-hidden">
      {/* Background neon blurs */}
      <div className="absolute top-[30%] left-[10%] w-[35vw] h-[35vw] bg-emerald-500/10 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[30vw] h-[30vw] bg-gold-600/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* L: Tagline Pitch (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-center text-left">
            <span className="font-display text-xs font-bold tracking-widest text-emerald-400 uppercase block mb-3">
              Deployment Portal
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-none mb-6">
              INITIATE <br />
              <span className="bg-gradient-to-r from-emerald-400 to-gold-400 bg-clip-text text-transparent text-glow-green">
                ATMOSPHERIC ALLIANCE
              </span>
            </h2>
            <p className="text-sm sm:text-base text-gray-400 font-sans font-light leading-relaxed mb-8">
              Ready to deploy Aethera Bio crop lines in your agricultural zone? Submit your telemetry requirements. Our scientific divisions are standing by to engineer your localized crop resilience parameters.
            </p>

            <div className="flex flex-col gap-4 text-xs font-mono text-gray-400">
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Custom genetics optimized for your climate zone</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldAlert className="w-4 h-4 text-gold-400" />
                <span>Zero off-target gene leakage parameters guaranteed</span>
              </div>
            </div>
          </div>

          {/* R: Form Console (7 Columns) */}
          <div className="lg:col-span-7 w-full">
            <div className="glass-card p-8 border border-white/5 bg-glass-gold relative overflow-hidden">
              
              <AnimatePresence mode="wait">
                {status !== "success" ? (
                  <motion.form
                    key="portal-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                          Contact Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Dr. Sarah Jenkins"
                          className="glass-input text-xs"
                          disabled={status === "submitting"}
                        />
                      </div>
                      
                      {/* Organization */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="org" className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                          Organization
                        </label>
                        <input
                          id="org"
                          type="text"
                          value={formData.org}
                          onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                          placeholder="Global Agri-Corp"
                          className="glass-input text-xs"
                          disabled={status === "submitting"}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Email */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                          Secure Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="s.jenkins@agri.net"
                          className="glass-input text-xs"
                          disabled={status === "submitting"}
                        />
                      </div>

                      {/* Region */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="region" className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                          Target Deployment Zone
                        </label>
                        <select
                          id="region"
                          value={formData.region}
                          onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                          className="glass-input text-xs cursor-pointer select-none bg-obsidian-light text-white"
                          disabled={status === "submitting"}
                        >
                          <option value="North America">North America (Iowa/Midwest)</option>
                          <option value="South America">South America (Cerrado/Amazon)</option>
                          <option value="Western Europe">Western Europe (Loire Valley)</option>
                          <option value="East Africa">East Africa (Rift Valley)</option>
                          <option value="Southeast Asia">Southeast Asia (Mekong Delta)</option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                        Telemetry Details
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Detail localized climate stress variables (heat, soil acidity, salinity bounds)..."
                        className="glass-input text-xs resize-none"
                        disabled={status === "submitting"}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full mt-2 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-gold-500 hover:from-emerald-500 hover:to-gold-400 text-obsidian font-display text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-neon-green flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01]"
                    >
                      {status === "submitting" ? (
                        <>
                          <div className="w-4 h-4 border-2 border-obsidian border-t-transparent rounded-full animate-spin" />
                          <span>Establishing Tunnel...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4.5 h-4.5" />
                          <span>Initiate Alliance Portal</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="portal-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 flex flex-col items-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/35 flex items-center justify-center text-emerald-400 mb-6 shadow-neon-green">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-display font-bold text-white mb-3 uppercase tracking-tight">
                      TELEMETRY LINK SECURED
                    </h4>
                    <p className="max-w-md text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed mb-6">
                      A secure communications channel has been logged on the Aethera network. Our agronomy team has initialized evaluation of your target zone parameters.
                    </p>
                    <div className="px-4 py-2 rounded-md bg-white/5 border border-white/5 text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                      Reference ID: ATH-TML-{Math.floor(Math.random() * 90000) + 10000}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
