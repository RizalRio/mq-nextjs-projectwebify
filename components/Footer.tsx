"use client";

import Link from "next/link";
import { SOCIAL_LINKS } from "@/constants/landing-data";

export default function Footer() {
  return (
    <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-900">
      <div className="container mx-auto px-4">
        {/* CTA SECTION DI FOOTER */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-20 p-8 md:p-12 bg-gradient-to-r from-blue-900/20 to-slate-900 rounded-3xl border border-blue-900/30">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Siap mendigitalkan bisnis Anda?
            </h2>
            <p className="text-slate-400">
              Konsultasi gratis sekarang, tanpa komitmen apapun.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full shadow-lg shadow-blue-900/40 transition-all whitespace-nowrap"
          >
            Mulai Sekarang
          </Link>
        </div>

        {/* LINKS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-b border-slate-900 pb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link
              href="/"
              className="text-2xl font-bold text-white flex items-center gap-2 mb-4"
            >
              Project<span className="text-blue-500">Webify</span>.
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed">
              Partner digital terpercaya untuk UMKM dan perusahaan modern. Kami
              membangun website yang menghasilkan konversi.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-6">Menu</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <Link
                  href="#"
                  className="hover:text-blue-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#layanan"
                  className="hover:text-blue-400 transition-colors"
                >
                  Layanan
                </Link>
              </li>
              <li>
                <Link
                  href="#harga"
                  className="hover:text-blue-400 transition-colors"
                >
                  Harga
                </Link>
              </li>
              <li>
                <Link
                  href="#portofolio"
                  className="hover:text-blue-400 transition-colors"
                >
                  Portofolio
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <Link
                  href="#"
                  className="hover:text-blue-400 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-blue-400 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-blue-400 transition-colors"
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold mb-6">Ikuti Kami</h4>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social, idx) => (
                <Link
                  key={idx}
                  href={social.href}
                  target="_blank"
                  className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                >
                  <social.icon size={18} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="text-center text-slate-600 text-sm">
          <p>
            &copy; {new Date().getFullYear()} Project Webify. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
