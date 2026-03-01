"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Spline from "@splinetool/react-spline";

// ─── STARFIELD ────────────────────────────────────────────────────────────────
// All random values pre-generated outside the component so they never
// change between renders — satisfies React's purity requirement.
const STARS = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 2 + 1,
  opacity: Math.random() * 0.6 + 0.1,
  delay: `${Math.random() * 4}s`,
  duration: `${Math.random() * 3 + 2}s`,
}));

function Stars() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {STARS.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            animation: `twinkle ${s.duration} ${s.delay} ease-in-out infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}

// ─── SPLINE WITH LOADER ───────────────────────────────────────────────────────
function AstronautScene() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full h-full">
      {/* Loading state */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center gap-3 transition-opacity duration-700 ${
          loaded ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="flex gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 bg-white animate-bounce"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
        <p className="pixel text-[6px] text-neutral-600 tracking-widest">LOCATING ASTRONAUT...</p>
      </div>

      {/* Spline scene */}
      <div className={`w-full h-full transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}>
        <Spline
          
          scene="https://prod.spline.design/FzjhH6ANFPh8OA0e/scene.splinecode"
          onLoad={() => setLoaded(true)}
          className="w-full h-full"
        />
      </div>
    </div>
  );
}

// ─── GLITCH TEXT ──────────────────────────────────────────────────────────────
function GlitchText({ text }: { text: string }) {
  return (
    <span className="relative inline-block glitch" data-text={text}>
      {text}
    </span>
  );
}

// ─── 404 PAGE ─────────────────────────────────────────────────────────────────
export default function NotFound() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Space+Mono:wght@400;700&display=swap');

        .pixel { font-family: 'Press Start 2P', monospace; }
        .mono  { font-family: 'Space Mono', monospace; }

        @keyframes twinkle {
          from { opacity: 0.1; transform: scale(0.8); }
          to   { opacity: 0.8; transform: scale(1.2); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px);   }
          50%       { transform: translateY(-12px); }
        }

        @keyframes scanline {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }

        @keyframes glitch-1 {
          0%, 95%, 100% { clip-path: none; transform: none; opacity: 1; }
          96% { clip-path: polygon(0 20%, 100% 20%, 100% 40%, 0 40%); transform: translateX(-4px); opacity: 0.8; }
          97% { clip-path: polygon(0 60%, 100% 60%, 100% 80%, 0 80%); transform: translateX(4px);  opacity: 0.8; }
          98% { clip-path: polygon(0 10%, 100% 10%, 100% 30%, 0 30%); transform: translateX(-2px); opacity: 0.9; }
        }

        @keyframes glitch-2 {
          0%, 95%, 100% { clip-path: none; transform: none; opacity: 0; }
          96% { clip-path: polygon(0 20%, 100% 20%, 100% 40%, 0 40%); transform: translateX(4px);  opacity: 0.4; color: #fff; }
          97% { clip-path: polygon(0 60%, 100% 60%, 100% 80%, 0 80%); transform: translateX(-4px); opacity: 0.4; }
          98% { clip-path: polygon(0 10%, 100% 10%, 100% 30%, 0 30%); transform: translateX(2px);  opacity: 0.3; }
        }

        .glitch {
          animation: glitch-1 6s infinite;
        }

        .glitch::before {
          content: attr(data-text);
          position: absolute;
          inset: 0;
          animation: glitch-2 6s infinite;
        }

        .scanline {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: rgba(255,255,255,0.03);
          animation: scanline 8s linear infinite;
          pointer-events: none;
          z-index: 1;
        }

        .float-anim {
          animation: float 5s ease-in-out infinite;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .fade-up-1 { animation: fadeUp 0.7s 0.1s ease both; }
        .fade-up-2 { animation: fadeUp 0.7s 0.25s ease both; }
        .fade-up-3 { animation: fadeUp 0.7s 0.4s ease both; }
        .fade-up-4 { animation: fadeUp 0.7s 0.55s ease both; }

        /* Noise overlay */
        .noise::after {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 2;
        }
      `}</style>

      <div className="noise relative min-h-screen bg-black text-white mono overflow-hidden flex flex-col">

        {/* Scanline effect */}
        <div className="scanline" />

        {/* Stars */}
        {mounted && <Stars />}

        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* ── NAV ── */}
        <nav className="relative z-10 flex justify-between items-center px-6 md:px-12 py-5 border-b border-neutral-900">
          <Link href="/" className="pixel text-white text-[9px] leading-loose no-underline">
            CMN
            <span className="block text-neutral-600 text-[7px] tracking-widest">CHALLENGE ME NOW</span>
          </Link>
          <Link
            href="/"
            className="pixel text-[7px] tracking-wider text-neutral-500 hover:text-white transition-colors no-underline"
          >
            ← BACK TO HOME
          </Link>
        </nav>

        {/* ── MAIN ── */}
        <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center px-6 md:px-12 gap-8 lg:gap-0 py-12">

          {/* LEFT — Text content */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left max-w-lg">

            {/* 404 number */}
            <div className="fade-up-1 relative mb-6">
              <p
                className="pixel font-bold select-none"
                style={{
                  fontSize: "clamp(5rem, 18vw, 12rem)",
                  lineHeight: 1,
                  color: "transparent",
                  WebkitTextStroke: "1px rgba(255,255,255,0.08)",
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%,-50%)",
                  whiteSpace: "nowrap",
                }}
              >
                404
              </p>
              <p
                className="pixel relative z-10"
                style={{
                  fontSize: "clamp(3rem, 10vw, 7rem)",
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                }}
              >
                <GlitchText text="404" />
              </p>
            </div>

            {/* Divider */}
            <div className="fade-up-2 flex items-center gap-3 mb-6 w-full max-w-xs">
              <span className="flex-1 h-px bg-neutral-800" />
              <span className="pixel text-[6px] text-neutral-600 tracking-widest">ERROR</span>
              <span className="flex-1 h-px bg-neutral-800" />
            </div>

            {/* Headline */}
            <h1 className="fade-up-2 pixel text-base sm:text-xl leading-[1.8] mb-4">
              YOU ARE{" "}
              <span className="bg-white text-black px-1">LOST</span>
              <br />
              IN SPACE.
            </h1>

            {/* Sub */}
            <p className="fade-up-3 text-sm text-neutral-500 leading-loose mb-10 max-w-sm">
              This page doesn&apos;t exist — or maybe it did once and got swallowed by a black hole.
              Either way, there&apos;s nothing here to challenge you.
            </p>

            {/* Actions */}
            <div className="fade-up-4 flex flex-col sm:flex-row gap-3 w-full max-w-sm">
              <Link
                href="/"
                className="pixel text-[8px] tracking-wider bg-white text-black px-6 py-4 border-2 border-white hover:bg-transparent hover:text-white transition-all no-underline text-center flex-1"
              >
                ← TAKE ME HOME
              </Link>
              <Link
                href="/#how-it-works"
                className="pixel text-[8px] tracking-wider text-white px-6 py-4 border-2 border-neutral-800 hover:border-white transition-all no-underline text-center flex-1"
              >
                START A CHALLENGE
              </Link>
            </div>

            {/* Status line */}
            <div className="fade-up-4 mt-10 pt-8 border-t border-neutral-900 w-full max-w-sm">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <p className="pixel text-[6px] text-neutral-600 tracking-widest">
                  SIGNAL LOST · PAGE NOT FOUND · HTTP 404
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT — 3D Astronaut */}
          <div className="flex-1 w-full max-w-lg h-[400px] lg:h-[600px] relative float-anim">
            {/* Corner accents */}
            <span className="absolute top-0 left-0 w-5 h-5 border-t border-l border-white/10 z-10 pointer-events-none" />
            <span className="absolute top-0 right-0 w-5 h-5 border-t border-r border-white/10 z-10 pointer-events-none" />
            <span className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-white/10 z-10 pointer-events-none" />
            <span className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-white/10 z-10 pointer-events-none" />

            {/* Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.04)_0%,transparent_70%)] pointer-events-none" />

            <AstronautScene />
          </div>
        </main>

        {/* ── FOOTER ── */}
        <footer className="relative z-10 border-t border-neutral-900 px-6 md:px-12 py-4 flex justify-between items-center flex-wrap gap-2">
          <p className="pixel text-[6px] text-neutral-700 tracking-widest">© 2025 CHALLENGEMENOW</p>
          <p className="pixel text-[6px] text-neutral-700 tracking-widest">YOU SHOULDN&apos;T BE HERE</p>
        </footer>

      </div>
    </>
  );
}