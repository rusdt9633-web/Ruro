"use client";

import { motion } from "motion/react";
import { Clock, MapPin, CheckCircle2, AlertCircle, Info, Activity } from "lucide-react";
import { ActivityLog } from "@/lib/storage";

const iconMap = {
  info: Info,
  success: CheckCircle2,
  warning: Clock,
  alert: AlertCircle
};

const colorMap = {
  info: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  success: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  warning: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  alert: "text-rose-400 bg-rose-500/10 border-rose-500/20"
};

export default function ActivityFeed({ logs, setActiveTab }: { logs: ActivityLog[], setActiveTab: (tab: string) => void }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 flex flex-col h-[650px] overflow-hidden shadow-2xl relative">
      <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/5 rounded-full blur-[80px]"></div>
      
      <div className="flex items-center justify-between mb-10 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600/10 rounded-xl flex items-center justify-center border border-blue-500/20">
            <Activity className="text-blue-500 w-6 h-6" />
          </div>
          <h2 className="text-white font-bold text-xl tracking-tight">Recent Activity</h2>
        </div>
        <button onClick={() => setActiveTab("Shipment History")} className="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em] hover:text-blue-400 transition-colors bg-blue-600/5 px-3 py-1.5 rounded-lg border border-blue-500/10">Full History</button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-8 pr-3 custom-scrollbar relative z-10">
        {logs.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center">
             <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 shadow-inner">
               <Info className="text-gray-600 w-10 h-10" />
             </div>
             <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] max-w-[150px] leading-relaxed">System awaiting operational telemetry...</p>
          </div>
        ) : (
          logs.map((log, idx) => {
            const Icon = iconMap[log.type as keyof typeof iconMap] || Info;
            return (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="flex gap-5 group relative"
              >
                <div className="flex flex-col items-center">
                  <div className={`p-3 rounded-2xl border transition-all duration-300 group-hover:scale-110 shadow-lg ${colorMap[log.type as keyof typeof colorMap] || colorMap.info}`}>
                    <Icon size={18} />
                  </div>
                  {idx !== logs.length - 1 && (
                    <div className="w-[2px] flex-1 bg-gradient-to-b from-white/10 via-white/10 to-transparent my-2 group-hover:from-blue-500/30 transition-all duration-500"></div>
                  )}
                </div>

                <div className="flex-1 pt-1.5 space-y-3">
                  <p className="text-sm text-gray-300 leading-relaxed group-hover:text-white transition-colors font-semibold">
                    {log.message}
                  </p>
                  <div className="flex items-center gap-5">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      <Clock size={12} className="opacity-50" />
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
                    </div>
                    {log.location && (
                      <div className="flex items-center gap-2 text-[10px] font-bold text-blue-500 uppercase tracking-widest bg-blue-500/5 px-2 py-0.5 rounded-md border border-blue-500/10">
                        <MapPin size={12} className="opacity-70" />
                        {log.location}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-white/5 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div>
            Real-time Monitoring Active
          </div>
          <span className="text-[9px] font-bold text-gray-700 tracking-tighter uppercase">Protocol 82.7.X</span>
        </div>
      </div>
    </div>
  );
}
