"use client";

import SplineScene from "@/components/Home/Splinescene";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row items-center px-6 md:px-12 lg:px-20 pt-28 pb-16 border-b border-neutral-900 overflow-hidden">
      <div className="flex flex-col justify-center flex-1 z-10 lg:pr-12 py-8">
        <h1 className="pixel text-2xl sm:text-4xl md:text-5xl leading-[1.6] max-w-xl">
          PROVE WHAT
          <br />
          YOU <span className="bg-white text-black px-2">ACTUALLY</span>
          <br />
          <span className="text-neutral-700">KNOW.</span>
        </h1>

        <p className="text-sm text-neutral-400 mt-8 max-w-md leading-loose">
          Select a skill. Pick a difficulty. Beat the clock.
          <br />
          Real challenges. Real scores. Real feedback.
        </p>

        <div className="flex gap-4 flex-wrap mt-10">
          <a
            href="https://app.challengemenow.xyz"
            className="pixel text-[8px] tracking-wider bg-white text-black px-7 py-4 border-2 border-white hover:bg-transparent hover:text-white transition-all no-underline"
          >
            START CHALLENGE →
          </a>
          <a
            href="#how-it-works"
            className="pixel text-[8px] tracking-wider text-white px-7 py-4 border-2 border-neutral-700 hover:border-white transition-all no-underline"
          >
            SEE HOW IT WORKS
          </a>
        </div>

        <div className="mt-14 pt-8 border-t border-neutral-900 flex gap-8 sm:gap-12 flex-wrap">
          {[
            ["50+", "SKILL TAGS"],
            ["3", "DIFFICULTY LEVELS"],
            ["∞", "CHALLENGES"],
            ["0", "EXCUSES ACCEPTED"],
          ].map(([n, l]) => (
            <div key={l} className="flex flex-col gap-1">
              <span className="pixel text-xl sm:text-2xl">{n}</span>
              <span className="text-xs text-neutral-500 tracking-widest">
                {l}
              </span>
            </div>
          ))}
        </div>
      </div>


      <div className="relative flex-1 w-full lg:w-auto h-100 lg:h-[85vh] flex items-center justify-center mt-10 lg:mt-0">
        <SplineScene />
        ...
      </div>


      <div className="pixel absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[18vw] text-white/1.5 whitespace-nowrap pointer-events-none select-none z-0">
        CMN
      </div>
    </section>
  );
}
