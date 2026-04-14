"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 flex justify-between items-center px-6 md:px-8 py-5 border-b border-neutral-900 bg-black/85 backdrop-blur-md">
        <a href="#" className="pixel text-white text-[9px] leading-loose no-underline">
          CMN
          <span className="block text-neutral-500 text-[7px] tracking-widest">CHALLENGE ME NOW</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex gap-8 list-none items-center">
          {["HOW IT WORKS", "FEATURES", "SKILLS", "PRICING"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                className="pixel text-neutral-500 text-[7px] tracking-widest hover:text-white transition-colors no-underline"
              >
                {item}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://app.challengemenow.xyz"
              className="pixel text-[7px] tracking-wider bg-white text-black px-4 py-2.5 hover:bg-neutral-200 transition-colors no-underline"
            >
              START FREE
            </a>
          </li>
        </ul>

        {/* Hamburger — morphs into X when open */}
        <button
          className="md:hidden flex flex-col justify-center gap-1.5 w-8 h-8 bg-transparent border-none cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={`block w-6 h-0.5 bg-white origin-center transition-transform duration-300 ease-in-out ${menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-opacity duration-200 ease-in-out ${menuOpen ? "opacity-0" : "opacity-100"
              }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white origin-center transition-transform duration-300 ease-in-out ${menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
          />
        </button>
      </nav>

      {/*
        Mobile menu — always in the DOM so CSS transition works both ways.
        Uses translate-x-full (off-screen right) → translate-x-0 (visible).
        will-change-transform keeps animation on the GPU compositor thread
        so it never blocks the main thread or causes layout/paint.
        pointer-events-none + tabIndex=-1 when closed = zero interaction cost.
      */}
      <div
        className={`
          fixed inset-0 z-50 bg-black flex flex-col justify-center items-center gap-10 md:hidden
          transition-transform duration-300 ease-in-out will-change-transform
          ${menuOpen ? "translate-x-0 pointer-events-auto" : "translate-x-full pointer-events-none"}
        `}
        aria-hidden={!menuOpen}
      >
        {/* Close button */}
        <button
          className="absolute top-6 right-6 pixel size-4 text-white text-[32px] bg-transparent border-none cursor-pointer"
          onClick={() => setMenuOpen(false)}
          tabIndex={menuOpen ? 0 : -1}
        >
          ✕
        </button>

        {/* Links stagger in with increasing delay */}
        {["HOW IT WORKS", "FEATURES", "SKILLS", "PRICING"].map((item, i) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(/ /g, "-")}`}
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
            style={{ transitionDelay: menuOpen ? `${i * 60 + 100}ms` : "0ms" }}
            className={`
              pixel text-white text-[10px] tracking-widest no-underline
              transition-all duration-300 ease-out
              ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
            `}
          >
            {item}
          </a>
        ))}

        <a
          href="https://app.challengemenow.xyz"
          tabIndex={menuOpen ? 0 : -1}
          style={{ transitionDelay: menuOpen ? "340ms" : "0ms" }}
          className={`
            pixel text-[8px] tracking-wider bg-white text-black px-6 py-3 no-underline
            transition-all duration-300 ease-out
            ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          START FREE
        </a>
      </div>
    </>
  );
}