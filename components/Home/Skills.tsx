import {  useState } from "react";
import { Reveal } from "@/lib/reveal";

export default function Skills() {
  const [activeTag, setActiveTag] = useState("ALL");

 
  const TAGS = [
  "ALL","PYTHON","JAVASCRIPT","TYPESCRIPT","REACT","NODE.JS","SQL","POSTGRESQL",
  "MONGODB","REST API","GRAPHQL","DOCKER","GIT","LINUX","ALGORITHMS","DATA STRUCTURES",
  "SYSTEM DESIGN","JAVA","GOLANG","RUST","C++","DJANGO","FASTAPI","NEXT.JS",
  "AUTH & SECURITY","CI/CD","AWS","MORE COMING",
];
  return(
     <section id="skills" className="px-6 md:px-12 lg:px-20 py-24 border-b border-neutral-900">
          <Reveal><p className="pixel text-[7px] tracking-[0.3em] text-neutral-500 mb-3">SKILL TAGS</p></Reveal>
          <Reveal delay={50}><h2 className="pixel text-xl sm:text-3xl leading-[1.8] mb-10">WHAT CAN YOU<br />ACTUALLY DO?</h2></Reveal>
          <Reveal delay={150}>
            <div className="flex flex-wrap gap-3">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className={`pixel text-[7px] tracking-wider px-3 py-2 border transition-all duration-150 ${
                    activeTag === tag
                      ? "border-white bg-white text-black"
                      : "border-neutral-700 text-neutral-500 hover:border-white hover:text-white bg-transparent"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </Reveal>
        </section>
  );}