import { useRef } from "react";
import useScrollTimeline from "../hooks/useScrollTimeline";
import InteractiveLetters from "./interactive-letters";

function About() {
  const aboutRef = useRef(null);
  const educationRef = useRef(null);
  useScrollTimeline(educationRef, ".education-row");

  return (
    <section
      ref={aboutRef}
      id="about"
      className="scroll-reveal grid gap-10 border-b border-neutral-200 py-24 md:grid-cols-[180px_1fr] md:gap-12"
    >
      {/* Section Label */}
      <div className="flex flex-col gap-2 font-mono text-[11px] font-semibold tracking-[0.1em] text-neutral-500">
        <span className="text-neutral-400">01</span>
        <span>ABOUT</span>
      </div>

      <div>
        <h2
          aria-label="An Informatics Engineering graduate with experience in web development, IT support, customer service, and production operations."
          className="about-intro max-w-3xl font-display text-[clamp(2.5rem,5vw,3.875rem)] font-medium leading-[1.05] tracking-[-0.05em]"
        >
          <span aria-hidden="true">
            <InteractiveLetters text="An Informatics Engineering graduate with experience in" />{" "}
            <InteractiveLetters
              text="web development, IT support, customer service, and production operations."
              className="text-neutral-400"
            />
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
          <p className="mb-6 font-mono text-xs font-semibold tracking-[0.14em] text-neutral-400">
            EDUCATION
          </p>

          <div ref={educationRef} className="education-timeline border-t border-neutral-200">
            <span
              className="timeline-progress-dot education-timeline__progress-dot"
              aria-hidden="true"
            />
            <div className="education-row grid grid-cols-[36px_1fr] gap-x-4 gap-y-3 border-b border-neutral-200 py-7 md:grid-cols-[50px_180px_1fr] md:gap-8">
              <span className="education-row__index font-mono text-xs text-neutral-400">01</span>

              <span className="education-row__level font-mono text-xs text-neutral-500 md:pt-1">
                BACHELOR'S DEGREE
              </span>

              <div className="education-row__content">
                <h3 aria-label="Darul Ulum University, Jombang" className="education-row__institution font-display text-xl font-medium tracking-tight">
                  <InteractiveLetters text="Darul Ulum University, Jombang" />
                </h3>

                <p className="education-row__detail mt-2 text-sm leading-6 text-neutral-500">
                  Informatics Engineering (2026)
                </p>
              </div>
            </div>

            <div className="education-row grid grid-cols-[36px_1fr] gap-x-4 gap-y-3 border-b border-neutral-200 py-7 md:grid-cols-[50px_180px_1fr] md:gap-8">
              <span className="education-row__index font-mono text-xs text-neutral-400">02</span>

              <span className="education-row__level font-mono text-xs text-neutral-500 md:pt-1">
                SENIOR HIGH SCHOOL
              </span>

              <div className="education-row__content">
                <h3 aria-label="SMA Negeri 2 Pasuruan" className="education-row__institution font-display text-xl font-medium tracking-tight">
                  <InteractiveLetters text="SMA Negeri 2 Pasuruan" />
                </h3>
              </div>
            </div>

            <div className="education-row grid grid-cols-[36px_1fr] gap-x-4 gap-y-3 border-b border-neutral-200 py-7 md:grid-cols-[50px_180px_1fr] md:gap-8">
              <span className="education-row__index font-mono text-xs text-neutral-400">03</span>

              <span className="education-row__level font-mono text-xs text-neutral-500 md:pt-1">
                JUNIOR HIGH SCHOOL
              </span>

              <div className="education-row__content">
                <h3 aria-label="SMP Negeri 4 Pasuruan" className="education-row__institution font-display text-xl font-medium tracking-tight">
                  <InteractiveLetters text="SMP Negeri 4 Pasuruan" />
                </h3>
              </div>
            </div>

            <div className="education-row grid grid-cols-[36px_1fr] gap-x-4 gap-y-3 border-b border-neutral-200 py-7 md:grid-cols-[50px_180px_1fr] md:gap-8">
              <span className="education-row__index font-mono text-xs text-neutral-400">04</span>

              <span className="education-row__level font-mono text-xs text-neutral-500 md:pt-1">
                ELEMENTARY SCHOOL
              </span>

              <div className="education-row__content">
                <h3 aria-label="SD Negeri Kebonagung" className="education-row__institution font-display text-xl font-medium tracking-tight">
                  <InteractiveLetters text="SD Negeri Kebonagung" />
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
