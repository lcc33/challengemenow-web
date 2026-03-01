import { Reveal } from "@/lib/reveal";


const FEATURES = [
  { icon:"⚙️", title:"TIMED EVALUATION", desc:"Pressure reveals the real you. Every challenge runs against the clock." },
  { icon:"🧩", title:"GRANULAR SCORING", desc:"Not just a final number. Broken down by subtopic, question type, and pattern." },
  { icon:"📍", title:"WEAK AREA MAPPING", desc:"See exactly which concepts you're failing. Stop guessing. Start fixing." },
  { icon:"🔌", title:"API-FIRST", desc:"Hackathons, bootcamps, and institutions can plug in directly." },
  { icon:"📈", title:"PROGRESS TRACKING", desc:"Your score history over time. Watch yourself improve — or not." },
  { icon:"🏗️", title:"BUILT FOR TEAMS", desc:"Invite teammates. Run internal assessments. Challenge your whole org." },
];

export default function Features() {
  return (
  <section id="features" className="px-6 md:px-12 lg:px-20 py-24 border-b border-neutral-900">
          <Reveal><p className="pixel text-[7px] tracking-[0.3em] text-neutral-500 mb-3">FEATURES</p></Reveal>
          <Reveal delay={50}><h2 className="pixel text-xl sm:text-3xl leading-[1.8] mb-12">BUILT DIFFERENT.<br />ON PURPOSE.</h2></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0.5 bg-neutral-900">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 80}>
                <div className="bg-black p-8 group relative overflow-hidden h-full hover:bg-neutral-950 transition-colors">
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  <span className="text-2xl mb-5 block">{f.icon}</span>
                  <p className="pixel text-[9px] leading-loose mb-3">{f.title}</p>
                  <p className="text-xs text-neutral-500 leading-loose">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
  );}