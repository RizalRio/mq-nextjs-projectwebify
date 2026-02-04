"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { HERO_DATA } from "@/constants/landing-data";

export default function Hero() {
  return (
    <section className="relative pt-40 pb-20 lg:pt-52 lg:pb-32 bg-slate-950 overflow-hidden min-h-screen flex flex-col items-center">
      {/* Background Glow Effect (Spotlight) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 -z-10"></div>

      <div className="container mx-auto px-4 text-center z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 shadow-xl shadow-blue-900/10 backdrop-blur-sm">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-6 h-6 rounded-full bg-slate-700 border-2 border-slate-900 flex items-center justify-center text-[8px] text-white"
                >
                  👤
                </div>
              ))}
            </div>
            <span className="text-sm font-medium text-slate-300">
              <span className="text-white font-bold">100+</span> Founder Percaya
              Kami
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1] max-w-4xl mx-auto"
        >
          Webify Your Business, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-blue-400 to-blue-600">
            Simplify Your Growth.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          {HERO_DATA.subHeadline}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <a
            href="/contact"
            className="h-12 px-8 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] flex items-center gap-2"
          >
            {HERO_DATA.primaryCta}
            <ArrowRight size={18} />
          </a>

          <a
            href="/#portofolio"
            className="h-12 px-8 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 font-medium transition-all flex items-center justify-center"
          >
            Lihat Demo
          </a>
        </motion.div>

        {/* 3D Dashboard Preview (Giving the "Solid" weight) */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          style={{ perspective: "1000px" }}
          className="relative mx-auto max-w-5xl"
        >
          <div className="relative rounded-xl bg-slate-900 border border-slate-800 p-2 shadow-2xl shadow-blue-900/20">
            {/* The Screen Content */}
            <div className="rounded-lg overflow-hidden bg-slate-950 aspect-[16/9] relative">
              {/* Mockup UI Header */}
              <div className="h-10 border-b border-slate-800 bg-slate-900/50 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
              </div>

              {/* Mockup UI Body */}
              <div className="p-8 flex flex-col items-center justify-center h-full text-slate-600">
                <div className="w-24 h-24 rounded-full bg-slate-800/50 mb-4 animate-pulse"></div>
                <div className="h-4 w-64 bg-slate-800/50 rounded mb-2"></div>
                <div className="h-4 w-48 bg-slate-800/50 rounded"></div>

                {/* Overlay Text for Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-slate-500 font-mono text-sm">
                    High Fidelity Dashboard Preview
                  </p>
                </div>
              </div>
            </div>

            {/* Reflection Effect at bottom */}
            <div className="absolute -bottom-4 left-4 right-4 h-4 bg-blue-600/20 blur-xl rounded-full"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
