"use client";

import { motion } from "framer-motion";
import { CLIENTS } from "@/constants/landing-data";

export default function Clients() {
  return (
    <section className="py-10 bg-slate-950 border-b border-slate-900/50">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm text-slate-500 mb-8 font-medium">
          Dipercaya oleh tim teknologi modern
        </p>

        {/* Grid Logo */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {CLIENTS.map((client, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-xl md:text-2xl font-bold text-slate-400 hover:text-white cursor-default"
            >
              {/* Nanti diganti <Image /> logo asli */}
              {client}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
