"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Ship, Plane, Truck, Warehouse, Globe, ShieldCheck, Cpu, ArrowRight } from "lucide-react";
import Image from "next/image";
import { addUser, findUser, setCurrentUser } from "@/lib/storage";
import { useRouter } from "next/navigation";
import bcrypt from "bcryptjs";

export default function AuthPortal() {
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    accountType: "individual",
    companyName: "",
    industry: "",
    address: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        const user = findUser(formData.email);
        if (!user || !(await bcrypt.compare(formData.password, user.password))) {
          throw new Error("Invalid email or password");
        }
        setCurrentUser(user);
        router.push("/dashboard");
      } else {
        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
          throw new Error("Invalid email format");
        }

        if (formData.password !== formData.confirmPassword) {
          throw new Error("Passwords do not match");
        }
        
        console.log("Checking if user exists for email:", formData.email);
        const existingUser = findUser(formData.email);
        if (existingUser) {
          throw new Error(`Email ${formData.email} is already registered. Found: ${JSON.stringify(existingUser.email)}`);
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(formData.password, 10);

        const newUser = {
          uid: "u-" + Math.floor(100000 + Math.random() * 900000),
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          password: hashedPassword, // Store hashed password
          accountType: formData.accountType,
          companyName: formData.companyName,
          industry: formData.industry,
          address: formData.address,
          customerNumber: "BP-" + Math.floor(100000 + Math.random() * 900000),
          createdAt: new Date().toISOString(),
          role: "customer"
        };

        addUser(newUser);
        setCurrentUser(newUser);

        router.push("/dashboard");
      }
    } catch (err: any) {
      console.error("Registration error:", err); // ADDED LOGGING
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-[#050B14] flex flex-col md:flex-row font-sans">
      {/* Left Side: Cinematic Branding */}
      <div className="hidden md:flex md:w-1/2 relative overflow-hidden bg-blue-950">
        <Image 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2000&auto=format&fit=crop" 
          alt="Logistics Hub"
          fill
          className="object-cover opacity-40 grayscale"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-transparent" />
        
        <div className="relative z-10 p-16 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 bg-blue-600 rounded-xl" />
              <span className="text-3xl font-bold text-white tracking-tighter">BluePeak</span>
            </div>
            
            <h2 className="text-5xl font-bold text-white leading-tight mb-8">
              The Future of <br />
              <span className="text-blue-500">Global Supply Chains</span>
            </h2>
            
            <div className="grid grid-cols-2 gap-8">
              <FeatureItem icon={<Globe className="w-5 h-5" />} text="Ship Worldwide" />
              <FeatureItem icon={<ShieldCheck className="w-5 h-5" />} text="Secure Logistics" />
              <FeatureItem icon={<Cpu className="w-5 h-5" />} text="AI Powered" />
              <FeatureItem icon={<Truck className="w-5 h-5" />} text="Live Tracking" />
            </div>
          </div>
          
          <div className="text-slate-400 text-sm">
            © 2024 BluePeak Logistics. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right Side: Auth Forms */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-24 overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="mb-12">
            <h1 className="text-3xl font-bold text-white mb-2">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-slate-400">
              {isLogin ? "Sign in to manage your global shipments." : "Join our enterprise logistics network."}
            </p>
          </div>

          {/* Tabs */}
          <div className="flex bg-white/5 p-1 rounded-2xl mb-10">
            <button 
              onClick={() => { setIsLogin(true); setError(""); }}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${isLogin ? "bg-blue-600 text-white shadow-lg" : "text-slate-500 hover:text-slate-300"}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => { setIsLogin(false); setError(""); setStep(1); }}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${!isLogin ? "bg-blue-600 text-white shadow-lg" : "text-slate-500 hover:text-slate-300"}`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm">
                {error}
              </div>
            )}

            {isLogin ? (
              <div className="space-y-6">
                <InputGroup 
                  label="Email Address" 
                  type="email" 
                  value={formData.email} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e, "email")}
                  placeholder="name@company.com"
                />
                <InputGroup 
                  label="Password" 
                  type="password" 
                  value={formData.password} 
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e, "password")}
                  placeholder="••••••••"
                />
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold rounded-2xl transition-all shadow-xl flex items-center justify-center gap-2"
                >
                  {loading ? "Authenticating..." : "Sign In"}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  {step === 1 && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <InputGroup label="First Name" value={formData.firstName} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e, "firstName")} placeholder="John" />
                        <InputGroup label="Last Name" value={formData.lastName} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e, "lastName")} placeholder="Doe" />
                      </div>
                      <InputGroup label="Email" type="email" value={formData.email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e, "email")} placeholder="john@example.com" />
                      <InputGroup label="Phone" type="tel" value={formData.phone} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e, "phone")} placeholder="+1 (555) 000-0000" />
                      <button type="button" onClick={nextStep} className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all">Next</button>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <InputGroup label="Password" type="password" value={formData.password} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e, "password")} placeholder="••••••••" />
                      <InputGroup label="Confirm Password" type="password" value={formData.confirmPassword} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e, "confirmPassword")} placeholder="••••••••" />
                      <div className="flex gap-4">
                        <button type="button" onClick={prevStep} className="flex-1 py-4 glass text-white font-bold rounded-2xl">Back</button>
                        <button type="button" onClick={nextStep} className="flex-1 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl">Next</button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6">
                       <div className="space-y-3">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Account Type</label>
                        <div className="grid grid-cols-2 gap-4">
                          <button 
                            type="button" 
                            onClick={() => setFormData({...formData, accountType: "individual"})}
                            className={`py-4 rounded-2xl border transition-all ${formData.accountType === "individual" ? "bg-blue-600/10 border-blue-600 text-white" : "bg-white/5 border-white/10 text-slate-400"}`}
                          > Individual </button>
                          <button 
                            type="button" 
                            onClick={() => setFormData({...formData, accountType: "business"})}
                            className={`py-4 rounded-2xl border transition-all ${formData.accountType === "business" ? "bg-blue-600/10 border-blue-600 text-white" : "bg-white/5 border-white/10 text-slate-400"}`}
                          > Business </button>
                        </div>
                      </div>
                      {formData.accountType === "business" && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                          <InputGroup label="Company Name" value={formData.companyName} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e, "companyName")} placeholder="Logistics Corp" />
                          <InputGroup label="Industry" value={formData.industry} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e, "industry")} placeholder="E-commerce" />
                        </motion.div>
                      )}
                      <div className="flex gap-4">
                        <button type="button" onClick={prevStep} className="flex-1 py-4 glass text-white font-bold rounded-2xl">Back</button>
                        <button type="submit" disabled={loading} className="flex-1 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-xl">{loading ? "Creating..." : "Finish"}</button>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

function FeatureItem({ icon, text }: { icon: any, text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-600/20 flex items-center justify-center text-blue-400">
        {icon}
      </div>
      <span className="text-white font-medium text-sm">{text}</span>
    </div>
  );
}

function InputGroup({ label, type = "text", value, onChange, placeholder }: { label: string, type?: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder?: string }) {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">{label}</label>
      <input 
        required
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-colors"
      />
    </div>
  );
}
