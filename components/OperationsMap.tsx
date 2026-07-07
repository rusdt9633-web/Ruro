"use client";

import { motion } from "motion/react";
import Image from "next/image";

export default function OperationsMap() {
  return (
    <section className="py-32 bg-[#050B14] overflow-hidden">
      <div className="container mx-auto px-6 mb-20 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">Global Operations Center</h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          A real-time command center monitoring thousands of active routes across every continent, powered by intelligent supply chain analytics.
        </p>
      </div>

      <div className="relative w-full max-w-7xl mx-auto h-[600px] md:h-[800px] rounded-[3rem] overflow-hidden glass border border-white/5 shadow-2xl">
        {/* World Map Background */}
        <Image
          src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop"
          alt="World Map Dark"
          fill
          className="object-cover opacity-20 grayscale scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Connection Lines (SVG) */}
        <svg className="absolute inset-0 w-full h-full z-10 opacity-40" preserveAspectRatio="none">
          <motion.path
            d="M 200 300 Q 400 100 600 350"
            fill="transparent"
            stroke="#3b82f6"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.path
            d="M 600 350 Q 800 200 1000 400"
            fill="transparent"
            stroke="#3b82f6"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          />
          <motion.path
            d="M 300 500 Q 500 400 800 550"
            fill="transparent"
            stroke="#3b82f6"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
          />
        </svg>

        {/* Pulse Markers */}
        <div className="absolute inset-0 z-20">
          <Marker top="30%" left="20%" label="North America Hub" />
          <Marker top="45%" left="48%" label="Europe Regional" />
          <Marker top="35%" left="75%" label="Asia-Pacific Terminal" />
          <Marker top="70%" left="35%" label="South America Port" />
          <Marker top="65%" left="82%" label="Oceania Logistics" />
        </div>

        {/* Floating Labels */}
        <div className="absolute bottom-10 left-10 glass-light p-6 rounded-2xl border border-white/10 z-30 hidden md:block">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-ping" />
            <span className="text-white font-bold uppercase tracking-widest text-xs">Live Feed: Operational</span>
          </div>
          <div className="space-y-3">
            <div className="text-slate-400 text-sm"><span className="text-blue-400 font-mono">#BP-8821</span> Departed Hong Kong Hub</div>
            <div className="text-slate-400 text-sm"><span className="text-blue-400 font-mono">#BP-1209</span> Arrived Los Angeles Terminal</div>
            <div className="text-slate-400 text-sm"><span className="text-blue-400 font-mono">#BP-4432</span> Customs Cleared: Frankfurt</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marker({ top, left, label }: { top: string, left: string, label: string }) {
  return (
    <div className="absolute" style={{ top, left }}>
      <div className="relative group">
        <div className="w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.8)]" />
        <div className="absolute inset-0 w-4 h-4 bg-blue-400 rounded-full animate-ping" />
        <div className="absolute top-6 left-1/2 -translate-x-1/2 glass-light px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-xs font-bold text-white z-40">
          {label}
        </div>
      </div>
    </div>
  );
}
