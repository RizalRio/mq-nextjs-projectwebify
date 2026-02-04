"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Mail,
  MessageSquare,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // State untuk Custom Toast (Pengganti Alert)
  const [toast, setToast] = useState<{
    show: boolean;
    type: "success" | "error";
    message: string;
  }>({
    show: false,
    type: "success",
    message: "",
  });

  // Auto-hide toast setelah 5 detik
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast((prev) => ({ ...prev, show: false }));
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    // GANTI KEY INI DENGAN PUNYA KAMU
    formData.append("access_key", "b9b96efe-d4d9-4c41-a09e-701b63a77a97");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        // SUKSES: Tampilkan Toast Hijau
        setToast({
          show: true,
          type: "success",
          message: "Pesan berhasil dikirim! Tim kami akan segera membalas.",
        });
        form.reset();
      } else {
        // ERROR API: Tampilkan Toast Merah
        console.error("Web3Forms Error:", result);
        setToast({
          show: true,
          type: "error",
          message: result.message || "Gagal mengirim pesan. Silakan coba lagi.",
        });
      }
    } catch (error) {
      // ERROR KONEKSI: Tampilkan Toast Merah
      console.error("Submission Error:", error);
      // Kadang email terkirim tapi response network putus, kita cek error message nya
      setToast({
        show: true,
        type: "error",
        message: "Terjadi kesalahan koneksi. Cek internet Anda.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-300 selection:bg-blue-500/30">
      <Navbar />

      {/* --- NOTIFICATION TOAST (CUSTOM ALERT) --- */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: 50 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 20, x: 20 }}
            className={`fixed bottom-8 right-4 md:right-8 z-[100] flex items-start gap-3 p-4 rounded-xl border shadow-2xl max-w-sm backdrop-blur-md ${
              toast.type === "success"
                ? "bg-slate-900/90 border-green-500/50 text-green-100"
                : "bg-slate-900/90 border-red-500/50 text-red-100"
            }`}
          >
            {/* Icon */}
            <div
              className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                toast.type === "success"
                  ? "bg-green-500/20 text-green-500"
                  : "bg-red-500/20 text-red-500"
              }`}
            >
              {toast.type === "success" ? (
                <CheckCircle2 size={16} />
              ) : (
                <AlertCircle size={16} />
              )}
            </div>

            {/* Text */}
            <div className="flex-1">
              <h4 className="font-bold text-sm mb-1">
                {toast.type === "success" ? "Berhasil!" : "Oops, Gagal!"}
              </h4>
              <p className="text-xs opacity-90 leading-relaxed">
                {toast.message}
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setToast((prev) => ({ ...prev, show: false }))}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* ----------------------------------------- */}

      {/* HEADER SECTION */}
      <section className="pt-40 pb-12 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Hubungi <span className="text-blue-500">Kami</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Punya ide website impian? Tim kami siap membantu Anda mewujudkannya.
        </p>
      </section>

      {/* CONTENT FORM */}
      <section className="pb-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 bg-slate-900/50 p-8 md:p-12 rounded-3xl border border-slate-800">
            {/* KIRI: INFO (Sama seperti sebelumnya) */}
            <div className="flex flex-col justify-between">
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-white mb-8">
                  Informasi Kontak
                </h3>

                {/* Whatsapp */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0 border border-blue-500/20">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">
                      Chat WhatsApp
                    </h4>
                    <a
                      href="#"
                      className="text-blue-400 hover:text-blue-300 font-medium"
                    >
                      +62 812-3456-7890
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0 border border-blue-500/20">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Email</h4>
                    <a
                      href="mailto:hello@projectwebify.com"
                      className="text-blue-400 hover:text-blue-300 font-medium"
                    >
                      hello@projectwebify.com
                    </a>
                  </div>
                </div>

                {/* Office */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0 border border-blue-500/20">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Kantor</h4>
                    <p className="text-slate-400 text-sm">
                      Jakarta Selatan, Indonesia.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* KANAN: FORM (Updated Logic) */}
            <div className="bg-slate-950 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot untuk anti-spam */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: "none" }}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">
                      Nama
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      placeholder="John Doe"
                      className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-lg px-4 py-3 text-white outline-none transition-all placeholder:text-slate-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="john@company.com"
                      className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-lg px-4 py-3 text-white outline-none transition-all placeholder:text-slate-600"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Layanan
                  </label>
                  <select
                    name="service"
                    className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-lg px-4 py-3 text-white outline-none transition-all"
                  >
                    <option>Web Development (Custom)</option>
                    <option>Landing Page (UMKM)</option>
                    <option>Company Profile</option>
                    <option>Redesign Website</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Pesan
                  </label>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder="Ceritakan detail kebutuhan Anda..."
                    className="w-full bg-slate-900 border border-slate-700 focus:border-blue-500 rounded-lg px-4 py-3 text-white outline-none transition-all placeholder:text-slate-600 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> Mengirim...
                    </>
                  ) : (
                    <>
                      <Send size={18} /> Kirim Pesan
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
