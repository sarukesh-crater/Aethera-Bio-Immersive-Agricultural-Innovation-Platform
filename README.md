# Aethera Bio: Quantum Bio-Agricultural Platform

A premium, immersive agricultural innovation website built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Three.js**. Inspired by the cinematic scrolling narrative of the Corn Revolution experience, this project introduces the branding, designs, animations, and high-fidelity code of **Aethera Bio**.

## 🧬 Brand Vision
**Aethera Bio** is dedicated to re-engineering crop resilience and biosystem dynamics through atmospheric genetic intelligence and quantum bio-agriculture. 
- **The Obsidian Emerald Theme**: Reflects rich dark agricultural soil background (`#020503`), bioluminescent emerald node editing accents (`#10B981`), and solar yield amber details (`#f59e0b`).
- **Minimalist Polished Typography**: Uses modern variable fonts `Outfit` (for HUD headings) and `Inter` (for structural documentation).

---

## 🛠️ Tech Stack & Key Integrations
1. **Next.js 15 App Router** & **React 19**: Clean build architecture using client/server split.
2. **WebGL Particles (Three.js)**: Custom particle arrays rendering golden crop dust and emerald gene networks, responding to mouse coordinates. Coded natively in React `useEffect` hooks to guarantee React 19 compatibility.
3. **Lenis Smooth Scroll**: Provides smooth scrolling velocity, integrated directly with GSAP.
4. **GSAP ScrollTrigger**: Drives time-sync timelines and dynamic line increments as you scroll.
5. **Framer Motion**: Coordinates UI reveals, hover micro-interactions, modal drawers, and form submission confirmations.

---

## 📂 Project Structure
```text
├── src/
│   ├── app/
│   │   ├── globals.css      # Core styles, Lenis properties, custom scrollbars
│   │   ├── layout.tsx       # Root document structure, SEO headers, Google Fonts
│   │   └── page.tsx         # Storytelling index compiling all components
│   └── components/
│       ├── SmoothScroll.tsx # Lenis smooth-scroll provider
│       ├── CustomCursor.tsx # Spring physics mouse ring hover indicators
│       ├── Navbar.tsx       # Floating header navigation drawer
│       ├── Hero.tsx         # Interactive WebGL particle field & parallax hills
│       ├── Journey.tsx      # Split vertical timeline with 3D models & simulators
│       ├── DataCenter.tsx   # SVG active lines chart & telemetry counters
│       ├── TechShowcase.tsx # Capsule schematic details with hotspots specs
│       ├── GlobalMap.tsx    # Stylized global HUD vector map with region indicators
│       ├── VideoGallery.tsx # Documentaries dashboard with soundwave canvas
│       ├── ResearchLab.tsx  # Simulated Plexus chemical bonds node explorer
│       ├── Testimonials.tsx # Glass-card user feedback rotating carousel
│       ├── CTA.tsx          # Portal Lead capture input console & confirmations
│       └── Footer.tsx       # Premium bottom details & newsletter subscriptions
├── package.json             # Next.js 15 & React 19 dependencies
├── tsconfig.json            # Path mapping (@/* -> ./src/*) & strict TS configurations
├── tailwind.config.ts       # Branding colors, shadows, and glassmorphism settings
├── postcss.config.mjs       # Autoprefixer settings
└── next.config.ts           # Strict React mode options
```

---

## 🚀 How to Run Locally

Since the terminal runner on the sandbox has localized executable path restrictions, you can compile and spin up the development server directly on your local system using the following commands:

### 1. Install Dependencies
Initialize package dependencies:
```bash
npm install
```

### 2. Launch Development Server
Launch the local dev environment:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to experience the platform.

### 3. Build Production Bundle
To build for high-performance hosting:
```bash
npm run build
```
This runs Next.js optimization steps, outputs optimized bundles, and prepares static assets.
