import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google"; // Pastikan font ini yg dipakai
import "./globals.css";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Project Webify | Jasa Pembuatan Website Profesional & Modern",
  description:
    "Jasa pembuatan website premium untuk UMKM dan Perusahaan. Desain modern, cepat, SEO friendly, dan terjangkau. Konsultasi gratis sekarang!",
  keywords: [
    "jasa website",
    "bikin web",
    "web agency",
    "nextjs developer",
    "website umkm",
  ],
  authors: [{ name: "Project Webify Team" }],
  openGraph: {
    title: "Project Webify - Webify Your Business",
    description: "Ubah bisnis Anda menjadi digital dengan website profesional.",
    url: "https://projectwebify.my.id", // Ganti domain nanti
    siteName: "Project Webify",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${fontSans.variable} antialiased bg-slate-950 text-slate-300`}
      >
        {children}
      </body>
    </html>
  );
}
