"use client";

import { motion } from "motion/react";
import { 
  Truck, Bell, CheckCircle2, FileText, MapPin, MessageSquare 
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function CustomerSummary({ shipments, addresses, notifications, setActiveTab }: { shipments: any[], addresses: any[], notifications: any[], setActiveTab: (tab: string) => void }) {
  const stats = [
    { label: "Active", value: shipments.filter(s => s.status !== 'Delivered').length.toString(), icon: BoxIcon, color: "bg-blue-600", action: () => setActiveTab("My Shipments") },
    { label: "Transit", value: shipments.filter(s => s.status === 'In Transit').length.toString(), icon: Truck, color: "bg-indigo-600", action: () => setActiveTab("My Shipments") },
    { label: "Delivered", value: shipments.filter(s => s.status === 'Delivered').length.toString(), icon: CheckCircle2, color: "bg-emerald-600", action: () => setActiveTab("My Shipments") },
    { label: "Drafts", value: "0", icon: FileText, color: "bg-amber-600", action: () => setActiveTab("My Shipments") },
    { label: "Addresses", value: addresses.length.toString(), icon: MapPin, color: "bg-violet-600", action: () => setActiveTab("Saved Addresses") },
    { label: "Alerts", value: notifications.length.toString(), icon: Bell, color: "bg-rose-600", action: () => setActiveTab("Notifications") },
  ];

  return (
    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {stats.map((stat, idx) => (
        <button
          key={stat.label}
          onClick={stat.action}
          className="bg-white/5 border border-white/10 rounded-xl p-3 hover:bg-white/[0.08] transition-all group text-left w-full"
        >
          <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center mb-2", stat.color)}>
            <stat.icon className="w-4 h-4 text-white" />
          </div>
          <div className="space-y-0.5">
            <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest leading-none block truncate">{stat.label}</span>
            <p className="text-lg font-bold text-white">{stat.value}</p>
          </div>
        </button>
      ))}
    </div>
  );
}

function BoxIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  );
}
