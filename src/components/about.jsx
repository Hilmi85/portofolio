function About() {
  return (
    <section
      id="about"
      className="grid gap-10 border-b border-neutral-200 py-24 md:grid-cols-[180px_1fr] md:gap-12"
    >
      {/* Section Label */}
      <div className="flex flex-col gap-2 text-[11px] font-semibold tracking-[0.1em] text-neutral-500">
        <span className="text-neutral-400">01</span>
        <span>ABOUT</span>
      </div>

      <div>
        <h2 className="max-w-3xl font-sans text-[clamp(2.5rem,5vw,3.875rem)] font-medium leading-[1.05] tracking-[-0.05em]">
          A developer who cares about{" "}
          <span className="text-neutral-400">
            how things are built.
          </span>
        </h2>

        <div className="mt-14 max-w-3xl space-y-6 text-base leading-7 text-neutral-500">
          <p>
            I'm a Software Engineering graduate from Telkom University with a
            broad interest in software development, from frontend and backend
            to full-stack development. I enjoy building software not only for
            the end result, but also for the process of understanding how
            different pieces connect and work together.
          </p>

          <p>
            What I find most interesting about software development is the
            problem-solving behind it. Writing code often means breaking down
            complex problems, following the logic between components, and
            figuring out how everything should fit together. For me, that
            process of thinking deeply and turning ideas into working software
            is what makes development enjoyable.
          </p>
        </div>

        {/* Selected Highlights */}
        <div className="mt-20">
          <p className="mb-6 text-xs font-semibold tracking-[0.14em] text-neutral-400">
            SELECTED HIGHLIGHTS
          </p>

          <div className="border-t border-neutral-200">
            <div className="grid gap-4 border-b border-neutral-200 py-7 md:grid-cols-[50px_180px_1fr] md:gap-8">
              <span className="text-xs text-neutral-400">01</span>

              <span className="text-xs text-neutral-500">
                FINAL THESIS
              </span>

              <div>
                <h3 className="font-sans text-xl font-medium tracking-tight">
                  Clean Architecture in a Flutter Mobile Application
                </h3>

                <p className="mt-2 text-sm leading-6 text-neutral-500">
                  Implemented Clean Architecture in a mobile application as
                  part of my final thesis project.
                </p>
              </div>
            </div>

            <div className="grid gap-4 border-b border-neutral-200 py-7 md:grid-cols-[50px_180px_1fr] md:gap-8">
              <span className="text-xs text-neutral-400">02</span>

              <span className="text-xs text-neutral-500">
                TELKOM INDONESIA
              </span>

              <div>
                <h3 className="font-sans text-xl font-medium tracking-tight">
                  Re-engineering a Legacy Application
                </h3>

                <p className="mt-2 text-sm leading-6 text-neutral-500">
                  Re-engineered an existing application from Yii into a
                  monolithic Laravel application during my internship at
                  Telkom Indonesia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;