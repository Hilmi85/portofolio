function Footer() {
  return (
    <footer className="scroll-reveal flex flex-col-reverse justify-between gap-5 py-8 text-xs text-neutral-500 md:flex-row">
      <span>Designed and developed by Ilham Hilmi Hilmawan.</span>

      <div className="flex items-center gap-2">
        <a
          href="mailto:ilhamhilmihilmawan85@gmail.com"
          aria-label="Send email"
          title="Email"
          className="group grid h-9 w-9 place-items-center rounded-full border border-neutral-400 text-neutral-500 transition-colors hover:border-neutral-900 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <rect x="3.5" y="5" width="17" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="m4.5 7 7.5 5.5L19.5 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>

        <a
          href="https://www.instagram.com/ilhamhilmih/"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Open Instagram profile"
          title="Instagram"
          className="group grid h-9 w-9 place-items-center rounded-full border border-neutral-400 text-neutral-500 transition-colors hover:border-neutral-900 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
          </svg>
        </a>

        <a
          href="https://wa.me/62895366247588"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Contact on WhatsApp"
          title="WhatsApp"
          className="group grid h-9 w-9 place-items-center rounded-full border border-neutral-400 text-neutral-500 transition-colors hover:border-neutral-900 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9 8.5c.3-.6.6-.5.9-.5l.6 1.5-.7.8c.5 1 1.3 1.8 2.4 2.3l.7-.8 1.6.6c.2.1.2.7-.1 1.1-.4.5-.9.8-1.6.7-1.1-.2-2.5-1-3.6-2.1-1-1-1.7-2.3-1.7-3.1 0-.2.4-.8.8-1Z" fill="currentColor" />
          </svg>
        </a>
      </div>
    </footer>
  );
}

export default Footer;
