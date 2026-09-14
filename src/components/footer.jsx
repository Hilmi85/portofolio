function Footer() {
  return (
    <footer className="flex flex-col justify-between gap-5 py-8 text-xs text-neutral-500 md:flex-row">
      <span></span>

      <div className="flex gap-6">
        <a
          href="https://github.com/SharkMouth"
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-neutral-900"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/haritsazfa/"
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-neutral-900"
        >
          LinkedIn
        </a>

        <a
          href="mailto:haritsazfa@gmail.com"
          className="transition-colors hover:text-neutral-900"
        >
          Email
        </a>
      </div>
    </footer>
  );
}

export default Footer;