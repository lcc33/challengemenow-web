import { Reveal } from "@/lib/reveal";

export default function Pricing(){
  const PLANS = [
    {
      name:"FREE", price:"₦0", period:"/ FOREVER",
      features:["5 challenges per month","Basic scoring","3 skill tags","Score history (7 days)"],
      cta:"GET STARTED", featured: false,
    },
    {
      name:"PRO", price:"₦2,500", period:"/ MONTH",
      features:["Unlimited challenges","Full scoring breakdown","All 50+ skill tags","Weak area analysis","Progress tracking","API access"],
      cta:"START PRO", featured: true,
    },
    {
      name:"TEAM", price:"₦8,000", period:"/ MONTH · UP TO 10 SEATS",
      features:["Everything in Pro","Team dashboard","Comparative analytics","Custom challenge sets","Priority support"],
      cta:"CONTACT US", featured: false,
    },
  ];
  

  return(
    <>
 <section id="pricing" className="px-6 md:px-12 lg:px-20 py-24 border-b border-neutral-900">
          <Reveal><p className="pixel text-[7px] tracking-[0.3em] text-neutral-500 mb-3">PRICING</p></Reveal>
          <Reveal delay={50}><h2 className="pixel text-xl sm:text-3xl leading-[1.8] mb-12">SIMPLE PRICING.<br />NO TRICKS.</h2></Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 bg-neutral-900">
            {PLANS.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 100}>
                <div className={`p-10 h-full flex flex-col ${plan.featured ? "bg-white text-black" : "bg-black"}`}>
                  {plan.featured && (
                    <span className="pixel text-[6px] tracking-widest border border-black px-2 py-1 w-fit mb-5">MOST POPULAR</span>
                  )}
                  <p className={`pixel text-[9px] tracking-wider mb-3 ${plan.featured ? "text-black" : "text-white"}`}>{plan.name}</p>
                  <p className={`pixel text-4xl mb-1 ${plan.featured ? "text-black" : "text-white"}`}>{plan.price}</p>
                  <p className={`text-xs mb-8 ${plan.featured ? "text-neutral-700" : "text-neutral-500"}`}>{plan.period}</p>
                  <ul className="flex flex-col gap-3 mb-10 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className={`text-xs flex gap-2 leading-loose ${plan.featured ? "text-neutral-700" : "text-neutral-500"}`}>
                        <span>→</span>{f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#"
                    className={`pixel text-[8px] tracking-wider text-center py-4 border-2 transition-all no-underline block ${
                      plan.featured
                        ? "border-black bg-black text-white hover:bg-neutral-900"
                        : "border-neutral-700 text-white hover:border-white"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        
        <section className="relative px-6 md:px-12 text-center py-32 border-b border-neutral-900 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.04)_0%,transparent_70%)] pointer-events-none" />
          <Reveal><h2 className="pixel text-xl sm:text-3xl md:text-4xl leading-[1.8] max-w-3xl mx-auto mb-6">STOP GUESSING YOUR LEVEL. FIND OUT FOR REAL.</h2></Reveal>
          <Reveal delay={100}><p className="text-sm text-neutral-500 mb-10">No tutorial. No babysitting. Just you vs. the challenge.</p></Reveal>
          <Reveal delay={200}>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href="#" className="pixel text-[8px] tracking-wider bg-white text-black px-8 py-4 border-2 border-white hover:bg-transparent hover:text-white transition-all no-underline">
                TAKE YOUR FIRST CHALLENGE
              </a>
              <a href="#skills" className="pixel text-[8px] tracking-wider text-white px-8 py-4 border-2 border-neutral-700 hover:border-white transition-all no-underline">
                VIEW SKILL TAGS
              </a>
            </div>
          </Reveal>
        </section>
        </>
  );
}