"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ChevronDown, Mail, Phone, MapPin, Globe, ShieldCheck, Cpu, BarChart3, Cloud, Lock, Zap } from "lucide-react";
import { useState } from "react";

// --- TECH & INNOVATION ---
export function TechSection() {
  const features = [
    { title: "AI Route Optimization", icon: <Cpu />, desc: "Predictive algorithms that reduce delivery times by 22%." },
    { title: "IoT Fleet Tracking", icon: <Globe />, desc: "Real-time telemetry and environmental monitoring." },
    { title: "Secure Blockchain", icon: <Lock />, desc: "Immutable digital documentation and transparent chain of custody." },
    { title: "Warehouse Automation", icon: <Zap />, desc: "Robotic sorting and autonomous inventory management." },
  ];

  return (
    <section className="py-32 bg-[#050B14] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px]" />
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">The Future of Logistics</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We are redefining the global supply chain through advanced artificial intelligence and autonomous systems.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass p-10 rounded-[2.5rem] border border-white/5 group"
            >
              <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-400 mb-8 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{f.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- INDUSTRIES ---
export function IndustriesSection() {
  const industries = [
    { title: "Retail & E-commerce", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop" },
    { title: "Healthcare & Pharma", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop" },
    { title: "Manufacturing", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" },
    { title: "Tech & Electronics", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop" },
  ];

  return (
    <section className="py-32 bg-[#081221]">
      <div className="container mx-auto px-6 mb-20 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Industries We Empower</h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Tailored logistics solutions for complex industry requirements, across every sector of the global economy.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
        {industries.map((ind, i) => (
          <div key={i} className="relative h-[600px] group overflow-hidden rounded-[3rem] cursor-pointer">
            <Image 
              src={ind.img} 
              alt={ind.title} 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-110" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
            <div className="absolute bottom-12 left-12">
              <h3 className="text-3xl font-bold text-white">{ind.title}</h3>
              <div className="mt-4 w-12 h-1 bg-blue-500 rounded-full group-hover:w-24 transition-all duration-500" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// --- FAQ ---
export function FAQSection() {
  const faqs = [
    { q: "How do I track a global shipment?", a: "You can track your shipment in real-time using our AI-powered tracking portal. Simply enter your tracking ID to see precise satellite-verified coordinates." },
    { q: "Do you handle customs brokerage?", a: "Yes, our team of global customs experts handles all documentation and regulatory compliance to ensure smooth border crossings." },
    { q: "What is your commitment to sustainability?", a: "We are committed to net-zero emissions by 2040, investing heavily in electric fleets and solar-powered distribution centers." },
    { q: "How do I integrate your API?", a: "Visit our developer portal for comprehensive documentation on our RESTful logistics APIs for enterprise integration." },
  ];

  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-32 bg-[#050B14]">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-20 text-center tracking-tight">Common Inquiries</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-3xl overflow-hidden border border-white/5">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                className="w-full p-8 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-xl font-bold text-white">{faq.q}</span>
                <ChevronDown className={`w-6 h-6 text-blue-400 transition-transform ${openIndex === i ? "rotate-180" : ""}`} />
              </button>
              {openIndex === i && (
                <div className="px-8 pb-8 text-slate-400 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- FOOTER ---
export function Footer() {
  return (
    <footer className="bg-[#02050A] pt-32 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-16 mb-24">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded-xl" />
              <span className="text-2xl font-bold text-white tracking-tighter">BluePeak <span className="text-blue-500">Logistics</span></span>
            </div>
            <p className="text-slate-500 max-w-sm mb-12 leading-relaxed">
              Powering the world's most intelligent supply chains with absolute precision, global scale, and a commitment to innovation.
            </p>
            <div className="flex gap-4">
               {[1,2,3,4].map(i => <div key={i} className="w-12 h-12 rounded-xl glass-light flex items-center justify-center text-slate-500 hover:text-white transition-colors cursor-pointer" />)}
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Solutions</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Air & Ocean Freight</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Global Warehousing</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">E-commerce Fulfillment</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Cold Chain Tech</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Company</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li className="hover:text-blue-400 transition-colors cursor-pointer">About Us</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Sustainability</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Global Network</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Careers</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Resources</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li className="hover:text-blue-400 transition-colors cursor-pointer">API Documentation</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Support Center</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Investor Relations</li>
              <li className="hover:text-blue-400 transition-colors cursor-pointer">Newsroom</li>
            </ul>
          </div>
        </div>
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-slate-600 text-[10px] uppercase font-bold tracking-[0.2em]">
          <p>© {new Date().getFullYear()} BluePeak Logistics Global. All rights reserved.</p>
          <div className="flex gap-12">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-white cursor-pointer transition-colors">Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
