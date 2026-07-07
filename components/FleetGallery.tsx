"use client";

import { motion } from "motion/react";
import Image from "next/image";

const fleet = [
  { src: "https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?q=80&w=2000&auto=format&fit=crop", title: "Cargo Aircraft", category: "Air Fleet" },
  { src: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=2000&auto=format&fit=crop", title: "Container Ships", category: "Sea Fleet" },
  { src: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2000&auto=format&fit=crop", title: "Smart Warehousing", category: "Infrastructure" },
  { src: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2000&auto=format&fit=crop", title: "Heavy Logistics", category: "Road Fleet" },
  { src: "https://images.unsplash.com/photo-1473445733995-882ed04b4cb9?q=80&w=2000&auto=format&fit=crop", title: "Distribution Center", category: "Strategic Hubs" },
  { src: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=2000&auto=format&fit=crop", title: "Cold Chain Tech", category: "Specialized" },
];

export default function FleetGallery() {
  return (
    <section className="py-32 bg-[#050B14]">
      <div className="container mx-auto px-6 mb-16 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">Our Global Fleet</h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Equipped with the most advanced transportation assets in the industry, ensuring speed and safety across every mile.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 h-[100vh] min-h-[800px] gap-2 px-2">
        {fleet.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden group rounded-2xl"
          >
            <Image
              src={item.src}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
              <span className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-2">{item.category}</span>
              <h4 className="text-white text-2xl font-bold">{item.title}</h4>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
