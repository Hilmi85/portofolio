import { useEffect, useState } from "react";

const navigation = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    if (!("IntersectionObserver" in window)) return;

    let observer;
    const observeSections = () => {
      observer?.disconnect();

      const topOffset = Math.round(window.innerHeight * 0.25);
      const bottomOffset = Math.round(window.innerHeight * 0.55);
      observer = new IntersectionObserver(
        (entries) => {
          const visibleSections = entries
            .filter((entry) => entry.isIntersecting)
            .sort(
              (first, second) =>
                first.boundingClientRect.top - second.boundingClientRect.top
            );

          if (visibleSections.length > 0) {
            setActiveSection(`#${visibleSections[0].target.id}`);
          }
        },
        {
          rootMargin: `-${topOffset}px 0px -${bottomOffset}px 0px`,
          threshold: 0,
        }
      );

      sections.forEach((section) => observer.observe(section));
    };

    observeSections();
    window.addEventListener("resize", observeSections);

    return () => {
      window.removeEventListener("resize", observeSections);
      observer?.disconnect();
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 flex h-[72px] items-center justify-between border-b border-neutral-200 bg-[#f7f7f5]/95 px-4 backdrop-blur-md md:h-[88px] md:px-6">
      <a
        href="#"
        onClick={() => setIsMenuOpen(false)}
        className="font-sans text-sm font-bold tracking-[-0.04em] sm:text-base md:text-lg"
      >
        ILHAM HILMI HILMAWAN<span className="font-normal">.</span>
      </a>

      <nav aria-label="Main navigation" className="hidden gap-7 md:flex">
        {navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
          aria-current={activeSection === item.href ? "location" : undefined}
          className={`nav-link relative py-2 text-sm transition-colors ${
            activeSection === item.href
              ? "is-active text-neutral-950"
              : "text-neutral-500 hover:text-neutral-900"
          }`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsMenuOpen((open) => !open)}
        className="grid h-11 w-11 place-items-center rounded-full border border-neutral-300 bg-white/70 text-neutral-900 transition hover:bg-white md:hidden"
      >
        {isMenuOpen ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        )}
      </button>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        data-open={isMenuOpen}
        className="mobile-nav-panel absolute left-0 right-0 top-full border-b border-neutral-200 bg-[#f7f7f5] p-3 shadow-lg md:hidden"
      >
          <div className="grid gap-1">
            {navigation.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                style={{ transitionDelay: isMenuOpen ? `${index * 60}ms` : "0ms" }}
                aria-current={activeSection === item.href ? "location" : undefined}
                className={`mobile-nav-link flex items-center justify-between rounded-lg px-3 py-3 text-sm transition hover:bg-white hover:text-neutral-950 ${
                  activeSection === item.href
                    ? "bg-white text-neutral-950"
                    : "text-neutral-600"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-neutral-400">
                    0{index + 1}
                  </span>
                  {item.label}
                </span>
                <span aria-hidden="true" className="text-neutral-400">↗</span>
              </a>
            ))}
          </div>
      </nav>
    </header>
  );
}

export default Navbar;
