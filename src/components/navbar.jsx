function Navbar() {
  return (
    <header className="sticky top-0 z-50 flex h-[88px] items-center justify-between border-b border-neutral-200 bg-[#f7f7f5]/90 backdrop-blur-md">
      <a
        href="#"
        className="font-sans text-lg font-bold tracking-[-0.04em]"
      >
        ILHAM HILMI HILMAWAN<span className="font-normal">.</span>
      </a>

      <nav className="hidden gap-8 md:flex">
        <a
          href="#about"
          className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
        >
          About
        </a>

        <a
          href="#experience"
          className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
        >
          Experience
        </a>

        <a
          href="#skills"
          className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
        >
          Skills
        </a>

        <a
          href="#contact"
          className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
