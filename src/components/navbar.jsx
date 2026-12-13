import { useEffect, useState } from "react";

const navigation = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

function Navbar({ theme, onToggleTheme }) {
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
    <header className="site-navbar sticky top-0 z-50 flex h-[72px] items-center gap-3 border-b border-neutral-200 px-3 backdrop-blur-md md:h-[88px] md:px-6 lg:relative">
      {/*
        Logo sebelumnya (wordmark teks) — sengaja tidak dihapus agar bisa
        dipakai kembali kapan saja. Hapus tanda komentar untuk mengaktifkannya.
      <a
        href="#"
        onClick={() => setIsMenuOpen(false)}
        aria-label="Ilham Hilmi Hilmawan"
        title="Ilham Hilmi Hilmawan"
        className="min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap font-sans text-xs font-bold leading-none tracking-[-0.04em] max-[360px]:text-[11px] sm:flex-none sm:text-base md:text-lg"
      >
        ILHAM HILMI HILMAWAN<span className="font-normal"></span>
      </a>
      */}

      <a
        href="#"
        onClick={() => setIsMenuOpen(false)}
        aria-label="Ilham Hilmi Hilmawan — home"
        title="Ilham Hilmi Hilmawan"
        className="flex min-w-0 flex-1 flex-col justify-center sm:flex-none"
      >
        <span className="truncate text-[13px] font-semibold leading-none tracking-[-0.02em] text-neutral-950 sm:text-[14px] md:text-[15px]">
          ILHAM HILMI HILMAWAN
        </span>
        {/* <span className="mt-[6px] truncate text-[8px] font-medium uppercase leading-none tracking-[0.3em] text-neutral-500 md:text-[9px]">
          Hilmawan
        </span> */}
      </a>

      <nav aria-label="Main navigation" className="hidden gap-7 md:flex md:flex-1 md:justify-center lg:absolute lg:left-1/2 lg:flex-none lg:-translate-x-1/2">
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

      <div className="ml-auto flex shrink-0 items-center gap-2">
        <button
          type="button"
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          aria-pressed={theme === "dark"}
          onClick={onToggleTheme}
          className="theme-toggle flex h-11 w-11 shrink-0 items-center justify-center gap-2 rounded-full border border-neutral-300 px-0 text-neutral-700 transition duration-300 hover:-translate-y-0.5 hover:border-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 sm:w-auto sm:px-3"
        >
          {theme === "dark" ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12 2.5v2m0 15v2m9.5-9.5h-2m-15 0h-2m16.2-6.2-1.4 1.4M6.7 17.3l-1.4 1.4m13.4 0-1.4-1.4M6.7 6.7 5.3 5.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.12em] sm:inline">
            {theme === "dark" ? "Light" : "Dark"}
          </span>
        </button>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-neutral-300 bg-white/70 text-neutral-900 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 md:hidden"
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
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        data-open={isMenuOpen}
        className="site-navbar__mobile mobile-nav-panel absolute left-0 right-0 top-full border-b border-neutral-200 p-3 shadow-lg md:hidden"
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
