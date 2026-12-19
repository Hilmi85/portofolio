import { useEffect, useRef } from "react";
import InteractiveLetters from "./interactive-letters";

function Contact() {
  const contactRef = useRef(null);

  useEffect(() => {
    const revealItems = contactRef.current?.querySelectorAll(".contact-reveal-item");
    if (!revealItems?.length) return;

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -32px 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={contactRef}
      id="contact"
      className="border-b border-neutral-200 py-32 md:py-40"
    >
      <p className="font-mono text-xs font-semibold tracking-[0.14em] text-neutral-500">
        GET IN TOUCH
      </p>

      <h2 aria-label="Let's build something together." className="contact-heading mt-12 font-display text-[clamp(3rem,8vw,6.25rem)] font-medium leading-[0.95] tracking-[-0.06em]">
        <span className="contact-reveal-item" aria-hidden="true">
          <InteractiveLetters text="Let's build something" />
        </span>
        <span className="contact-reveal-item text-neutral-400" aria-hidden="true" style={{ "--contact-delay": "100ms" }}>
          <InteractiveLetters text="together." />
        </span>
      </h2>

      <div className="mt-14 flex flex-col items-start gap-5">
        <a
          href="mailto:ilhamhilmihilmawan85@gmail.com"
          className="contact-link group inline-flex items-center border-b border-neutral-900 pb-2 text-base transition-colors hover:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
        >
          Email
          <span aria-hidden="true" className="ml-2">&#8599;</span>
        </a>

        <a
          href="https://www.instagram.com/ilhamhilmih/"
          target="_blank"
          rel="noreferrer noopener"
          className="contact-link group inline-flex items-center border-b border-neutral-900 pb-2 text-base transition-colors hover:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
        >
          Instagram
          <span aria-hidden="true" className="ml-2">&#8599;</span>
        </a>

        <a
          href="https://wa.me/62895366247588"
          target="_blank"
          rel="noreferrer noopener"
          className="contact-link group inline-flex items-center border-b border-neutral-900 pb-2 text-base transition-colors hover:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
        >
          WhatsApp
          <span aria-hidden="true" className="ml-2">&#8599;</span>
        </a>
      </div>
    </section>
  );
}

export default Contact;
