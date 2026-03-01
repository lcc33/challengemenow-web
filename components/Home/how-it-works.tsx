import { Reveal } from "@/lib/reveal";

const STEPS = [
  {
    num: "01",
    icon: "🏷",
    title: "PICK A SKILL",
    desc: "Choose from 50+ tags — Python, React, SQL, System Design. No hand-holding.",
  },
  {
    num: "02",
    icon: "⚡",
    title: "SET DIFFICULTY",
    desc: "Beginner, Intermediate, or Advanced. Be honest or get exposed.",
  },
  {
    num: "03",
    icon: "⏱",
    title: "BEAT THE CLOCK",
    desc: "Timed challenges. Every second counts. No pausing, no hints.",
  },
  {
    num: "04",
    icon: "📊",
    title: "GET SCORED",
    desc: "Instant, honest scoring. Your number is your number. No curve.",
  },
  {
    num: "05",
    icon: "🎯",
    title: "SEE WEAK SPOTS",
    desc: "Performance breakdown by topic. Know exactly where you're bleeding points.",
  },
];

export default function HowItWorks() {
  return (
    <>
      <section
        id="how-it-works"
        className="px-6 md:px-12 lg:px-20 py-24 border-b border-neutral-900"
      >
        <Reveal>
          <p className="pixel text-[7px] tracking-[0.3em] text-neutral-500 mb-3">
            PROCESS
          </p>
        </Reveal>
        <Reveal delay={50}>
          <h2 className="pixel text-xl sm:text-3xl leading-[1.8] mb-12">
            FIVE STEPS. ZERO FLUFF.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-neutral-900">
          {STEPS.map((step, i) => (
            <Reveal key={step.num} delay={i * 80}>
              <div className="p-8 border-b border-r border-neutral-900 hover:bg-neutral-950 transition-colors h-full">
                <p className="pixel text-[7px] text-neutral-700 tracking-widest mb-5">
                  STEP {step.num}
                </p>
                <span className="text-2xl mb-4 block">{step.icon}</span>
                <p className="pixel text-[9px] leading-loose mb-3 text-white">
                  {step.title}
                </p>
                <p className="text-xs text-neutral-500 leading-loose">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-12 lg:px-20 py-24 border-b border-neutral-900">
        <Reveal>
          <p className="pixel text-[7px] tracking-[0.3em] text-neutral-500 mb-3">
            PREVIEW
          </p>
        </Reveal>
        <Reveal delay={50}>
          <h2 className="pixel text-xl sm:text-3xl leading-[1.8] mb-12">
            WHAT FEEDBACK LOOKS LIKE.
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <div className="border border-neutral-700 bg-neutral-950 max-w-2xl">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800">
              {[1, 2, 3].map((d) => (
                <div key={d} className="w-2 h-2 rounded-full bg-neutral-700" />
              ))}
              <span className="pixel text-[7px] text-neutral-500 ml-2 tracking-wider">
                CHALLENGEMENOW — RESULTS
              </span>
            </div>
            <div className="p-6 pixel text-[7px] leading-[3] tracking-wide">
              <div className="flex gap-3">
                <span className="text-neutral-600">$</span>
                <span>cmn evaluate --tag=python --level=intermediate</span>
              </div>
              <div className="text-neutral-500 pl-6">
                ✓ Challenge completed in 14m 32s
              </div>
              <div className="text-emerald-400 pl-6">► Score: 78 / 100</div>
              <div className="text-yellow-300 pl-6">
                ► Rating: INTERMEDIATE+
              </div>
              <div className="text-neutral-700 pl-6">
                ──────────────────────
              </div>
              <div className="text-neutral-500 pl-6">Weak areas detected:</div>
              <div className="text-red-400 pl-10">✗ Decorators (2/5)</div>
              <div className="text-red-400 pl-10">✗ Generators (1/3)</div>
              <div className="text-emerald-400 pl-10">✓ OOP (9/10)</div>
              <div className="text-emerald-400 pl-10">
                ✓ Error Handling (8/8)
              </div>
              <div className="text-neutral-700 pl-6">
                ──────────────────────
              </div>
              <div className="text-neutral-500 pl-6">
                Recommendation: Practice decorators
              </div>
              <div className="flex gap-3">
                <span className="text-neutral-600">$</span>
                <span className="cursor-blink inline-block w-2 h-3.5 bg-white align-middle" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
