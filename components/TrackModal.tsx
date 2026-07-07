"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Search, Package, MapPin, Truck, Plane, Clock, CheckCircle2, AlertCircle, ArrowRight, Activity, Globe, Bell, Download, Printer, Share2, HelpCircle } from "lucide-react";
import { findShipmentByTracking, Shipment } from "@/lib/storage";

interface TrackModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTrackingId?: string;
}

export default function TrackModal({ isOpen, onClose, initialTrackingId }: TrackModalProps) {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingMessages = [
    "Connecting to BluePeak Global Network...",
    "Retrieving shipment information...",
    "Verifying shipment history...",
    "Loading route information...",
    "Preparing live tracking dashboard..."
  ];

  useEffect(() => {
    if (initialTrackingId) {
      setTrackingNumber(initialTrackingId);
      handleTrack(initialTrackingId);
    }
  }, [initialTrackingId]);

  const handleTrack = async (num: string = trackingNumber) => {
    if (!num.trim()) {
      setError("Please enter a valid tracking number, Shipment ID, or Booking Reference.");
      return;
    }

    console.log("Tracking search for:", num.trim());
    setError(null);
    setIsSearching(true);
    setShipment(null);
    setLoadingStep(0);

    for (let i = 0; i < loadingMessages.length; i++) {
      setLoadingStep(i);
      await new Promise(r => setTimeout(r, 600));
    }

    try {
      const docData = findShipmentByTracking(num.trim());
      console.log("Tracking result:", docData);
      
      if (docData) {
        setShipment(docData);
      } else {
        setError("Shipment Not Found. Please verify the tracking number and try again.");
      }
    } catch (err) {
      console.error("Tracking error:", err);
      setError("An error occurred while retrieving shipment data. Please try again later.");
    } finally {
      setIsSearching(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-[#050B14] text-white flex flex-col">
      {/* Premium Header */}
      <div className="px-8 py-6 border-b border-white/10 flex justify-between items-center bg-[#0A111F]/50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <Package className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tighter">BluePeak Tracking Command Center</h2>
        </div>
        <button onClick={onClose} className="p-3 hover:bg-white/10 rounded-2xl text-slate-400 hover:text-white transition-all">
          <X className="w-7 h-7" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {!shipment && !isSearching ? (
          /* Search Landing State */
          <div className="h-full flex flex-col items-center justify-center p-12 bg-gradient-to-b from-[#0A111F] to-[#050B14]">
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center max-w-2xl w-full">
              <h1 className="text-6xl font-extrabold text-white mb-6 tracking-tighter">Track Your Shipment</h1>
              <p className="text-slate-400 text-lg mb-12">Enter your tracking number, Shipment ID, or Booking Reference to view the live status of your logistics.</p>
              
              <div className="relative mb-6">
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())}
                  placeholder="BPK-7842-5196-NGUS"
                  className="w-full bg-white/5 border border-white/20 rounded-3xl px-8 py-7 text-2xl font-mono text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                  onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 flex gap-2">
                    <Search className="text-slate-500 w-8 h-8" />
                </div>
              </div>

              {error && <div className="text-red-400 font-medium mb-6 flex items-center justify-center gap-2"><AlertCircle /> {error}</div>}
              
              <button onClick={() => handleTrack()} className="w-full py-6 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xl rounded-3xl transition-all shadow-xl shadow-blue-500/20">
                Track Shipment Now
              </button>
            </motion.div>
          </div>
        ) : isSearching ? (
          /* Loading State */
          <div className="h-full flex flex-col items-center justify-center">
            <div className="w-32 h-32 relative mb-12">
              <div className="absolute inset-0 border-8 border-blue-500/10 rounded-full" />
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-8 border-transparent border-t-blue-500 rounded-full" />
            </div>
            <AnimatePresence mode="wait">
              <motion.p key={loadingStep} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-2xl font-bold text-white tracking-tight">
                {loadingMessages[loadingStep]}
              </motion.p>
            </AnimatePresence>
          </div>
        ) : (
          /* Shipment Dashboard */
          <div className="p-8 space-y-8">
            {/* Overview & Status */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
              <div className="xl:col-span-3 bg-[#0A111F] border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row justify-between items-start gap-8">
                <div>
                  <div className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">Current Status</div>
                  <div className="flex items-center gap-4">
                    <span className={`px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wider ${getStatusColor(shipment!.status)}`}>{shipment!.status}</span>
                    <span className="text-white text-xl font-bold tracking-tight">Estimated Arrival: {shipment!.estimatedDelivery}</span>
                  </div>
                </div>
                <div className="flex gap-4">
                    <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-6 py-3 rounded-2xl font-bold transition-all"><Download size={20}/> Download Documents</button>
                    <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-2xl font-bold transition-all"><Share2 size={20}/> Share Status</button>
                </div>
              </div>
              <div className="bg-blue-600/10 border border-blue-500/20 rounded-3xl p-8 flex flex-col justify-center text-center">
                <div className="text-blue-400 font-extrabold text-5xl mb-2">65%</div>
                <div className="text-slate-400 text-sm font-bold uppercase tracking-widest">Shipment Progress</div>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Timeline */}
              <div className="bg-[#0A111F] border border-white/10 rounded-3xl p-8">
                <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3"><Activity className="text-blue-500"/> Shipment Timeline</h3>
                <div className="space-y-8 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-[3px] before:bg-white/10">
                  {shipment!.timeline.map((entry, i) => (
                    <div key={i} className="relative pl-12">
                      <div className={`absolute left-0 top-1 w-8 h-8 rounded-full flex items-center justify-center border-4 border-[#0A111F] ${i === 0 ? 'bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)]' : 'bg-slate-700'}`}>
                        <div className="w-2.5 h-2.5 rounded-full bg-white" />
                      </div>
                      <div className="text-white font-bold text-sm">{entry.status}</div>
                      <div className="text-slate-400 text-xs">{entry.location} • {new Date(entry.timestamp).toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map & Details */}
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-[#081221] border border-white/10 rounded-3xl h-[400px] relative overflow-hidden">
                   <div className="absolute inset-0 flex items-center justify-center text-slate-600 font-bold tracking-widest uppercase">Live Interactive Map</div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <InfoCard label="Tracking #" value={shipment!.trackingId} highlight />
                    <InfoCard label="Shipment ID" value={shipment!.id} />
                    <InfoCard label="Booking Ref" value={shipment!.bookingRef} />
                    <InfoCard label="Service" value={shipment!.shipmentInfo.service} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function getStatusColor(status: string) {
  switch (status.toLowerCase()) {
    case 'shipment created': return 'bg-blue-500/20 text-blue-400 border border-blue-500/20';
    case 'in transit': return 'bg-orange-500/20 text-orange-400 border border-orange-500/20';
    default: return 'bg-slate-500/20 text-slate-400 border border-slate-500/20';
  }
}

function InfoCard({ label, value, highlight }: { label: string, value: string, highlight?: boolean }) {
  return (
    <div className="bg-[#0A111F] border border-white/10 p-6 rounded-3xl">
      <div className="text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-2">{label}</div>
      <div className={`font-bold text-sm truncate ${highlight ? 'text-blue-400' : 'text-white'}`}>{value}</div>
    </div>
  );
}
