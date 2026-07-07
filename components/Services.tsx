"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Plane, Ship, Truck, Box, Zap, ThermometerSnowflake, ShieldAlert, ShoppingCart, RefreshCw, Warehouse } from "lucide-react";

const services = [
  {
    title: "Express Delivery",
    desc: "Global time-definite delivery with end-to-end priority handling.",
    img: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop",
    icon: <Zap className="w-6 h-6" />
  },
  {
    title: "Air Freight",
    desc: "Next-generation cargo solutions for high-velocity global trade.",
    img: "https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?q=80&w=2070&auto=format&fit=crop",
    icon: <Plane className="w-6 h-6" />
  },
  {
    title: "Ocean Freight",
    desc: "Scalable sea transport solutions for massive global volume.",
    img: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=2070&auto=format&fit=crop",
    icon: <Ship className="w-6 h-6" />
  },
  {
    title: "Road Freight",
    desc: "Seamless continental trucking networks and last-mile delivery.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
    icon: <Truck className="w-6 h-6" />
  },
  {
    title: "Global Warehousing",
    desc: "Smart inventory management in strategic regional hubs.",
    img: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2072&auto=format&fit=crop",
    icon: <Warehouse className="w-6 h-6" />
  },
  {
    title: "Cold Chain",
    desc: "Precise temperature-controlled logistics for sensitive cargo.",
    img: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=2070&auto=format&fit=crop",
    icon: <ThermometerSnowflake className="w-6 h-6" />
  }
];

export default function Services() {
  return (
    <section className="py-32 bg-[#081221]">
      <div className="container mx-auto px-6 mb-24">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Enterprise Logistics</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              We provide a comprehensive ecosystem of logistics services designed to power global commerce with absolute precision and reliability.
            </p>
          </div>
          <div className="hidden md:block">
            <button className="px-8 py-4 glass hover:bg-white/5 text-white font-bold rounded-2xl transition-all">
              View All Services
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 max-w-[1600px] mx-auto">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="group relative h-[550px] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl"
          >
            <Image
              src={service.img}
              alt={service.title}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
            
            <div className="absolute bottom-0 left-0 w-full p-10 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
              <div className="w-14 h-14 bg-blue-600/20 backdrop-blur-xl rounded-2xl flex items-center justify-center text-blue-400 mb-8 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                {service.icon}
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-slate-300 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 leading-relaxed line-clamp-2">
                {service.desc}
              </p>
              <div className="mt-8 flex items-center gap-3 text-blue-400 font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                Explore Solution <RefreshCw className="w-4 h-4 animate-spin-slow" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
