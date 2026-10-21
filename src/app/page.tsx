import { Background } from "@/components/Background";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { InDevelopment } from "@/components/InDevelopment";
import { DomainOwnership } from "@/components/DomainOwnership";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div id="top" className="relative min-h-screen flex flex-col text-[#f4f4f5]">
      {/* Responsive Background Layer */}
      <Background />

      {/* Page Content Layers */}
      <div className="relative z-10 flex flex-col flex-1">
        <Header />
        <main className="flex-1">
          <Hero />
          <About />
          <InDevelopment />
          <DomainOwnership />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
