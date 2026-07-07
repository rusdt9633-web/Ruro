"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, Search, Filter, Download, MoreHorizontal, 
  ChevronRight, Package, FileText, Globe, List, LayoutGrid,
  Clock, HelpCircle, MapPin, Bell, MessageSquare, Activity,
  History, User, Settings, LogOut, Shield, Trash2, Edit2
} from "lucide-react";
import { useRouter } from "next/navigation";
import { getCurrentUser, setCurrentUser, getUserShipments, getUserActivityLogs, getUserNotifications, getUserAddresses } from "@/lib/storage";
import { useSettings } from "@/lib/settings";
import { cn } from "@/lib/utils";

import DashboardSidebar from "./dashboard/DashboardSidebar";
import DashboardTopNav from "./dashboard/DashboardTopNav";
import CustomerSummary from "./dashboard/DashboardStats";
import ActivityFeed from "./dashboard/ActivityFeed";
import AIAssistant from "./dashboard/AIAssistant";
import ShipmentWizard from "./ShipmentWizard";
import EnterpriseMap from "./dashboard/EnterpriseMap";

// --- Sub-components ---

function WelcomeBanner({ username, onAction }: { username: string, onAction: (type: string) => void }) {
  return (
    <section className="relative h-60 md:h-80 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden group shadow-2xl">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000" 
          alt="Logistics"
          className="w-full h-full object-cover grayscale brightness-[0.4] group-hover:scale-105 transition-transform duration-[2000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0C10] via-[#0A0C10]/70 to-transparent"></div>
      </div>

      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl space-y-2 md:space-y-6"
        >
          <div className="hidden md:flex items-center gap-3 text-blue-400 font-bold uppercase tracking-[0.3em] text-[10px]">
             <span className="w-12 h-[1px] bg-blue-400"></span>
             Global Customer Operations
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Welcome back, <span className="text-blue-500">{username}</span>
          </h1>
          <p className="text-gray-300 text-sm md:text-xl leading-relaxed font-medium opacity-90 hidden md:block">
            Manage your global shipments, monitor real-time deliveries, and access your BluePeak account from one secure portal.
          </p>
        </motion.div>

        <div className="flex items-center gap-3 md:gap-6 mt-6 md:mt-10">
          <button 
            onClick={() => onAction('create')}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 md:px-10 py-3 md:py-4 rounded-xl md:rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-blue-600/30 flex items-center gap-2 text-sm md:text-base"
          >
            <Plus size={18} />
            Shipment
          </button>
          <button 
            onClick={() => onAction('track')}
            className="glass px-6 md:px-10 py-3 md:py-4 rounded-xl md:rounded-2xl font-bold hover:bg-white/10 transition-all text-white border-white/20 backdrop-blur-md flex items-center gap-2 text-sm md:text-base"
          >
            <Search size={18} />
            Track
          </button>
        </div>
      </div>
    </section>
  );
}

function QuickActions({ onAction }: { onAction: (type: string) => void }) {
  const actions = [
    { label: "Create Shipment", icon: Plus, desc: "New delivery", color: "bg-blue-500", type: 'create' },
    { label: "Track Shipment", icon: Search, desc: "Monitor cargo", color: "bg-indigo-500", type: 'track' },
    { label: "Saved Addresses", icon: MapPin, desc: "Manage nodes", color: "bg-emerald-500", type: 'locations' },
    { label: "Contact Support", icon: MessageSquare, desc: "24/7 assistance", color: "bg-rose-500", type: 'support' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4">
      {actions.map((action, idx) => (
        <button
          key={action.label}
          onClick={() => onAction(action.type)}
          className="bg-white/5 border border-white/10 p-4 md:p-6 rounded-2xl md:rounded-3xl hover:bg-white/[0.08] hover:border-blue-500/40 transition-all group text-left flex flex-col items-start shadow-lg"
        >
          <div className={cn("p-2 md:p-3 rounded-xl md:rounded-2xl mb-3 md:mb-4 group-hover:scale-110 transition-transform shadow-xl", action.color)}>
            <action.icon className="w-4 h-4 md:w-6 md:h-6 text-white" />
          </div>
          <h4 className="text-white font-bold text-sm md:text-base mb-0.5">{action.label}</h4>
          <p className="text-[9px] md:text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-tight">{action.desc}</p>
        </button>
      ))}
    </div>
  );
}

function ShipmentsSection({ shipments, onAction, full = false }: { shipments: any[], onAction: (type: string) => void, full?: boolean }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden shadow-xl">
      {!full && (
        <div className="p-6 md:p-8 flex items-center justify-between border-b border-white/5 bg-white/[0.02]">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center border border-blue-500/20">
              <Package className="text-blue-400 w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg md:text-xl">My Shipments</h2>
              <p className="text-gray-500 text-[9px] md:text-[10px] font-bold uppercase tracking-widest mt-0.5">Real-time logistics directory</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
             <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"><Filter size={16} /></button>
             <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"><Download size={16} /></button>
          </div>
        </div>
      )}

      <div className="p-4 md:p-8 space-y-4">
        {shipments.length === 0 ? (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-blue-600/10 rounded-[2rem] flex items-center justify-center mb-6 border border-blue-500/20 shadow-inner">
               <Package size={32} className="text-blue-500/40" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">No shipments yet.</h3>
            <button 
              onClick={() => onAction('create')}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-xl shadow-blue-600/30 text-sm"
            >
              Create Shipment
            </button>
          </div>
        ) : (
          shipments.map((s) => (
            <div key={s.id} className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 hover:border-blue-500/40 transition-all">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/10">
                    <Package size={14} className="text-blue-400" />
                  </div>
                  <span className="text-sm font-bold text-white font-mono">{s.trackingId}</span>
                </div>
                <div className="px-2 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[9px] font-bold text-blue-400 uppercase tracking-widest">
                  {s.status}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs font-bold">
                 <div className="text-gray-400">Origin: <span className="text-white">{s.sender?.city}</span></div>
                 <div className="text-gray-400">Dest: <span className="text-white">{s.recipient?.city}</span></div>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-white/5">
                <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{s.shipmentInfo?.service || "Standard"}</div>
                <button className="text-[10px] font-bold text-blue-400 hover:text-blue-300">View Details</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function EmptyState({ title, desc, icon: Icon, actionLabel, onAction }: { title: string, desc: string, icon: any, actionLabel?: string, onAction?: () => void }) {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-16 bg-white/[0.02] border border-dashed border-white/10 rounded-[3rem] shadow-inner">
       <div className="w-24 h-24 bg-white/5 rounded-[2rem] flex items-center justify-center mb-8 border border-white/10 shadow-lg">
         <Icon className="text-gray-500 w-10 h-10" />
       </div>
       <h2 className="text-3xl font-bold text-white mb-3">{title}</h2>
       <p className="text-gray-500 max-w-sm font-medium mb-10 leading-relaxed">
         {desc}
       </p>
       {actionLabel && (
         <button 
           onClick={onAction}
           className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-2xl shadow-blue-600/30 hover:scale-105 active:scale-95"
         >
           {actionLabel}
         </button>
       )}
    </div>
  );
}

function TrackingWidget() {
  return (
    <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 shadow-xl">
      <h2 className="text-white font-bold text-xl mb-6">Quick Tracking</h2>
      <div className="relative group">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
        <input 
          type="text" 
          placeholder="Enter tracking ID..."
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
        />
      </div>
      <div className="mt-6 pt-6 border-t border-white/5">
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Recent Searches</span>
        <div className="mt-4 text-xs text-gray-500 italic font-medium opacity-60">No recent tracking history found in this session.</div>
      </div>
    </div>
  );
}

// --- Main Component ---

export default function Dashboard() {
  const settings = useSettings();
  const [user, setUser] = useState<any>(null);
  const [shipments, setShipments] = useState<any[]>([]);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const u = getCurrentUser();
    if (u) {
      setUser(u);
      
      const fetchData = () => {
        setShipments(getUserShipments(u.uid));
        setAddresses(getUserAddresses(u.uid));
        setNotifications(getUserNotifications(u.uid));
      };

      fetchData();
      setLoading(false);

      const interval = setInterval(fetchData, 3000);
      return () => clearInterval(interval);
    } else {
      router.push("/auth");
    }
  }, [router]);

  useEffect(() => {
    if (activeTab === "Create Shipment") {
      setIsWizardOpen(true);
      setActiveTab("Dashboard");
    }
  }, [activeTab]);

  const handleLogout = () => {
    setCurrentUser(null);
    router.push("/");
  };

  const handleAction = (type: string) => {
    if (type === 'create') setIsWizardOpen(true);
    if (type === 'track') setActiveTab("Track Shipment");
    if (type === 'support') setActiveTab("Support Center");
  };

  if (loading || !user) {
    return (
      <div className="h-screen w-full bg-[#0A0C10] flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-600/20 rounded-full"></div>
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin absolute inset-0"></div>
          </div>
          <span className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px] animate-pulse">Synchronizing Global Assets</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-[100dvh] bg-[#0A0C10] text-white font-sans overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="md:hidden fixed inset-0 bg-black/80 z-50 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}>
            <div className="w-72 h-full bg-[#0A0C10] border-r border-white/10" onClick={(e) => e.stopPropagation()}>
                <DashboardSidebar 
                  onLogout={handleLogout} 
                  activeTab={activeTab} 
                  setActiveTab={(tab) => { setActiveTab(tab); setIsSidebarOpen(false); }} 
                />
            </div>
        </div>
      )}

      {/* Desktop Sidebar (hidden on mobile) */}
      <div className="hidden md:block h-[100dvh] bg-[#0A0C10] border-r border-white/5 z-40">
        <DashboardSidebar 
          onLogout={handleLogout} 
          activeTab={activeTab} 
          setActiveTab={(tab) => { setActiveTab(tab); }} 
        />
      </div>

      <div className="flex-1 flex flex-col min-w-0 h-[100dvh] overflow-hidden">
        <DashboardTopNav user={user} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} setActiveTab={setActiveTab} />

        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {activeTab === "Dashboard" && (
                  <>
                    {/* Compact Welcome Card */}
                    <div className="bg-gradient-to-br from-blue-900/30 to-blue-950/20 p-6 rounded-3xl border border-white/10 shadow-lg">
                        <h1 className="text-2xl font-bold mb-1">Welcome back, {user.firstName}</h1>
                        <p className="text-gray-400 text-sm mb-4">Manage your shipments and logistics from one secure account.</p>
                        <div className="flex gap-3">
                            <button onClick={() => handleAction('create')} className="bg-blue-600 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2"><Plus size={16}/>Shipment</button>
                            <button onClick={() => handleAction('track')} className="bg-white/10 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2"><Search size={16}/>Track</button>
                        </div>
                    </div>

                    {/* 2x2 Quick Actions */}
                    <div className="grid grid-cols-2 gap-4">
                        <button onClick={() => handleAction('create')} className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col items-center gap-2 hover:bg-white/10"><Package className="text-blue-500"/> <span className="text-xs font-bold">Shipment</span></button>
                        <button onClick={() => handleAction('track')} className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col items-center gap-2 hover:bg-white/10"><Search className="text-indigo-500"/> <span className="text-xs font-bold">Track</span></button>
                        <button onClick={() => setActiveTab("Saved Addresses")} className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col items-center gap-2 hover:bg-white/10"><MapPin className="text-emerald-500"/> <span className="text-xs font-bold">Addresses</span></button>
                        <button onClick={() => setActiveTab("Support Center")} className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col items-center gap-2 hover:bg-white/10"><MessageSquare className="text-rose-500"/> <span className="text-xs font-bold">Support</span></button>
                    </div>

                    {/* Customer Summary (compact) */}
                    <CustomerSummary shipments={shipments} addresses={addresses} notifications={notifications} setActiveTab={setActiveTab} />

                    <ShipmentsSection shipments={shipments} onAction={handleAction} />
                    <ActivityFeed logs={getUserActivityLogs(user.uid)} setActiveTab={setActiveTab} />
                  </>
                )}

                {activeTab === "Track Shipment" && (
                  <div className="max-w-4xl mx-auto py-20 space-y-12">
                    <div className="text-center space-y-6">
                       <h1 className="text-5xl font-bold tracking-tight">Logistics Satellite Monitor</h1>
                       <p className="text-gray-400 font-medium text-lg max-w-2xl mx-auto">Enter your global tracking ID to access real-time satellite positioning and transit telemetry.</p>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-12 rounded-[3rem] space-y-10 shadow-2xl backdrop-blur-xl relative overflow-hidden group">
                       <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] group-hover:bg-blue-600/20 transition-all"></div>
                       <div className="relative space-y-10">
                         <div className="relative">
                            <Search className="absolute left-8 top-1/2 -translate-y-1/2 w-8 h-8 text-blue-500" />
                            <input 
                              type="text" 
                              placeholder="BP-8273-1928..."
                              className="w-full bg-white/5 border border-white/10 rounded-3xl py-7 pl-20 pr-8 text-2xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-mono placeholder:text-gray-600"
                            />
                         </div>
                         <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-6 rounded-3xl font-bold text-xl transition-all shadow-2xl shadow-blue-600/30 hover:scale-[1.02] active:scale-[0.98]">
                           Initiate Satellite Trace
                         </button>

                         <div className="pt-10 border-t border-white/5">
                           <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-6 px-2">Recent Logistics Inquiries</h4>
                           <div className="flex flex-wrap gap-4">
                              {["BP-9283-1122", "BP-0012-7744"].map((id) => (
                                <span key={id} className="px-6 py-3 bg-white/5 rounded-2xl border border-white/10 text-xs font-bold text-gray-400 cursor-pointer hover:text-white hover:border-blue-500/40 hover:bg-white/[0.08] transition-all">
                                  {id}
                                </span>
                              ))}
                           </div>
                         </div>
                       </div>
                    </div>
                  </div>
                )}

                {activeTab === "My Shipments" && (
                  <div className="space-y-10">
                    <div className="flex items-center justify-between px-2">
                      <div>
                        <h1 className="text-4xl font-bold tracking-tight">Active Shipments</h1>
                        <p className="text-gray-500 mt-2 font-medium">Manage and monitor your ongoing global logistics operations.</p>
                      </div>
                      <button 
                        onClick={() => setIsWizardOpen(true)}
                        className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-2xl font-bold transition-all shadow-2xl shadow-blue-600/30 flex items-center gap-3 hover:scale-105"
                      >
                        <Plus size={22} />
                        New Shipment
                      </button>
                    </div>
                    <ShipmentsSection shipments={shipments} onAction={handleAction} full />
                  </div>
                )}

                {activeTab === "Shipment History" && (
                  <div className="space-y-10">
                    <h1 className="text-4xl font-bold tracking-tight px-2">Shipment History</h1>
                    {shipments.filter(s => s.status === 'Delivered').length === 0 ? (
                      <EmptyState 
                        title="No Shipment History" 
                        desc="Your logistics archive is currently empty. Historical data will populate here as your deliveries reach final destination nodes."
                        icon={History}
                        actionLabel="Initiate First Shipment"
                        onAction={() => setIsWizardOpen(true)}
                      />
                    ) : (
                      <div className="space-y-4">
                        {shipments.filter(s => s.status === 'Delivered').map((s) => (
                           <div key={s.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 flex justify-between items-center hover:border-blue-500/40 transition-all">
                              <div className="flex items-center gap-4">
                                 <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                                   <History className="text-blue-400" />
                                 </div>
                                 <div>
                                    <div className="font-bold text-white font-mono">{s.trackingId}</div>
                                    <div className="text-xs text-gray-400">Delivered on {new Date().toLocaleDateString()}</div>
                                 </div>
                              </div>
                              <div className="text-sm font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">Delivered</div>
                           </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "Saved Addresses" && (
                  <div className="space-y-10">
                    <div className="flex items-center justify-between px-2">
                      <div>
                        <h1 className="text-4xl font-bold tracking-tight">Node Directory</h1>
                        <p className="text-gray-500 mt-2 font-medium">Manage your frequently utilized global origin and destination hubs.</p>
                      </div>
                      <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-2xl font-bold transition-all shadow-2xl shadow-blue-600/30 flex items-center gap-3 hover:scale-105">
                        <Plus size={22} />
                        Add New Node
                      </button>
                    </div>
                    {addresses.length === 0 ? (
                      <EmptyState 
                        title="No Saved Addresses" 
                        desc="Accelerate your operational workflow by saving frequent delivery coordinates to your private directory."
                        icon={MapPin}
                        actionLabel="Register New Hub"
                        onAction={() => {}}
                      />
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {addresses.map((addr, idx) => (
                          <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-[2rem] hover:border-blue-500/40 hover:bg-white/[0.08] transition-all group relative overflow-hidden shadow-xl">
                             <div className="flex justify-between items-start mb-6">
                               <div className="w-14 h-14 bg-blue-600/10 rounded-[1.25rem] flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-500/20 transition-all shadow-inner">
                                 <MapPin className="text-blue-400 w-7 h-7" />
                               </div>
                               <div className="flex gap-2">
                                 <button className="p-2 text-gray-500 hover:text-white transition-colors"><Edit2 size={16} /></button>
                                 <button className="p-2 text-gray-500 hover:text-rose-400 transition-colors"><Trash2 size={16} /></button>
                               </div>
                             </div>
                             <h4 className="font-bold text-xl text-white mb-2">{addr.fullName}</h4>
                             <p className="text-gray-400 leading-relaxed font-medium opacity-80">{addr.addressLine1}, {addr.city}, {addr.country}</p>
                             <div className="mt-8 flex items-center gap-2 text-[9px] font-bold text-gray-600 uppercase tracking-widest">
                               <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                               Verified Hub
                             </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "Documents" && (
                  <EmptyState 
                    title="No Documents Found" 
                    desc="Shipping labels, digital invoices, and cargo receipts will be automatically archived here post-generation."
                    icon={FileText}
                  />
                )}

                {activeTab === "Notifications" && (
                  <div className="space-y-10">
                    <h1 className="text-4xl font-bold tracking-tight px-2">Operational Alerts</h1>
                    {notifications.length === 0 ? (
                      <EmptyState 
                        title="No Active Alerts" 
                        desc="Your operational queue is clear. We'll alert you to shipment updates and account status changes here."
                        icon={Bell}
                      />
                    ) : (
                      <div className="space-y-6 max-w-4xl">
                        {notifications.map((n, idx) => (
                          <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-[1.5rem] flex gap-6 hover:bg-white/[0.08] transition-all group shadow-lg">
                            <div className="w-3 h-3 rounded-full bg-blue-500 mt-2.5 shrink-0 shadow-[0_0_10px_rgba(59,130,246,0.5)] group-hover:scale-125 transition-transform"></div>
                            <div className="flex-1 space-y-2">
                              <p className="text-base text-white font-semibold leading-relaxed">{n.message}</p>
                              <div className="flex items-center gap-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                                <span className="flex items-center gap-1.5"><Clock size={12} /> {new Date(n.timestamp).toLocaleString()}</span>
                                <span className="w-1 h-1 rounded-full bg-gray-700"></span>
                                <span className="text-blue-500/80">Priority Alert</span>
                              </div>
                            </div>
                            <button className="self-center p-2 text-gray-600 hover:text-white transition-colors"><Trash2 size={18} /></button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "Profile" && (
                  <div className="max-w-5xl space-y-12">
                    <div className="flex items-center gap-10">
                       <div className="w-40 h-40 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-600 p-[4px] shadow-2xl">
                          <div className="w-full h-full rounded-[2.25rem] bg-[#0A0C10] flex items-center justify-center overflow-hidden border border-white/5">
                            <User className="text-white w-20 h-20 opacity-80" />
                          </div>
                       </div>
                       <div className="space-y-3">
                         <div className="flex items-center gap-3">
                            <h1 className="text-5xl font-bold text-white tracking-tight">{user.firstName} {user.lastName}</h1>
                            <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg text-[10px] font-bold text-blue-400 uppercase tracking-widest mt-2">Verified</div>
                         </div>
                         <p className="text-gray-400 font-medium text-lg flex items-center gap-3">
                           <Globe size={18} className="text-blue-500" />
                           International Client · Account ID: <span className="font-mono text-white opacity-80">{user.uid.substring(0, 12)}</span>
                         </p>
                         <div className="flex items-center gap-4 mt-8">
                           <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-2xl text-sm font-bold transition-all shadow-xl shadow-blue-600/20">Manage Credentials</button>
                           <button className="glass px-8 py-3 rounded-2xl text-sm font-bold text-white border-white/10 hover:bg-white/5 backdrop-blur-md">Privacy Settings</button>
                         </div>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                       <div className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] space-y-8 shadow-xl">
                         <h3 className="text-xl font-bold border-b border-white/5 pb-6 flex items-center gap-3">
                           <Shield size={20} className="text-blue-400" />
                           Account Intelligence
                         </h3>
                         <div className="grid grid-cols-1 gap-y-8">
                            <DetailItem label="Full Registered Name" value={`${user.firstName} ${user.lastName}`} />
                            <DetailItem label="Primary Authentication Email" value={user.email} />
                            <DetailItem label="Global Contact Number" value="+1 (555) 000-0000" />
                            <DetailItem label="Member Since" value="July 2026" />
                         </div>
                       </div>
                       <div className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] space-y-8 shadow-xl">
                         <h3 className="text-xl font-bold border-b border-white/5 pb-6 flex items-center gap-3">
                            <Settings size={20} className="text-blue-400" />
                            Portal Preferences
                         </h3>
                         <div className="space-y-5">
                            <PreferenceToggle label="Email Delivery Alerts" active />
                            <PreferenceToggle label="Real-time Satellite SMS" active={false} />
                            <PreferenceToggle label="Biometric Authentication" active />
                            <PreferenceToggle label="Advanced Logistics View" active />
                            <PreferenceToggle label="Priority Routing Support" active />
                         </div>
                       </div>
                    </div>
                  </div>
                )}

                {activeTab === "Support Center" && (
                  <div className="space-y-12">
                    <div className="px-2">
                      <h1 className="text-4xl font-bold tracking-tight">Support Operations</h1>
                      <p className="text-gray-500 mt-2 font-medium text-lg">24/7 technical assistance and global logistics guidance for premium accounts.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      <SupportCard 
                        title="Create Support Ticket" 
                        desc="Submit detailed technical inquiries directly to our global infrastructure support team."
                        icon={Plus}
                        action="Open Ticket"
                        onClick={() => handleAction('create')}
                      />
                      <SupportCard 
                        title="Priority Live Chat" 
                        desc="Instant connectivity with a senior logistics engineer for real-time problem solving."
                        icon={MessageSquare}
                        action="Initialize Session"
                        onClick={() => {}}
                      />
                      <SupportCard 
                        title="Logistics Wiki" 
                        desc="Explore comprehensive shipping guides, protocols, and international documentation standards."
                        icon={Globe}
                        action="Access Wiki"
                        onClick={() => {}}
                      />
                      <SupportCard 
                        title="Operational FAQ" 
                        desc="Quick reference for common logistics workflows, billing inquiries, and node registrations."
                        icon={HelpCircle}
                        action="View Protocols"
                        onClick={() => {}}
                      />
                      <SupportCard 
                        title="Emergency Hotline" 
                        desc="Direct satellite voice link for urgent cargo interventions and critical network delays."
                        icon={Shield}
                        action="+1 (800) BLUE-PEAK"
                        onClick={() => {}}
                      />
                    </div>
                  </div>
                )}

                {activeTab === "Settings" && (
                  <div className="space-y-10">
                    <h1 className="text-4xl font-bold tracking-tight px-2">Account Management Center</h1>
                    <div className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] shadow-xl space-y-8">
                       <h3 className="text-xl font-bold flex items-center gap-3"><Settings className="text-blue-500"/> Preferences</h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="space-y-2">
                           <label className="text-xs font-bold text-gray-500 uppercase">Interface Language</label>
                           <select 
                             value={settings.language} 
                             onChange={(e) => settings.setLanguage(e.target.value)}
                             className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:ring-2 focus:ring-blue-500/50"
                           >
                             {[
                               { v: "en", l: "English" }, { v: "fr", l: "Français" }, { v: "es", l: "Español" }, { v: "pt", l: "Português" },
                               { v: "de", l: "Deutsch" }, { v: "it", l: "Italiano" }, { v: "nl", l: "Nederlands" }, { v: "pl", l: "Polski" },
                               { v: "tr", l: "Türkçe" }, { v: "ru", l: "Русский" }, { v: "uk", l: "Українська" }, { v: "ar", l: "العربية" },
                               { v: "he", l: "עברית" }, { v: "hi", l: "हिन्दी" }, { v: "ur", l: "اردو" }, { v: "bn", l: "বাংলা" },
                               { v: "zh-cn", l: "中文 (简体)" }, { v: "zh-tw", l: "中文 (繁體)" }, { v: "ja", l: "日本語" }, { v: "ko", l: "한국어" },
                               { v: "th", l: "ไทย" }, { v: "vi", l: "Tiếng Việt" }, { v: "id", l: "Bahasa Indonesia" }, { v: "ms", l: "Bahasa Melayu" },
                               { v: "sw", l: "Kiswahili" }, { v: "ha", l: "Hausa" }, { v: "yo", l: "Yorùbá" }, { v: "ig", l: "Igbo" },
                               { v: "zu", l: "isiZulu" }, { v: "af", l: "Afrikaans" }
                             ].map(lang => (
                               <option key={lang.v} value={lang.v}>{lang.l}</option>
                             ))}
                           </select>
                         </div>
                         <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase">Theme</label>
                            <div className="flex gap-2">
                              {["light", "dark", "system"].map(t => (
                                <button key={t} onClick={() => settings.setTheme(t as any)} className={cn("flex-1 p-4 rounded-2xl border font-bold text-sm capitalize", settings.theme === t ? "bg-blue-600 border-blue-600" : "bg-white/5 border-white/10")}>{t}</button>
                              ))}
                            </div>
                         </div>
                       </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      <AIAssistant />
      <ShipmentWizard isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} />
    </div>
  );
}

// --- Detail & Helper Components ---

function DetailItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="space-y-1">
      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] block">{label}</span>
      <span className="text-base text-white font-bold tracking-tight">{value}</span>
    </div>
  );
}

function SupportCard({ title, desc, icon: Icon, action, onClick }: { title: string, desc: string, icon: any, action: string, onClick: () => void }) {
  return (
    <div className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] hover:border-blue-500/40 hover:bg-white/[0.08] transition-all group flex flex-col items-start shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full blur-[60px] group-hover:bg-blue-600/10 transition-all"></div>
      <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-8 border border-blue-500/20 group-hover:scale-110 transition-transform shadow-inner">
        <Icon className="text-blue-400 w-7 h-7" />
      </div>
      <h4 className="text-white font-bold text-xl mb-3 tracking-tight">{title}</h4>
      <p className="text-gray-500 font-medium leading-relaxed mb-10 flex-1 opacity-90">{desc}</p>
      <button onClick={onClick} className="text-blue-500 text-[11px] font-bold hover:text-blue-400 transition-colors uppercase tracking-[0.2em] flex items-center gap-2">
        {action}
        <ChevronRight size={14} />
      </button>
    </div>
  );
}

function PreferenceToggle({ label, active }: { label: string, active: boolean }) {
  return (
    <div className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/[0.08] transition-all group">
      <span className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors">{label}</span>
      <div className={cn(
        "w-12 h-6 rounded-full relative transition-all duration-300 cursor-pointer shadow-inner",
        active ? "bg-blue-600" : "bg-gray-800"
      )}>
        <div className={cn(
          "absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 shadow-md",
          active ? "right-1" : "left-1"
        )}></div>
      </div>
    </div>
  );
}
