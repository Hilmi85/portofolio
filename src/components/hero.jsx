function Hero() {
    return (
        <section className="flex min-h-[650px] flex-col justify-between border-b border-neutral-200 py-28">
            <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-neutral-500">
                    SOFTWARE DEVELOPER
                </p>

                <h1 className="mt-20 font-sans text-[clamp(4rem,10vw,8rem)] font-medium leading-[0.9] tracking-[-0.07em]">
                    Building things
                    <br />
                    <span className="text-neutral-400">that matter.</span>
                </h1>
            </div>

            <div className="mt-24 flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
                <p className="max-w-xl text-base leading-7 text-neutral-500">
                    Hi, I'm{" "}
                    <strong className="text-neutral-900">Harits</strong>, a software
                    developer focused on building practical, reliable, and maintainable
                    applications. I enjoy turning complex problems into simple solutions
                    while continuously learning and improving as an engineer.
                </p>

                <div className="flex w-full gap-2 md:w-auto">
                    <a
                        href="#work"
                        className="flex flex-1 items-center justify-between gap-6 rounded border border-neutral-900 bg-neutral-900 px-5 py-3 text-sm text-white transition hover:bg-transparent hover:text-neutral-900 md:flex-none"
                    >
                        View my work
                        <span>↗</span>
                    </a>

                    <a
                        href="https://github.com/SharkMouth"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-1 items-center justify-between gap-6 rounded border border-neutral-300 px-5 py-3 text-sm transition hover:border-neutral-900 hover:bg-neutral-900 hover:text-white md:flex-none"
                    >
                        GitHub
                        <span>↗</span>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Hero;