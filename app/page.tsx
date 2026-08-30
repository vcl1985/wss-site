"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollHero from "@/components/ScrollHero";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animações das seções abaixo do scroll hero
      gsap.utils.toArray<HTMLElement>(".parallax-section").forEach((section) => {
        const text = section.querySelector(".parallax-text");
        gsap.fromTo(text, 
          { y: 100, opacity: 0 }, 
          {
            y: 0, opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "top 40%",
              scrub: true,
            },
          }
        );
      });
    }, mainRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <main ref={mainRef} className="relative min-h-screen overflow-x-hidden">
      
      {/* SCROLL HERO: Primeira seção (Imagens em loop automático) */}
      <ScrollHero />
      
      {/* SEÇÃO 1: A WEB ANTIGA (Texto Gigante Atravessando) */}
      <section className="web-section relative bg-white text-black py-40 overflow-hidden">
        <div className="float-text absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap opacity-10 text-[20vw] font-bold tracking-tighter pointer-events-none">
          THE WEB
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <p className="font-mono text-sm mb-4 text-blue-600">[ 01 / THE WEB ]</p>
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter">
            YOU USED TO <br/> SURF IT.
          </h2>
        </div>
      </section>

      {/* SEÇÃO 2: A NUVEM (Efeito Parallax) */}
      <section className="parallax-section relative bg-[#0A0E17] text-white py-40 overflow-hidden">
        <div className="parallax-text relative z-10 max-w-4xl mx-auto text-center px-6">
          <p className="font-mono text-sm mb-4 text-cyan-400">[ 02 / THE CLOUD ]</p>
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter">
            THEN EVERYTHING <br/> MOVED UP.
          </h2>
        </div>
      </section>

      {/* SEÇÃO 3: O ESPAÇO (Efeito Parallax) */}
      <section className="parallax-section relative bg-black text-white py-40 overflow-hidden">
        <div className="parallax-text relative z-10 max-w-4xl mx-auto text-center px-6">
          <p className="font-mono text-sm mb-4 text-blue-500">[ 03 / BEYOND ]</p>
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter">
            WE DECIDED TO <br/> GO FURTHER.
          </h2>
        </div>
      </section>

      {/* SEÇÃO: MISSIONS (Portfólio) */}
      <section className="min-h-screen bg-[#050505] py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16 border-b border-white/10 pb-8">
            <div>
              <p className="font-mono text-sm text-blue-500 mb-2">[ WSS / ARCHIVES ]</p>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">MISSIONS</h2>
            </div>
            <p className="font-mono text-xs text-white/50 hidden md:block">STATUS: <span className="text-emerald-400">ALL SYSTEMS GO</span></p>
          </div>

          <div className="flex flex-col">
            <div className="group border-b border-white/10 py-12 hover:bg-white/5 transition-all duration-500 cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs text-white/40 mb-2">MISSION 001 // SHIPPING INFRA</p>
                  <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">LOGIEZ</h3>
                </div>
                <div className="text-right">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 ml-auto mb-2"></div>
                  <p className="font-mono text-sm text-white/50">ONLINE</p>
                </div>
              </div>
            </div>

            <div className="group border-b border-white/10 py-12 hover:bg-white/5 transition-all duration-500 cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs text-white/40 mb-2">MISSION 002 // E-COMMERCE</p>
                  <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">[ SEU PROJETO ]</h3>
                </div>
                <div className="text-right">
                  <div className="w-3 h-3 rounded-full bg-blue-500 ml-auto mb-2"></div>
                  <p className="font-mono text-sm text-white/50">IN DEVELOPMENT</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO: CTA FINAL (Lançamento) */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0A0E17] to-black"></div>

        <div className="relative z-10">
          <p className="font-mono text-sm text-blue-400 tracking-widest mb-6">
            ALL SYSTEMS NOMINAL
          </p>
          <h2 className="text-6xl md:text-8xl font-bold text-white tracking-tighter leading-tight">
            YOUR MISSION
            <br/>
            STARTS HERE.
          </h2>
          
          <a href="/contato" className="mt-12 inline-block bg-blue-500 text-white px-12 py-6 font-mono text-lg tracking-widest hover:bg-blue-400 hover:scale-105 transition-all duration-300">
            INITIATE CONTACT [ ↑ ]
          </a>
        </div>
      </section>
    </main>
  );
}