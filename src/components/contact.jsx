function Contact() {
  return (
    <section
      id="contact"
      className="border-b border-neutral-200 py-32 md:py-40"
    >
      <p className="text-xs font-semibold tracking-[0.14em] text-neutral-500">
        GET IN TOUCH
      </p>

      <h2 className="mt-12 font-sans text-[clamp(3rem,8vw,6.25rem)] font-medium leading-[0.95] tracking-[-0.06em]">
        Let's build something
        <br />
        <span className="text-neutral-400">together.</span>
      </h2>

      <a
        href="mailto:haritsazfa@gmail.com"
        className="mt-14 inline-block border-b border-neutral-900 pb-2 text-base transition-colors hover:text-neutral-500"
      >
        haritsazfa@gmail.com
        <span className="ml-2">↗</span>
      </a>
    </section>
  );
}

export default Contact;