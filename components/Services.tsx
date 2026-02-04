"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/constants/landing-data";

export default function Services() {
  return (
    // Section ID 'layanan' penting buat scroll dari Navbar
    <section
      id="layanan"
      className="relative py-24 bg-slate-950 overflow-hidden"
    >
      {/* Background Decor (Blob Ungu samar-samar di kiri) */}
      <div className="absolute top-1/4 -left-64 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* SECTION HEADER (Centered) */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Solusi Digital <span className="text-blue-500">End-to-End</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-lg"
          >
            Kami tidak hanya membuat website, kami membangun aset digital yang
            bekerja untuk bisnis Anda 24/7.
          </motion.p>
        </div>

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }} // Stagger effect (muncul gantian)
              className="group relative p-1 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 hover:from-blue-600 hover:to-blue-600 transition-all duration-300"
            >
              {/* Inner Card (Isi Konten) */}
              <div className="relative h-full bg-slate-950 rounded-xl p-6 flex flex-col items-start border border-slate-800 group-hover:border-transparent transition-colors">
                {/* Icon Box */}
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 bg-gradient-to-br ${service.gradient} shadow-lg shadow-blue-900/20 group-hover:scale-110 transition-transform`}
                >
                  <service.icon className="text-white w-6 h-6" />
                </div>

                {/* Text */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Decorative Line (Garis bawah yang memanjang pas hover) */}
                <div className="mt-auto w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${service.gradient} w-0 group-hover:w-full transition-all duration-500 ease-out`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
