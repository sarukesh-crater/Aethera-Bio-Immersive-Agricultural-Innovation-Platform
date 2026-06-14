import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import DataCenter from "@/components/DataCenter";
import TechShowcase from "@/components/TechShowcase";
import GlobalMap from "@/components/GlobalMap";
import VideoGallery from "@/components/VideoGallery";
import ResearchLab from "@/components/ResearchLab";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative bg-obsidian text-gray-100 overflow-x-hidden">
      {/* 1. Cinematic Hero WebGL Header */}
      <Hero />

      {/* 2. Interactive Split Timeline Journey */}
      <Journey />

      {/* 3. Real-Time Telemetry Data Center */}
      <DataCenter />

      {/* 4. Product Schematic Showcase Hotspots */}
      <TechShowcase />

      {/* 5. World Map Global Control Panel */}
      <GlobalMap />

      {/* 6. Satellite Documentaries Video Hub */}
      <VideoGallery />

      {/* 7. Plexus Grid Simulation Lab Sandbox */}
      <ResearchLab />

      {/* 8. Partner Testimonials Feedback Carousel */}
      <Testimonials />

      {/* 9. Portal Alliance Lead Conversion */}
      <CTA />

      {/* 10. Multi-column Telemetry Footer */}
      <Footer />
    </div>
  );
}
