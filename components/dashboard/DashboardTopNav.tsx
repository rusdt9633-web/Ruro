"use client";

import { motion } from "motion/react";
import { 
  Search, Bell, Sun, Moon, 
  User, ChevronDown, HelpCircle,
  Globe, Languages
} from "lucide-react";
import { useState, useEffect } from "react";

export default function DashboardTopNav({ user, toggleSidebar, setActiveTab }: { user: any, toggleSidebar: () => void, setActiveTab: (tab: string) => void }) {
  const [time, setTime] = useState(new Date());
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-24 bg-[#0A0C10]/60 backdrop-blur-2xl border-b border-white/5 px-4 md:px-10 flex items-center justify-between sticky top-0 z-40 shadow-2xl">
      {/* Left Interface */}
      <div className="flex items-center gap-4 md:gap-10 flex-1 max-w-3xl">
        <button onClick={toggleSidebar} className="md:hidden p-2 text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <div className="relative group w-full">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-500 transition-all duration-300" />
          <input 
            type="text" 
            placeholder="Search operational data..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-16 pr-8 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 transition-all duration-300 shadow-inner group-hover:bg-white/[0.08]"
          />
        </div>
      </div>

      {/* Right Interface */}
      <div className="flex items-center gap-8">
        <button onClick={() => setActiveTab("Notifications")} className="p-3 rounded-2xl hover:bg-white/10 text-gray-400 hover:text-white transition-all">
          <Bell className="w-5 h-5" />
        </button>
        <button onClick={() => setActiveTab("Profile")} className="flex items-center gap-2 text-gray-400 hover:text-white">
          <User className="w-5 h-5" />
          <span className="text-sm font-black">{user?.firstName}</span>
        </button>
      </div>
    </div>
  );
}
