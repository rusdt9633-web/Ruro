"use client";

import { motion } from "motion/react";
import { Globe, MapPin, Navigation, Plane, Ship, Truck } from "lucide-react";

export default function EnterpriseMap() {
  return (
    <div className="relative w-full h-[500px] bg-[#0A0C10] rounded-2xl border border-white/10 overflow-hidden group">
      {/* Background World Map (Simulation) */}
      <div className="absolute inset-0 opacity-20 mix-blend-screen pointer-events-none">
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center grayscale contrast-150"></div>
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0A0C10_100%)] opacity-80"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      {/* Military Radar Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-blue-500/10 rounded-full"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-blue-500/10 rounded-full"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-blue-500/10 rounded-full"></div>
      
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-l border-blue-500/20 origin-center"
      ></motion.div>

      {/* Logistics Nodes */}
      <Node x="20%" y="30%" label="London Hub" active />
      <Node x="55%" y="25%" label="Frankfurt DC" active />
      <Node x="80%" y="40%" label="Hong Kong Terminal" active />
      <Node x="15%" y="60%" label="New York Port" active />
      <Node x="45%" y="75%" label="Dubai Logistics" />

      {/* Animated Paths */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <Connection x1="20%" y1="30%" x2="55%" y2="25%" />
        <Connection x1="55%" y1="25%" x2="80%" y2="40%" />
        <Connection x1="20%" y1="30%" x2="15%" y2="60%" />
        <Connection x1="15%" y1="60%" x2="45%" y2="75%" />
      </svg>

      {/* Moving Assets */}
      <Asset x="35%" y="28%" icon={Plane} rotate={-10} label="BPX-901" />
      <Asset x="65%" y="32%" icon={Ship} rotate={20} label="OCEAN-4" />
      <Asset x="18%" y="45%" icon={Plane} rotate={180} label="BPX-224" />

      {/* Command Center Overlay */}
      <div className="absolute top-6 left-6 p-4 glass rounded-xl border border-white/10 space-y-3 z-10">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
          <span className="text-[10px] font-bold text-white uppercase tracking-widest">Global Logistics Monitor</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Global Status</span>
            <span className="text-xs text-white font-mono uppercase">All Hubs Operational</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Sat Connectivity</span>
            <span className="text-xs text-white font-mono uppercase">99.9% Signal</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 flex items-center gap-4 z-10">
        <div className="glass px-4 py-2 rounded-lg border border-white/10 flex items-center gap-3">
           <div className="flex flex-col">
             <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Portal Encryption</span>
             <span className="text-xs text-blue-400 font-bold uppercase">256-bit AES Active</span>
           </div>
           <Navigation size={16} className="text-blue-500" />
        </div>
      </div>
    </div>
  );
}

function Node({ x, y, label, active }: { x: string, y: string, label: string, active?: boolean }) {
  return (
    <motion.div 
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      style={{ left: x, top: y }}
      className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group"
    >
      <div className="relative">
        <div className={`w-3 h-3 rounded-full ${active ? 'bg-blue-500' : 'bg-gray-500'} shadow-[0_0_15px_rgba(59,130,246,0.5)]`}></div>
        {active && <div className="absolute inset-0 w-3 h-3 bg-blue-500 rounded-full animate-ping"></div>}
        <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="bg-gray-900/90 text-white text-[10px] font-bold px-2 py-1 rounded border border-white/10 uppercase tracking-widest">
            {label}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function Connection({ x1, y1, x2, y2 }: { x1: string, y1: string, x2: string, y2: string }) {
  return (
    <motion.line
      x1={x1} y1={y1} x2={x2} y2={y2}
      stroke="rgba(59,130,246,0.15)"
      strokeWidth="1.5"
      strokeDasharray="4 4"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
    />
  );
}

function Asset({ x, y, icon: Icon, rotate, label }: { x: string, y: string, icon: any, rotate: number, label: string }) {
  return (
    <motion.div
      style={{ left: x, top: y }}
      animate={{ 
        x: [0, 20, 0],
        y: [0, -10, 0]
      }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -translate-x-1/2 -translate-y-1/2 z-30"
    >
      <div className="flex flex-col items-center">
        <Icon 
          size={16} 
          style={{ transform: `rotate(${rotate}deg)` }} 
          className="text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" 
        />
        <span className="text-[8px] font-bold text-blue-500/80 mt-1 uppercase tracking-tighter">{label}</span>
      </div>
    </motion.div>
  );
}
