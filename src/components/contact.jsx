function Contact() {
  return (
    <section
      id="contact"
      className="scroll-reveal border-b border-neutral-200 py-32 md:py-40"
    >
      <p className="text-xs font-semibold tracking-[0.14em] text-neutral-500">
        GET IN TOUCH
      </p>

      <h2 className="mt-12 font-sans text-[clamp(3rem,8vw,6.25rem)] font-medium leading-[0.95] tracking-[-0.06em]">
        Let's build something
        <br />
        <span className="text-neutral-400">together.</span>
      </h2>

      <div className="mt-14 flex flex-col items-start gap-5">
        <a
          href="mailto:ilhamhilmihilmawan85@gmail.com"
          className="contact-link group inline-flex items-center border-b border-neutral-900 pb-2 text-base transition-colors hover:text-neutral-500"
        >
          Email
          <span className="ml-2">↗</span>
        </a>

        <a
          href="https://www.instagram.com/ilhamhilmih/"
          target="_blank"
          rel="noreferrer noopener"
          className="contact-link group inline-flex items-center border-b border-neutral-900 pb-2 text-base transition-colors hover:text-neutral-500"
        >
          Instagram
          <span className="ml-2">↗</span>
        </a>

        <a
          href="https://wa.me/62895366247588"
          target="_blank"
          rel="noreferrer noopener"
          className="contact-link group inline-flex items-center border-b border-neutral-900 pb-2 text-base transition-colors hover:text-neutral-500"
        >
          WhatsApp
          <span className="ml-2">↗</span>
        </a>
      </div>
    </section>
  );
}

export default Contact;
