import { useEffect, useRef } from "react";

function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const revealItems = aboutRef.current?.querySelectorAll(
      ".education-timeline, .education-row"
    );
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
      { threshold: 0.16, rootMargin: "0px 0px -36px 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={aboutRef}
      id="about"
      className="scroll-reveal grid gap-10 border-b border-neutral-200 py-24 md:grid-cols-[180px_1fr] md:gap-12"
    >
      {/* Section Label */}
      <div className="flex flex-col gap-2 text-[11px] font-semibold tracking-[0.1em] text-neutral-500">
        <span className="text-neutral-400">01</span>
        <span>ABOUT</span>
      </div>

      <div>
        <h2 className="about-intro max-w-3xl font-sans text-[clamp(2.5rem,5vw,3.875rem)] font-medium leading-[1.05] tracking-[-0.05em]">
          An Informatics Engineering graduate with experience in{" "}
          <span className="text-neutral-400">
            web development, IT support, customer service, and production operations.
          </span>
        </h2>

        <div className="mt-14 max-w-3xl space-y-6 text-base leading-7 text-neutral-500">
          <p>
            I'm an Informatics Engineering graduate from Darul Ulum University
            in Jombang. My experience includes IT support, customer service,
            administrative support, catering, and production operations. I also
            completed a web development internship at PT Vipayment Digital
            Solution, where I developed a finance management website.
          </p>

          <p>
            I've implemented a point-of-sale system, configured devices and
            applications, and trained employees. I've also resolved customer
            and transaction issues, monitored website stability and security,
            and supported product preparation and packaging.
          </p>
        </div>

        {/* Education */}
        <div className="mt-20">
          <p className="mb-6 text-xs font-semibold tracking-[0.14em] text-neutral-400">
            EDUCATION
          </p>

          <div className="education-timeline border-t border-neutral-200">
            <div className="education-row grid grid-cols-[36px_1fr] gap-x-4 gap-y-3 border-b border-neutral-200 py-7 md:grid-cols-[50px_180px_1fr] md:gap-8">
              <span className="education-row__index text-xs text-neutral-400">01</span>

              <span className="education-row__level text-xs text-neutral-500 md:pt-1">
                BACHELOR'S DEGREE
              </span>

              <div className="education-row__content">
                <h3 className="education-row__institution font-sans text-xl font-medium tracking-tight">
                  Darul Ulum University, Jombang
                </h3>

                <p className="education-row__detail mt-2 text-sm leading-6 text-neutral-500">
                  Informatics Engineering (2026)
                </p>
              </div>
            </div>

            <div className="education-row grid grid-cols-[36px_1fr] gap-x-4 gap-y-3 border-b border-neutral-200 py-7 md:grid-cols-[50px_180px_1fr] md:gap-8">
              <span className="education-row__index text-xs text-neutral-400">02</span>

              <span className="education-row__level text-xs text-neutral-500 md:pt-1">
                SENIOR HIGH SCHOOL
              </span>

              <div className="education-row__content">
                <h3 className="education-row__institution font-sans text-xl font-medium tracking-tight">
                  SMA Negeri 2 Pasuruan
                </h3>
              </div>
            </div>

            <div className="education-row grid grid-cols-[36px_1fr] gap-x-4 gap-y-3 border-b border-neutral-200 py-7 md:grid-cols-[50px_180px_1fr] md:gap-8">
              <span className="education-row__index text-xs text-neutral-400">03</span>

              <span className="education-row__level text-xs text-neutral-500 md:pt-1">
                JUNIOR HIGH SCHOOL
              </span>

              <div className="education-row__content">
                <h3 className="education-row__institution font-sans text-xl font-medium tracking-tight">
                  SMP Negeri 4 Pasuruan
                </h3>
              </div>
            </div>

            <div className="education-row grid grid-cols-[36px_1fr] gap-x-4 gap-y-3 border-b border-neutral-200 py-7 md:grid-cols-[50px_180px_1fr] md:gap-8">
              <span className="education-row__index text-xs text-neutral-400">04</span>

              <span className="education-row__level text-xs text-neutral-500 md:pt-1">
                ELEMENTARY SCHOOL
              </span>

              <div className="education-row__content">
                <h3 className="education-row__institution font-sans text-xl font-medium tracking-tight">
                  SD Negeri Kebonagung
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
