"use client";

import { motion } from "motion/react";
import { 
  LayoutDashboard, Package, Search, History, 
  FileText, Bell, MessageSquare, Settings, LogOut,
  ChevronLeft, ChevronRight, Globe, User, MapPin, Shield
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface SidebarItemProps {
  icon: any;
  label: string;
  active?: boolean;
  collapsed?: boolean;
  badge?: number;
  onClick?: () => void;
}

function SidebarItem({ icon: Icon, label, active, collapsed, badge, onClick }: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group relative",
        active 
          ? "bg-blue-600 text-white shadow-xl shadow-blue-600/20" 
          : "text-gray-400 hover:text-white hover:bg-white/[0.08]"
      )}
    >
      <Icon className={cn("w-5 h-5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110", active ? "text-white" : "group-hover:text-white")} />
      {!collapsed && (
        <span className="text-sm font-bold tracking-tight whitespace-nowrap overflow-hidden transition-all duration-300">
          {label}
        </span>
      )}
      {!collapsed && badge && (
        <span className="ml-auto bg-blue-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold shadow-lg">
          {badge}
        </span>
      )}
      {collapsed && (
        <div className="absolute left-full ml-4 px-3 py-1.5 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0 whitespace-nowrap z-50 shadow-2xl border border-white/10 backdrop-blur-xl">
          {label}
        </div>
      )}
    </button>
  );
}

export default function DashboardSidebar({ onLogout, activeTab, setActiveTab }: { onLogout: () => void, activeTab: string, setActiveTab: (tab: string) => void }) {
  const menuGroups = [
    {
      title: "Core Operations",
      items: [
        { icon: LayoutDashboard, label: "Dashboard" },
        { icon: Package, label: "Create Shipment" },
        { icon: Search, label: "Track Shipment" },
        { icon: Shield, label: "My Shipments" },
        { icon: History, label: "Shipment History" },
      ]
    },
    {
      title: "Account Assets",
      items: [
        { icon: MapPin, label: "Saved Addresses" },
        { icon: FileText, label: "Documents" },
        { icon: Bell, label: "Notifications" },
      ]
    },
    {
      title: "Support & Identity",
      items: [
        { icon: MessageSquare, label: "Support Center" },
        { icon: User, label: "Profile" },
        { icon: Settings, label: "Settings" },
        { icon: LogOut, label: "Logout" },
      ]
    }
  ];

  return (
    <div
      className="h-screen w-[280px] bg-[#0A0C10] border-r border-white/5 flex flex-col relative z-50 shrink-0 shadow-2xl"
    >
      {/* Brand Header */}
      <div className="p-8 flex items-center gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-600/30 group cursor-pointer hover:rotate-6 transition-transform">
          <Globe className="text-white w-7 h-7" />
        </div>
        <div
          className="flex flex-col"
        >
          <span className="text-white font-black tracking-tight text-xl leading-none">BluePeak</span>
          <span className="text-blue-500 font-bold text-[10px] uppercase tracking-[0.2em] mt-1.5">Enterprise Portal</span>
        </div>
      </div>

      {/* Navigation Matrix */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-10 custom-scrollbar">
        {menuGroups.map((group, idx) => (
          <div key={idx} className="space-y-2">
            <h3 className="px-5 text-[9px] font-black text-gray-600 uppercase tracking-[0.3em] mb-4">
              {group.title}
            </h3>
            <div className="space-y-1">
              {group.items.map((item) => (
                <SidebarItem
                  key={item.label}
                  {...item}
                  active={activeTab === item.label}
                  onClick={item.label === "Logout" ? onLogout : () => setActiveTab(item.label)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* System Status Footer */}
      <div className="p-6 border-t border-white/5 bg-white/[0.01]">
        <div className="bg-blue-600/5 border border-blue-500/10 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Network Online</span>
          </div>
          <p className="text-[10px] text-gray-500 font-medium leading-relaxed italic">BluePeak Global Logistics infrastructure is operating at peak capacity.</p>
        </div>
      </div>
    </div>
  );
}
