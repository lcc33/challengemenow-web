"use client";

import Spline from "@splinetool/react-spline";
import { useState } from "react";

export default function SplineScene() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full h-full">

      
      <div
        className={`
          absolute inset-0 flex flex-col items-center justify-center gap-4
          bg-neutral-950 border border-neutral-800
          transition-opacity duration-700 ease-in-out
          ${loaded ? "opacity-0 pointer-events-none" : "opacity-100"}
        `}
      >
        
        <span className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-white/20" />
        <span className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-white/20" />
        <span className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-white/20" />
        <span className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-white/20" />

        
        <div className="flex gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              style={{ animationDelay: `${i * 150}ms` }}
              className="w-1.5 h-1.5 bg-white animate-bounce"
            />
          ))}
        </div>

        <p className="pixel text-[7px] text-neutral-600 tracking-widest">
          LOADING SCENE...
        </p>
      </div>

      
      <div
        className={`
          w-full h-full
          transition-opacity duration-700 ease-in-out
          ${loaded ? "opacity-100" : "opacity-0"}
        `}
      >
        <Spline
          scene="https://prod.spline.design/FzjhH6ANFPh8OA0e/scene.splinecode"
          onLoad={() => setLoaded(true)}
          className="w-full h-full"
        />
      </div>

    </div>
  );
}