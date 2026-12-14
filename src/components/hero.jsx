import { useEffect, useRef } from "react";

function Hero() {
    const heroRef = useRef(null);
    const photoRef = useRef(null);
    const photoFrameRef = useRef(0);
    const pendingPhotoTiltRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let frameId = 0;

        const updateParallax = () => {
            if (frameId) return;

            frameId = window.requestAnimationFrame(() => {
                frameId = 0;
                const progress = Math.min(1, window.scrollY / (window.innerHeight * 1.15));
                heroRef.current?.style.setProperty(
                    "--hero-parallax-y",
                    `${progress * -22}px`
                );
                photoRef.current?.style.setProperty(
                    "--hero-photo-scroll-y",
                    `${progress * -12}px`
                );
            });
        };

        updateParallax();
        window.addEventListener("scroll", updateParallax, { passive: true });
        window.addEventListener("resize", updateParallax);

        return () => {
            window.removeEventListener("scroll", updateParallax);
            window.removeEventListener("resize", updateParallax);
            window.cancelAnimationFrame(frameId);
            if (photoFrameRef.current) {
                window.cancelAnimationFrame(photoFrameRef.current);
            }
        };
    }, []);

    const handlePhotoPointerMove = (event) => {
        if (
            window.matchMedia("(pointer: coarse)").matches ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            return;
        }

        const bounds = event.currentTarget.getBoundingClientRect();
        const pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
        const pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;
        pendingPhotoTiltRef.current = { target: event.currentTarget, pointerX, pointerY };
        if (photoFrameRef.current) return;

        photoFrameRef.current = window.requestAnimationFrame(() => {
            photoFrameRef.current = 0;
            const tilt = pendingPhotoTiltRef.current;
            if (!tilt?.target.isConnected) return;

            tilt.target.style.setProperty("--photo-tilt-x", `${tilt.pointerX * 6}deg`);
            tilt.target.style.setProperty("--photo-tilt-y", `${tilt.pointerY * -6}deg`);
        });
    };

    const resetPhotoTilt = (event) => {
        if (photoFrameRef.current) {
            window.cancelAnimationFrame(photoFrameRef.current);
            photoFrameRef.current = 0;
        }
        pendingPhotoTiltRef.current = null;
        event.currentTarget.style.removeProperty("--photo-tilt-x");
        event.currentTarget.style.removeProperty("--photo-tilt-y");
    };

    return (
        <section ref={heroRef} className="hero-section flex min-h-[650px] flex-col justify-between border-b border-neutral-200 py-28">
            <div>
                <p className="hero-enter font-mono text-xs font-semibold tracking-[0.14em] text-neutral-500">
                    INFORMATICS ENGINEERING GRADUATE
                </p>

                <h1 className="hero-title-parallax mt-20 font-display text-[clamp(4rem,10vw,8rem)] font-medium leading-[0.9] tracking-[-0.07em]">
                    <span className="hero-title-line">
                        <span className="hero-title-line__inner">Building things</span>
                    </span>
                    <span className="hero-title-line text-neutral-400">
                        <span className="hero-title-line__inner">that matter</span>
                    </span>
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

                    <div className="hero-enter hero-enter--3 mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
                        <span className="hero-location inline-flex items-center gap-3 text-sm font-semibold text-neutral-900">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-neutral-900 text-white">
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="h-5 w-5"
                                >
                                    <path
                                        d="M19 10.2c0 5.1-7 10.3-7 10.3S5 15.3 5 10.2a7 7 0 1 1 14 0Z"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinejoin="round"
                                    />
                                    <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
                                </svg>
                            </span>
                            <span>Surabaya &amp; Surrounding Areas</span>
                        </span>
                        <a
                            href="#contact"
                            className="group inline-flex items-center justify-between gap-6 whitespace-nowrap rounded-md bg-neutral-900 px-5 py-3.5 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:opacity-90"
                        >
                            Let’s build something
                            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" focusable="false">
                                    <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                        </a>
                    </div>
                </div>

                <div className="hero-enter hero-enter--photo relative mx-auto w-56 shrink-0 md:mx-0 md:w-[19rem]">
                    <div className="hero-photo-float">
                        <div
                            ref={photoRef}
                            className="hero-photo-stage"
                            onPointerMove={handlePhotoPointerMove}
                            onPointerLeave={resetPhotoTilt}
                        >
                            <span className="hero-photo-halo" aria-hidden="true" />
                            <img
                                src="/images/ilham-hilmi.png"
                                alt="Ilham Hilmi Hilmawan in a yellow blazer"
                                className="hero-photo-image relative z-10 block h-auto w-full object-contain"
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
                </div>
            </div>
        </section>
    );
}

export default Hero;
