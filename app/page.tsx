import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";
import Clients from "@/components/Clients";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-300 selection:bg-blue-500/30">
      <Navbar />
      <Hero />
      {/* <Clients /> */}
      <Services />
      <Pricing />
      <Portfolio />
      <Footer />
    </main>
  );
}
