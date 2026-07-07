"use client";

import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Sparkles, X, ChevronRight, Zap, CloudRain, Thermometer } from "lucide-react";
import { useState } from "react";

const suggestions = [
  { icon: Zap, text: "Fastest route via HKG Hub available.", type: "efficiency" },
  { icon: CloudRain, text: "Weather delay risk in North Atlantic.", type: "risk" },
  { icon: Thermometer, text: "Cold chain monitoring alert for BPX-902.", type: "status" },
];

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-80 bg-[#0A0C10]/90 backdrop-blur-2xl border border-blue-500/30 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="bg-blue-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="text-white w-5 h-5" />
                <span className="text-white font-bold text-sm">BluePeak Intelligence</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <p className="text-xs text-gray-400 font-medium leading-relaxed">
                Hello! I've analyzed your current shipping operations. Here are some smart insights:
              </p>

              <div className="space-y-3">
                {suggestions.map((s, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-3 bg-white/5 border border-white/10 rounded-xl hover:border-blue-500/30 transition-all cursor-pointer group"
                  >
                    <div className="flex gap-3">
                      <s.icon className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-[11px] text-gray-200 font-medium group-hover:text-white transition-colors">{s.text}</p>
                        <div className="flex items-center gap-1 mt-1.5">
                          <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest">Apply Suggestion</span>
                          <ChevronRight size={10} className="text-blue-500" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="pt-2">
                <button className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[11px] font-bold text-white transition-all">
                  Run Full Operations Audit
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-full flex items-center justify-center shadow-xl shadow-blue-600/30 transition-all hover:scale-110 relative"
      >
        <Sparkles className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-4 border-[#0A0C10] flex items-center justify-center">
           <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
        </span>
      </button>
    </div>
  );
}
