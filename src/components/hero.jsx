function Hero() {
    return (
        <section className="flex min-h-[650px] flex-col justify-between border-b border-neutral-200 py-28">
            <div>
                <p className="hero-enter text-xs font-semibold tracking-[0.14em] text-neutral-500">
                    INFORMATICS ENGINEERING GRADUATE
                </p>

                <h1 className="hero-enter hero-enter--1 mt-20 font-sans text-[clamp(4rem,10vw,8rem)] font-medium leading-[0.9] tracking-[-0.07em]">
                    Building things
                    <br />
                    <span className="text-neutral-400">that matter</span>
                </h1>
            </div>

            <div className="mt-20 flex flex-col-reverse items-center justify-between gap-10 md:flex-row md:gap-16">
                <div className="w-full max-w-xl flex-1 md:w-auto">
                    <p className="hero-enter hero-enter--2 text-base leading-7 text-neutral-500">
                        Hi, I'm{" "}
                        <strong className="text-neutral-900">Ilham Hilmi Hilmawan</strong>,
                        an Informatics Engineering graduate from Darul Ulum University in
                        Jombang. My experience includes web development, IT support,
                        customer service, and production operations. I work well
                        independently and as part of a team, and I approach challenges
                        with a positive attitude.
                    </p>

                    <a
                        href="https://github.com/Hilmi85"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="hero-enter hero-enter--3 mt-7 inline-flex items-center justify-between gap-6 rounded border border-neutral-900 bg-neutral-900 px-5 py-3 text-sm text-white transition hover:bg-transparent hover:text-neutral-900"
                    >
                        GitHub
                        <span>↗</span>
                    </a>
                </div>

                <div className="hero-enter hero-enter--photo hero-enter--2 relative mx-auto w-56 shrink-0 md:mx-0 md:w-[19rem]">
                    <img
                        src="/images/ilham-hilmi.png"
                        alt="Ilham Hilmi Hilmawan in a yellow blazer"
                        className="block h-auto w-full object-contain"
                        style={{
                            maskImage:
                                "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, black 78%, transparent 100%)",
                            maskComposite: "intersect",
                            WebkitMaskImage:
                                "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, black 78%, transparent 100%)",
                            WebkitMaskComposite: "source-in",
                        }}
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero;
