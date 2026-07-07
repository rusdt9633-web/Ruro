"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, User, MapPin, Package, Shield, 
  CreditCard, CheckCircle2, ArrowRight, ArrowLeft,
  Thermometer, AlertTriangle, FileText, QrCode, Download,
  Globe, Search, Building2, Truck
} from "lucide-react";
import { addShipment, getCurrentUser, Shipment, addNotification, addActivityLog } from "@/lib/storage";

const InputField = ({ label, ...props }: any) => (
  <div className="space-y-1">
      <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">{label}</label>
      <input {...props} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-blue-500 focus:outline-none transition-all" />
  </div>
);

export default function ShipmentWizard({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [createdShipment, setCreatedShipment] = useState<Shipment | null>(null);
  const [formData, setFormData] = useState({
    type: "domestic", purpose: "personal", category: "parcel", description: "", value: "",
    senderName: "", senderCompany: "", senderPhone: "", senderEmail: "", senderCountry: "", senderState: "", senderCity: "", senderStreet: "", senderZip: "",
    recipientName: "", recipientCompany: "", recipientPhone: "", recipientEmail: "", recipientCountry: "", recipientState: "", recipientCity: "", recipientStreet: "", recipientZip: "",
    packageType: "box", weight: "", length: "", width: "", height: "", quantity: "1",
    shippingService: "",
    pickupMethod: "schedule",
    pickupDate: "",
    pickupTime: "",
    paymentMethod: "card",
  });

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const user = getCurrentUser();
      const trackingId = `BPK-${Math.floor(1000+Math.random()*9000)}-${Math.floor(1000+Math.random()*9000)}-${Math.floor(1000+Math.random()*9000)}`;
      const shipmentId = `SHIP-${Date.now()}`;
      
      const shipmentData: Shipment = {
        id: shipmentId,
        trackingId,
        bookingRef: `BK-${Math.floor(100000+Math.random()*900000)}`,
        createdAt: new Date().toISOString(),
        status: "Shipment Created",
        currentLocation: "Origin Facility",
        userId: user?.uid,
        sender: { fullName: formData.senderName, city: formData.senderCity, country: formData.senderCountry, street: formData.senderStreet, zip: formData.senderZip },
        recipient: { fullName: formData.recipientName, city: formData.recipientCity, country: formData.recipientCountry, street: formData.recipientStreet, zip: formData.recipientZip },
        shipmentInfo: {
            type: formData.type,
            purpose: formData.purpose,
            category: formData.category,
            service: formData.shippingService || 'BluePeak Express',
            weight: formData.weight,
            dimensions: `${formData.length}x${formData.width}x${formData.height} cm`,
            declaredValue: formData.value,
        },
        timeline: [
            { status: "Shipment Created", location: "Origin Facility", timestamp: new Date().toISOString(), description: "Shipment details received" },
            { status: "Payment Confirmed", location: "Origin Facility", timestamp: new Date().toISOString(), description: "Payment verified" }
        ],
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        documents: {
            labelUrl: "/docs/label.pdf",
            invoiceUrl: "/docs/invoice.pdf",
            qrCode: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + trackingId,
            barcode: "https://barcode.tec-it.com/barcode.ashx?data=" + trackingId
        }
      };

      addShipment(shipmentData);
      addNotification({
        userId: user?.uid,
        type: 'shipment',
        title: 'Shipment Created',
        message: `Shipment ${trackingId} has been successfully created.`,
      });
      addActivityLog({
        userId: user?.uid,
        message: `Shipment ${trackingId} created`,
        type: 'success',
      });
      
      setCreatedShipment(shipmentData);
      setStep(9);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;
  
  const renderStep = () => {
    switch(step) {
      case 1: return <div className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Shipment Type</label>
            <select value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})} className="w-full bg-white/5 p-4 rounded-xl border border-white/10 text-white">
                <option value="domestic">Domestic</option>
                <option value="international">International</option>
            </select>
          </div>
          <InputField label="Shipment Purpose" value={formData.purpose} onChange={(e: any) => setFormData({...formData, purpose: e.target.value})} placeholder="e.g. Commercial" />
        </div>
        <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} placeholder="Package Description" className="w-full bg-white/5 p-4 rounded-xl h-32 border border-white/10 text-white"/>
      </div>;
      case 2: return <div className="space-y-6">
        <div className="flex gap-4">
            <button className="flex-1 bg-blue-600 p-4 rounded-xl font-bold flex items-center justify-center gap-2"><Search size={18}/> Search Address</button>
            <button className="flex-1 bg-white/5 p-4 rounded-xl font-bold flex items-center justify-center gap-2"><MapPin size={18}/> Use Current Location</button>
        </div>
        <div className="grid grid-cols-2 gap-6">
            <InputField label="Sender Name" value={formData.senderName} onChange={(e: any) => setFormData({...formData, senderName: e.target.value})} />
            <InputField label="Company Name" value={formData.senderCompany} onChange={(e: any) => setFormData({...formData, senderCompany: e.target.value})} />
            <InputField label="Phone" value={formData.senderPhone} onChange={(e: any) => setFormData({...formData, senderPhone: e.target.value})} />
            <InputField label="Email" value={formData.senderEmail} onChange={(e: any) => setFormData({...formData, senderEmail: e.target.value})} />
        </div>
        <InputField label="Street Address" value={formData.senderStreet} onChange={(e: any) => setFormData({...formData, senderStreet: e.target.value})} />
        <div className="grid grid-cols-3 gap-4">
            <InputField label="City" value={formData.senderCity} onChange={(e: any) => setFormData({...formData, senderCity: e.target.value})} />
            <InputField label="State" value={formData.senderState} onChange={(e: any) => setFormData({...formData, senderState: e.target.value})} />
            <InputField label="Zip" value={formData.senderZip} onChange={(e: any) => setFormData({...formData, senderZip: e.target.value})} />
        </div>
      </div>;
      case 3: return <div className="space-y-6">
        <div className="flex gap-4">
            <button className="flex-1 bg-white/5 p-4 rounded-xl font-bold flex items-center justify-center gap-2"><Search size={18}/> Search Address</button>
            <button className="flex-1 bg-white/5 p-4 rounded-xl font-bold flex items-center justify-center gap-2"><Building2 size={18}/> Saved Addresses</button>
        </div>
        <div className="grid grid-cols-2 gap-6">
            <InputField label="Recipient Name" value={formData.recipientName} onChange={(e: any) => setFormData({...formData, recipientName: e.target.value})} />
            <InputField label="Company Name" value={formData.recipientCompany} onChange={(e: any) => setFormData({...formData, recipientCompany: e.target.value})} />
            <InputField label="Phone" value={formData.recipientPhone} onChange={(e: any) => setFormData({...formData, recipientPhone: e.target.value})} />
            <InputField label="Email" value={formData.recipientEmail} onChange={(e: any) => setFormData({...formData, recipientEmail: e.target.value})} />
        </div>
        <InputField label="Street Address" value={formData.recipientStreet} onChange={(e: any) => setFormData({...formData, recipientStreet: e.target.value})} />
        <div className="grid grid-cols-3 gap-4">
            <InputField label="City" value={formData.recipientCity} onChange={(e: any) => setFormData({...formData, recipientCity: e.target.value})} />
            <InputField label="State" value={formData.recipientState} onChange={(e: any) => setFormData({...formData, recipientState: e.target.value})} />
            <InputField label="Zip" value={formData.recipientZip} onChange={(e: any) => setFormData({...formData, recipientZip: e.target.value})} />
        </div>
      </div>;
      case 4: return <div className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Package Category</label>
                <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full bg-white/5 p-4 rounded-xl border border-white/10 text-white">
                    <option value="parcel">Parcel</option>
                    <option value="pallet">Pallet</option>
                    <option value="freight">Freight</option>
                    <option value="electronics">Electronics</option>
                </select>
            </div>
            <InputField label="Weight (kg)" value={formData.weight} onChange={(e: any) => setFormData({...formData, weight: e.target.value})} />
        </div>
        <div className="grid grid-cols-3 gap-4">
            <InputField label="Length (cm)" value={formData.length} onChange={(e: any) => setFormData({...formData, length: e.target.value})} />
            <InputField label="Width (cm)" value={formData.width} onChange={(e: any) => setFormData({...formData, width: e.target.value})} />
            <InputField label="Height (cm)" value={formData.height} onChange={(e: any) => setFormData({...formData, height: e.target.value})} />
        </div>
        <div className="bg-blue-600/10 border border-blue-600/20 p-4 rounded-xl text-blue-400 text-sm">
            Volumetric Weight: {((Number(formData.length) || 0) * (Number(formData.width) || 0) * (Number(formData.height) || 0) / 5000).toFixed(2)} kg
        </div>
      </div>;
      case 5: return <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
            { name: "BluePeak Express", code: "BPX", price: "$45.00", delivery: "2 Days", transit: "48 hours", insurance: "Included", weight: "50kg", tracking: "Yes", signature: "Yes", co2: "1.2kg" },
            { name: "BluePeak Standard", code: "BPS", price: "$15.00", delivery: "5 Days", transit: "120 hours", insurance: "Optional", weight: "30kg", tracking: "Yes", signature: "No", co2: "0.8kg" },
            { name: "BluePeak Air", code: "BPA", price: "$120.00", delivery: "1 Day", transit: "24 hours", insurance: "Included", weight: "100kg", tracking: "Yes", signature: "Yes", co2: "3.5kg" }
        ].map(option => (
            <div key={option.name} onClick={() => setFormData({...formData, shippingService: option.name})} className={`p-6 rounded-2xl border ${formData.shippingService === option.name ? "border-blue-600 bg-blue-600/10" : "border-white/10 bg-white/5"} cursor-pointer hover:border-blue-500 transition-all space-y-3`}>
                <div className="flex justify-between items-center">
                    <h4 className="font-bold text-lg">{option.name}</h4>
                    <span className="text-blue-500 font-bold text-xl">{option.price}</span>
                </div>
                <div className="text-sm text-gray-400 space-y-1">
                    <p>Estimated Delivery: {option.delivery} ({option.transit})</p>
                    <p>Insurance: {option.insurance}</p>
                    <p>Tracking: {option.tracking}</p>
                    <p>Signature Required: {option.signature}</p>
                    <p>Carbon Emissions Estimate: {option.co2}</p>
                </div>
            </div>
        ))}
      </div>;
      case 6: return <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div onClick={() => setFormData({...formData, pickupMethod: "schedule"})} className={`p-6 rounded-2xl border ${formData.pickupMethod === "schedule" ? "border-blue-600 bg-blue-600/10" : "border-white/10 bg-white/5"} cursor-pointer hover:border-blue-500 transition-all`}>
            <h4 className="font-bold mb-2">Schedule Pickup</h4>
            <p className="text-sm text-gray-400">A BluePeak courier will collect the shipment.</p>
          </div>
          <div onClick={() => setFormData({...formData, pickupMethod: "dropoff"})} className={`p-6 rounded-2xl border ${formData.pickupMethod === "dropoff" ? "border-blue-600 bg-blue-600/10" : "border-white/10 bg-white/5"} cursor-pointer hover:border-blue-500 transition-all`}>
            <h4 className="font-bold mb-2">Drop Off</h4>
            <p className="text-sm text-gray-400">Deliver to a BluePeak branch.</p>
          </div>
        </div>
        {formData.pickupMethod === "schedule" && (
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
                <h4 className="font-bold">Pickup Details</h4>
                <div className="grid grid-cols-2 gap-4">
                    <InputField label="Pickup Date" type="date" value={formData.pickupDate || ""} onChange={(e: any) => setFormData({...formData, pickupDate: e.target.value})} />
                    <InputField label="Pickup Time" type="time" value={formData.pickupTime || ""} onChange={(e: any) => setFormData({...formData, pickupTime: e.target.value})} />
                </div>
            </div>
        )}
      </div>;
      case 7: return <div className="space-y-6">
        {[
          { title: "Sender Information", fields: [{ l: "Name", v: formData.senderName }, { l: "City", v: formData.senderCity }, { l: "Country", v: formData.senderCountry }] },
          { title: "Recipient Information", fields: [{ l: "Name", v: formData.recipientName }, { l: "City", v: formData.recipientCity }, { l: "Country", v: formData.recipientCountry }] },
          { title: "Package Details", fields: [{ l: "Weight", v: formData.weight + " kg" }, { l: "Dimensions", v: `${formData.length}x${formData.width}x${formData.height} cm` }] },
          { title: "Shipping Service", fields: [{ l: "Service", v: formData.shippingService }] },
          { title: "Pickup Method", fields: [{ l: "Method", v: formData.pickupMethod }, { l: "Date", v: (formData as any).pickupDate }, { l: "Time", v: (formData as any).pickupTime }] }
        ].map(section => (
            <div key={section.title} className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
                <h4 className="font-bold text-lg">{section.title}</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    {section.fields.map(f => <p key={f.l} className="text-gray-500">{f.l}: <span className="text-white">{f.v}</span></p>)}
                </div>
            </div>
        ))}
      </div>;
      case 8: return <div>Payment (Success Animation)...</div>;
      case 9: return <div className="text-center space-y-6">
        <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto" />
        <h3 className="text-2xl font-bold">Shipment Confirmed!</h3>
        <p className="text-gray-400">Tracking: <span className="font-mono text-white">{createdShipment?.trackingId}</span></p>
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-left space-y-4">
             <div className="flex justify-between"><span>Tracking ID:</span><span className="font-mono text-blue-400">{createdShipment?.trackingId}</span></div>
             <div className="flex justify-between"><span>Booking Ref:</span><span className="font-mono">{createdShipment?.bookingRef}</span></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <button className="bg-blue-600 p-4 rounded-xl font-bold flex items-center justify-center gap-2"><Download size={18}/> Label</button>
            <button className="bg-white/5 p-4 rounded-xl font-bold flex items-center justify-center gap-2"><Download size={18}/> Invoice</button>
        </div>
      </div>;
    }
  };

  const handleContinue = () => {
    if (step === 8) handleSubmit();
    else setStep(s => Math.min(8, s+1));
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#050B14] text-white flex flex-col h-[100dvh] overflow-hidden">
        {/* Full-screen wizard header */}
        <div className="flex items-center justify-between p-4 md:p-8 border-b border-white/10">
            <div className="flex items-center gap-4">
                <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl"><X /></button>
                <h1 className="text-xl font-bold">Create Shipment</h1>
            </div>
            {/* Stepper */}
            <div className="flex gap-1 md:gap-2">
                {[1,2,3,4,5,6,7,8].map((i) => (
                    <div key={i} className={`h-1 w-6 md:w-10 rounded-full ${i <= step ? "bg-blue-600" : "bg-white/10"}`} />
                ))}
            </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-4xl mx-auto w-full">
            <h2 className="text-3xl font-bold mb-8">
              {step === 1 ? "Shipment Overview" : 
               step === 2 ? "Sender Information" :
               step === 3 ? "Recipient Information" :
               step === 4 ? "Package Information" :
               step === 5 ? "Shipping Options" :
               step === 6 ? "Pickup Method" :
               step === 7 ? "Review Shipment" : "Payment"}
            </h2>
            {renderStep()}
        </div>

        {/* Footer */}
        {step !== 9 && (
        <div className="p-4 md:p-8 border-t border-white/10 flex justify-between bg-[#0A111F]">
            <button onClick={() => setStep(s => Math.max(1, s-1))} className="px-6 py-3 bg-white/5 rounded-xl font-bold flex items-center gap-2 hover:bg-white/10"><ArrowLeft size={18}/> Back</button>
            <button onClick={handleContinue} className="px-6 py-3 bg-blue-600 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-500">{step === 8 ? "Pay Now" : "Continue"} <ArrowRight size={18}/></button>
        </div>
        )}
    </div>
  );
}
