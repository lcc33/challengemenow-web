const TICKER_ITEMS = [
  "PYTHON","REACT","SYSTEM DESIGN","ALGORITHMS","SQL","TYPESCRIPT",
  "NODE.JS","DATA STRUCTURES","DOCKER","REST APIs","GIT","LINUX","JAVA","GOLANG","RUST",
];
export default function Ticker() {
  return (
    <div className="border-y border-neutral-900 bg-neutral-950 py-3 overflow-hidden">
          <div className="ticker-anim flex gap-12 w-max">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="pixel text-[7px] tracking-[0.2em] text-neutral-500 flex items-center gap-3 whitespace-nowrap">
                <span className="text-neutral-800">▶</span> {item}
              </span>
            ))}
          </div>
        </div>
  );
}