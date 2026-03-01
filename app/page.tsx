"use client";

import Features from "@/components/Home/features";
import Hero from "@/components/Home/Hero";
import HowItWorks from "@/components/Home/how-it-works";
import Pricing from "@/components/Home/Pricing";
import Skills from "@/components/Home/Skills";
import Ticker from "@/components/Home/Ticker";
import Footer from "@/components/Navigation/Footer";
import Navbar from "@/components/Navigation/Navbar";
import { useEffect, useState } from "react";

export default function Home() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      setScrollPct((window.scrollY / total) * 100);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
        * { cursor: crosshair; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #fff; }
        .pixel { font-family: 'Press Start 2P', monospace; }
        .mono { font-family: 'Space Mono', monospace; }
        @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .ticker-anim { animation: ticker 25s linear infinite; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .cursor-blink { animation: blink 1s step-end infinite; }
      `}</style>

      <div
        className="fixed top-0 left-0 h-0.5 bg-white z-50 transition-[width] duration-100"
        style={{ width: `${scrollPct}%` }}
      />

      <main className="bg-black text-white mono min-h-screen">
        <Navbar />
        <Hero />
        <Ticker />
        <HowItWorks />
        <Features />
        <Skills />
        <Pricing />
        <Footer />
      </main>
    </>
  );
}
