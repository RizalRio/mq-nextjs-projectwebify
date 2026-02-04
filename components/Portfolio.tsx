"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { PROJECTS } from "@/constants/landing-data";

export default function Portfolio() {
  return (
    <section id="portofolio" className="py-24 bg-slate-950">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Karya Terbaru <span className="text-blue-500">Kami</span>
            </h2>
            <p className="text-slate-400">
              Setiap piksel dirancang dengan tujuan. Lihat bagaimana kami
              membantu brand lain tumbuh di era digital.
            </p>
          </div>
          {/* <button className="px-6 py-3 rounded-full border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 transition-all text-sm font-medium">
            Lihat Semua Project
          </button> */}
        </div>

        {/* Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative aspect-video md:aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 cursor-pointer"
            >
              {/* Background Placeholder (Nanti ganti <Image src=... />) */}
              <div
                className={`absolute inset-0 ${project.image} group-hover:scale-105 transition-transform duration-700 ease-out opacity-80`}
              />

              {/* Overlay Gradient (Gelap di bawah biar teks kebaca) */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end items-start">
                <span className="text-blue-400 text-sm font-medium mb-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-4 translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
                  {project.title}
                </h3>

                {/* Button Icon */}
                <a
                  href={project.link}
                  target="_blank"
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-blue-600 transition-colors duration-300"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
