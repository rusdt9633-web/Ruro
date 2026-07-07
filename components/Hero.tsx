"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { PackageSearch, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero({ onTrack, onShip }: { onTrack: () => void, onShip: () => void }) {
  const { scrollY } = useScroll();
  const yEarth = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const [stats, setStats] = useState([
    { label: "Countries Served", value: 0, target: 210, suffix: "+" },
    { label: "Daily Shipments", value: 0, target: 1.2, suffix: "M", decimals: 1 },
    { label: "Active Fleet", value: 0, target: 450, suffix: "+" },
    { label: "Global Warehouses", value: 0, target: 850, suffix: "" },
  ]);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      setStats(prev => prev.map(s => ({
        ...s,
        value: s.target
      })));
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Cinematic Background */}
      <motion.div style={{ y: yEarth, opacity }} className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
          alt="Earth from Space"
          fill
          className="object-cover scale-110"
          priority
          referrerPolicy="no-referrer"
        />
        {/* Network Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-[#050B14]/40" />
        
        {/* Animated Particles/Routes (Simplified CSS Animation) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {mounted && [...Array(20)].map((_, i) => (
                <div 
                    key={i} 
                    className="absolute w-1 h-1 bg-blue-500/40 rounded-full animate-pulse"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 5}s`,
                        animationDuration: `${3 + Math.random() * 4}s`
                    }}
                />
            ))}
        </div>
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center pt-56 md:pt-64">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
            <span className="text-blue-400 text-xs font-bold tracking-[0.2em] uppercase">Global Logistics Network Active</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white mb-8 leading-[0.9]">
            Global Logistics <br />
            <span className="text-gradient">Without Limits</span>
          </h1>
          
          <p className="text-slate-400 text-lg md:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            Connecting businesses and people across the world through intelligent freight, express delivery, supply chain solutions, and technology-driven logistics.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-24">
            <button 
              onClick={onShip}
              className="px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all shadow-[0_0_40px_rgba(37,99,235,0.3)] flex items-center justify-center gap-3 group"
            >
              Ship Now <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={onTrack}
              className="px-10 py-5 glass hover:bg-white/10 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-3 group"
            >
              Track Shipment <PackageSearch className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>
          </div>

          {/* Animated Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pt-12 border-t border-white/5">
            {stats.map((stat, i) => (
              <div key={i} className="text-left">
                <div className="text-3xl md:text-5xl font-bold text-white mb-2 font-mono">
                  <Counter target={stat.target} decimals={stat.decimals || 0} />
                  {stat.suffix}
                </div>
                <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Counter({ target, decimals }: { target: number, decimals: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count.toFixed(decimals)}</span>;
}
