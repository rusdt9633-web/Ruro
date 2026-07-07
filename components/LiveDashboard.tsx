"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Activity, Radio, Signal, Globe } from "lucide-react";

export default function LiveDashboard() {
  const [metrics, setMetrics] = useState({
    activeShipments: 84210,
    flightsInProgress: 142,
    shipsSailing: 89,
    trucksDelivering: 4208,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        activeShipments: prev.activeShipments + Math.floor(Math.random() * 5),
        flightsInProgress: prev.flightsInProgress + (Math.random() > 0.5 ? 1 : -1),
        shipsSailing: prev.shipsSailing,
        trucksDelivering: prev.trucksDelivering + (Math.random() > 0.5 ? 2 : -2),
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-32 bg-[#081221] relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-400">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <span className="text-blue-400 font-bold uppercase tracking-widest text-sm">Live System Intelligence</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Real-Time Global Operations</h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-12">
              Our autonomous network intelligence continuously optimizes routes and delivery windows, providing absolute visibility into the heartbeat of global trade.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <MetricBox icon={<Signal className="w-4 h-4" />} label="Sat-Coms" value="Active" />
              <MetricBox icon={<Globe className="w-4 h-4" />} label="Network" value="Optimized" />
            </div>
          </div>

          <div className="w-full md:w-[600px] grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DashboardCard 
              label="Active Shipments" 
              value={metrics.activeShipments.toLocaleString()} 
              icon={<Activity className="w-5 h-5 text-blue-400" />} 
              trend="+12% today"
            />
            <DashboardCard 
              label="Flights in Progress" 
              value={metrics.flightsInProgress.toString()} 
              icon={<Radio className="w-5 h-5 text-indigo-400" />} 
              trend="Global Sky"
            />
             <DashboardCard 
              label="Ships at Sea" 
              value={metrics.shipsSailing.toString()} 
              icon={<Signal className="w-5 h-5 text-cyan-400" />} 
              trend="Deep Ocean"
            />
            <DashboardCard 
              label="Fleet Delivery" 
              value={metrics.trucksDelivering.toLocaleString()} 
              icon={<Globe className="w-5 h-5 text-blue-500" />} 
              trend="Last-Mile"
            />
            
            {/* Simulation Terminal */}
            <div className="col-span-1 sm:col-span-2 glass-light rounded-3xl p-6 border border-white/5 font-mono text-[10px] text-blue-400/60 overflow-hidden h-32 relative">
               <div className="animate-scroll-text space-y-1">
                 <div>[SYS] INTEL_ENGINE_BOOT: SUCCESS</div>
                 <div>[SYS] ROUTE_OPT_V4: ACTIVE</div>
                 <div>[SAT] CONNECTION_ESTABLISHED: GEO_STATIONARY_BLUE_PEAK_1</div>
                 <div>[OPS] REDIRECTING_FREIGHT_BP-112: WEATHER_AVOIDANCE</div>
                 <div>[SYS] SYSTEM_HEALTH: 99.99%</div>
                 <div>[SAT] DATA_SYNC_COMPLETE: SHANGHAI_HUB</div>
               </div>
               <div className="absolute inset-0 bg-gradient-to-t from-[#081221] to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricBox({ icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="glass-light px-6 py-4 rounded-2xl border border-white/5 flex items-center gap-4">
      <div className="text-blue-500">{icon}</div>
      <div>
        <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">{label}</div>
        <div className="text-white font-bold text-sm">{value}</div>
      </div>
    </div>
  );
}

function DashboardCard({ label, value, icon, trend }: { label: string, value: string, icon: any, trend: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass rounded-3xl p-8 border border-white/5 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-20">
        {icon}
      </div>
      <div className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4">{label}</div>
      <div className="text-3xl font-bold text-white mb-2 font-mono tracking-tighter">{value}</div>
      <div className="text-blue-500/60 text-[10px] font-bold uppercase">{trend}</div>
    </motion.div>
  );
}
