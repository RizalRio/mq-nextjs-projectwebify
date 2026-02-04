"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PRICING_PLANS } from "@/constants/landing-data";
import { cn } from "@/lib/utils"; // Pastikan utils.ts yang awal tadi ada

export default function Pricing() {
  return (
    <section id="harga" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Decor: Efek sorot lampu dari atas tengah */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-blue-900/20 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4">
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Investasi Cerdas untuk <br />
            <span className="text-blue-500">Pertumbuhan Bisnis</span>
          </motion.h2>
          <p className="text-slate-400">
            Transparan. Tanpa biaya tersembunyi. Pilih paket yang sesuai dengan
            fase bisnis Anda saat ini.
          </p>
        </div>

        {/* PRICING GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className={cn(
                "relative rounded-2xl p-8 border flex flex-col h-full",
                // Logic Style: Kalau Popular, background lebih terang dikit & border biru
                plan.isPopular
                  ? "bg-slate-900/80 border-blue-500 shadow-2xl shadow-blue-900/20 scale-105 z-10"
                  : "bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60 transition-all",
              )}
            >
              {/* Badge Popular (Cuma muncul di paket tengah) */}
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                  MOST POPULAR
                </div>
              )}

              {/* Plan Name & Price */}
              <div className="mb-6">
                <h3 className="text-lg font-medium text-slate-300 mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">
                    {plan.price}
                  </span>
                  {plan.price !== "Call Us" && (
                    <span className="text-slate-500 text-sm">/project</span>
                  )}
                </div>
                <p className="text-sm text-slate-500 mt-3 leading-relaxed">
                  {plan.description}
                </p>
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-slate-800 mb-6" />

              {/* Features List */}
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, fIdx) => (
                  <li
                    key={fIdx}
                    className="flex items-start gap-3 text-sm text-slate-300"
                  >
                    {/* Icon Check warna biru/hijau */}
                    <Check
                      className={cn(
                        "w-5 h-5 shrink-0",
                        plan.isPopular ? "text-blue-400" : "text-slate-500",
                      )}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="/contact"
                className={cn(
                  "w-full py-3.5 rounded-xl font-bold transition-all text-sm text-center",
                  plan.isPopular
                    ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/25"
                    : "bg-slate-800 hover:bg-slate-700 text-white border border-slate-700",
                )}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
