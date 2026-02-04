import {
  CheckCircle2,
  Zap,
  Shield,
  BarChart3,
  Code2,
  Palette,
  Globe,
  Smartphone,
  Check,
  ExternalLink,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Harga", href: "/#harga" },
  { label: "Portofolio", href: "/#portofolio" },
  { label: "Kontak", href: "/contact" },
];

export const HERO_DATA = {
  headline: "Webify Your Business, Simplify Your Growth.",
  subHeadline:
    "Ubah bisnis Anda menjadi digital dengan website profesional yang cepat, modern, dan dirancang khusus untuk meningkatkan konversi penjualan.",
  primaryCta: "Konsultasi Gratis",
  secondaryCta: "Lihat Portofolio",
  trustBadges: [
    { icon: Zap, text: "Performa Cepat" },
    { icon: Shield, text: "Aman & Terpercaya" },
    { icon: BarChart3, text: "SEO Optimized" },
  ],
};

export const CLIENTS = [
  "Next.js",
  "Vercel",
  "Stripe",
  "Tailwind",
  "Framer",
  "React",
];

export const STATS = [
  { label: "Projek Selesai", value: "3" }, // Saya naikkan dikit biar impresif untuk demo
  { label: "Kepuasan Klien", value: "98%" },
  { label: "Support", value: "24/7" },
];

export const SERVICES = [
  {
    title: "Custom Web Development",
    description:
      "Website performa tinggi dengan teknologi terbaru (Next.js) yang cepat, aman, dan scalable.",
    icon: Code2,
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    title: "UI/UX & Branding",
    description:
      "Desain antarmuka modern yang memanjakan mata user dan memperkuat identitas brand bisnis Anda.",
    icon: Palette,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "SEO Optimization",
    description:
      "Optimasi mesin pencari agar website Anda mudah ditemukan di halaman pertama Google.",
    icon: BarChart3,
    gradient: "from-orange-500 to-amber-400",
  },
  {
    title: "Responsive Design",
    description:
      "Tampilan sempurna di semua perangkat, mulai dari layar HP, Tablet, hingga Desktop monitor.",
    icon: Smartphone,
    gradient: "from-emerald-500 to-green-400",
  },
];

export const PRICING_PLANS = [
  {
    name: "Starter",
    price: "1 Jt",
    description: "Cocok untuk Landing Page UMKM atau promosi produk tunggal.",
    features: [
      "1 Halaman Landing Page",
      "Desain Modern & Responsif",
      "Gratis Domain .com (1 Thn)",
      "Hosting High Performance",
      "Revisi Minor 2x",
    ],
    isPopular: false,
    cta: "Pilih Starter",
  },
  {
    name: "Business",
    price: "3 Jt",
    description:
      "Solusi lengkap untuk Company Profile perusahaan yang profesional.",
    features: [
      "5 Halaman (Home, About, dll)",
      "CMS (Edit Konten Sendiri)",
      "SEO Basic Setup",
      "Integrasi WhatsApp & Maps",
      "Gratis Domain & SSL",
      "Support Prioritas 1 Bulan",
    ],
    isPopular: true, // INI YANG AKAN KITA HIGHLIGHT
    cta: "Pilih Business",
  },
  {
    name: "Custom",
    price: "Call Us",
    description: "Untuk sistem web kompleks, toko online, atau aplikasi web.",
    features: [
      "Fitur Sesuai Request",
      "Database & Backend System",
      "API Integration",
      "UI/UX Premium Custom",
      "Maintenance Contract",
      "Dedicated Server Setup",
    ],
    isPopular: false,
    cta: "Konsultasi Dulu",
  },
];

export const PROJECTS = [
  {
    title: "Titian Indonesia - Company Profile",
    category: "Corporate Website",
    image: "bg-gradient-to-br from-amber-700 to-orange-900", // Nanti diganti URL image asli
    link: "https://titian-indonesia.id/",
  },
  {
    title: "CAT Titian - Psikotes Online",
    category: "Web Application",
    image: "bg-gradient-to-br from-emerald-600 to-teal-800",
    link: "https://catv2.titian-indonesia.id/",
  },
  {
    title: "Rizal Rio - Portfolio",
    category: "Personal Portfolio",
    image: "bg-gradient-to-br from-purple-600 to-pink-800",
    link: "https://satriapiningit.my.id/",
  },
];

export const SOCIAL_LINKS = [
  { icon: Github, href: "https://github.com/RizalRio" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/rizal-rio-andrian-b32929207/",
  },
  { icon: Instagram, href: "https://www.instagram.com/rzlrndrn" },
  { icon: Mail, href: "mailto:rizalrio1357@gmail.com" },
];
