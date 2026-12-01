function Footer() {
  return (
    <footer className="scroll-reveal flex flex-col justify-between gap-5 py-8 text-xs text-neutral-500 md:flex-row">
      <span></span>

      <div className="flex gap-6">
        <a
          href="mailto:ilhamhilmihilmawan85@gmail.com"
          className="transition-colors hover:text-neutral-900"
        >
          Email
        </a>

        <a
          href="tel:0895366247588"
          className="transition-colors hover:text-neutral-900"
        >
          Phone
        </a>
      </div>
    </footer>
  );
}

export default Footer;
