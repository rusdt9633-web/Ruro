"use client";

export const dynamic = "force-dynamic";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "../lib/storage";

import Hero from "../components/Hero";
import OperationsMap from "../components/OperationsMap";
import Services from "../components/Services";
import FleetGallery from "../components/FleetGallery";
import LiveDashboard from "../components/LiveDashboard";
import { TechSection, IndustriesSection, FAQSection, Footer } from "../components/LandingSections";

import AssistantWidget from "../components/AssistantWidget";
import TrackModal from "../components/TrackModal";
import ClientFeedback from "../components/ClientFeedback";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [isTrackOpen, setIsTrackOpen] = useState(false);
  const [initialTrackingId, setInitialTrackingId] = useState("");
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => setIsMounted(true), []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const u = getCurrentUser();
    setUser(u);
  }, []);

  if (!isMounted) return null;

  const handleShipNow = () => {
    if (user) {
      router.push("/dashboard");
    } else {
      router.push("/auth");
    }
  };

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-[#050B14] selection:bg-blue-500/30 overflow-x-hidden">
      {/* Global Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Navigation Layer */}
      <nav className={`fixed top-0 left-0 w-full z-50 p-6 md:px-12 md:py-8 flex justify-between items-center transition-all duration-500 ${scrolled ? "bg-[#050B14]/80 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent"}`}>
        <div 
          onClick={() => router.push("/")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-7 h-7 md:w-8 md:h-8 bg-blue-600 rounded-lg group-hover:scale-110 transition-transform" />
          <span className="text-lg md:text-xl font-bold text-white tracking-tighter">BluePeak</span>
        </div>
        <div className="hidden md:flex gap-12 items-center">
          {["Network", "Solutions", "Fleet", "Intelligence"].map(item => (
            <span key={item} className="text-[10px] uppercase font-bold tracking-[0.3em] text-white/40 hover:text-white cursor-pointer transition-colors">
              {item}
            </span>
          ))}
          <button 
            onClick={handleShipNow}
            className="ml-4 px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white text-[10px] uppercase font-bold tracking-widest rounded-full transition-all"
          >
            {user ? "Dashboard" : "Enterprise Login"}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero 
        onTrack={() => setIsTrackOpen(true)} 
        onShip={handleShipNow} 
      />

      {/* Operations Center */}
      <OperationsMap />

      {/* Services Grid */}
      <Services />

      {/* Live Dashboard Intelligence */}
      <LiveDashboard />

      {/* Industries Showcase */}
      <IndustriesSection />

      {/* Fleet & Logistics Gallery */}
      <FleetGallery />

      {/* Technology & AI */}
      <TechSection />

      {/* Social Proof / Feedbacks */}
      <ClientFeedback />

      {/* FAQ Accordions */}
      <FAQSection />

      {/* Final Call to Action Section */}
      <section className="relative py-48 overflow-hidden bg-[#050B14]">
        <ImageWithOverlay 
           src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop"
           alt="Call to Action Background"
        />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-5xl md:text-8xl font-bold text-white mb-12 tracking-tight">Ready to Ship Anywhere <br /> in the World?</h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={handleShipNow}
              className="px-12 py-6 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all shadow-2xl flex items-center justify-center gap-3"
            >
              Start Your Shipment
            </button>
            <button className="px-12 py-6 glass hover:bg-white/10 text-white font-bold rounded-2xl transition-all">
              Contact Enterprise Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Global Utilities */}
      <AssistantWidget />
      
      <TrackModal 
        isOpen={isTrackOpen} 
        onClose={() => {
          setIsTrackOpen(false);
          setInitialTrackingId("");
        }} 
        initialTrackingId={initialTrackingId}
      />
    </main>
  );
}

function ImageWithOverlay({ src, alt }: { src: string, alt: string }) {
  return (
    <div className="absolute inset-0 z-0">
      <Image 
        src={src} 
        alt={alt} 
        fill 
        className="object-cover opacity-20" 
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050B14] via-transparent to-[#050B14]" />
    </div>
  );
}
