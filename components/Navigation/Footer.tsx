export default function Footer() {
  return (
    <>
      <footer className="px-6 md:px-12 py-12 border-b border-neutral-900 flex flex-wrap gap-10 justify-between">
        <div>
          <p className="pixel text-sm text-white mb-2">CHALLENGEMENOW</p>
          <p className="text-xs text-neutral-500">Challenge as a service. ™</p>
        </div>
        <div className="flex gap-10 sm:gap-16 flex-wrap">
          {[
            {
              heading: "PRODUCT",
              links: ["Features", "Pricing", "API Docs", "Changelog"],
            },
            {
              heading: "COMPANY",
              links: ["About", "Blog", "Careers", "Contact"],
            },
            { heading: "LEGAL", links: ["Terms", "Privacy", "Cookies"] },
          ].map((col) => (
            <div key={col.heading}>
              <p className="pixel text-[7px] tracking-widest text-neutral-500 mb-4">
                {col.heading}
              </p>
              <ul className="flex flex-col gap-2 list-none">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-xs text-neutral-500 hover:text-white transition-colors no-underline"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
      <div className="px-6 md:px-12 py-5 flex justify-between items-center flex-wrap gap-2 border-t border-neutral-900">
        <p className="text-[10px] text-neutral-700">
          © 2026 CHALLENGEMENOW. ALL RIGHTS RESERVED.
        </p>
        <p className="text-[10px] text-neutral-700">BUILT WITH ZERO EXCUSES.</p>
      </div>
    </>
  );
}
