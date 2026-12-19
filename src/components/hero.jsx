import { useEffect, useRef } from "react";
import InteractiveLetters from "./interactive-letters";

const PHOTO_RIG_TOP_GAP = 124;

function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}

function updatePhotoStrapPath(rig, strapPaths, x, y, scrollY, rigSize, strapLength = PHOTO_RIG_TOP_GAP) {
    if (!rig) return;

    const bounds = rigSize || rig.getBoundingClientRect();
    const scaleX = 1000 / Math.max(bounds.width, 1);
    const scaleY = 1000 / Math.max(bounds.height, 1);
    const anchorX = 500;
    const deltaX = x * scaleX;
    const endpointX = anchorX + deltaX;
    const endpointY = (strapLength + scrollY + y) * scaleY;
    const sag = Math.min(44, Math.hypot(x, y) * 0.18) * scaleY;
    const path = [
        `M ${anchorX} 0`,
        `C ${anchorX + deltaX * 0.18} ${12 * scaleY + endpointY * 0.18 + sag * 0.65}`,
        `${anchorX + deltaX * 0.82} ${endpointY * 0.82 + sag}`,
        `${endpointX} ${endpointY}`,
    ].join(" ");

    strapPaths.forEach((strapPath) => strapPath?.setAttribute("d", path));
}

function Hero() {
    const heroRef = useRef(null);
    const photoRef = useRef(null);
    const photoRigRef = useRef(null);
    const photoStrapPathRef = useRef(null);
    const photoStrapEdgeRef = useRef(null);
    const photoStrapAccentRef = useRef(null);
    const photoStrapStitchRef = useRef(null);
    const photoStrapHitRef = useRef(null);
    const photoFrameRef = useRef(0);
    const photoDragFrameRef = useRef(0);
    const pendingPhotoTiltRef = useRef(null);
    const photoSwingFrameRef = useRef(0);
    const photoDragRef = useRef(null);
    const photoScrollYRef = useRef(0);
    const photoStrapLengthRef = useRef(PHOTO_RIG_TOP_GAP);

    const applyPhotoPose = (drag) => {
        const photo = drag.target;
        if (!photo?.isConnected) return;

        const rotation = clamp(
            (drag.x / drag.width) * 66 +
            (drag.y / drag.height) * 12 +
            (drag.velocityX || 0) * 5 -
            (drag.velocityY || 0) * 3,
            -28,
            28
        );
        const tiltX = clamp((drag.x / drag.width) * 16, -8, 8);
        const tiltY = clamp((drag.y / drag.height) * -20, -9, 9);

        photo.style.setProperty("--hero-photo-drag-x", `${drag.x}px`);
        photo.style.setProperty("--hero-photo-drag-y", `${drag.y}px`);
        photo.style.setProperty("--hero-photo-swing", `${rotation}deg`);
        photo.style.setProperty("--photo-tilt-x", `${tiltX}deg`);
        photo.style.setProperty("--photo-tilt-y", `${tiltY}deg`);
        updatePhotoStrapPath(
            photoRigRef.current,
            [
                photoStrapPathRef.current,
                photoStrapEdgeRef.current,
                photoStrapAccentRef.current,
                photoStrapStitchRef.current,
                photoStrapHitRef.current,
            ],
            drag.x,
            drag.y,
            photoScrollYRef.current,
            { width: drag.width, height: drag.rigHeight },
            photoStrapLengthRef.current
        );
    };

    const followPhotoPointer = (now) => {
        photoDragFrameRef.current = 0;
        const drag = photoDragRef.current;
        if (!drag) return;

        const elapsed = Math.min(32, Math.max(1, now - drag.lastFrameTime));
        drag.lastFrameTime = now;
        drag.velocityX += (drag.targetX - drag.x) * 0.0007 * elapsed;
        drag.velocityY += (drag.targetY - drag.y) * 0.0007 * elapsed;
        drag.velocityX *= Math.exp(-0.022 * elapsed);
        drag.velocityY *= Math.exp(-0.022 * elapsed);
        drag.x += drag.velocityX * elapsed;
        drag.y += drag.velocityY * elapsed;

        const caughtUp =
            Math.hypot(drag.targetX - drag.x, drag.targetY - drag.y) < 0.35 &&
            Math.hypot(drag.velocityX, drag.velocityY) < 0.015;
        if (caughtUp) {
            drag.x = drag.targetX;
            drag.y = drag.targetY;
            drag.velocityX = 0;
            drag.velocityY = 0;
        }

        applyPhotoPose(drag);
        if (!caughtUp) {
            photoDragFrameRef.current = window.requestAnimationFrame(followPhotoPointer);
        }
    };

    useEffect(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let frameId = 0;
        const updateParallax = () => {
            if (frameId) return;

            frameId = window.requestAnimationFrame(() => {
                frameId = 0;
                const progress = reduceMotion
                    ? 0
                    : Math.min(1, window.scrollY / (window.innerHeight * 1.15));
                const photoScrollY = reduceMotion ? 0 : progress * -12;
                photoScrollYRef.current = photoScrollY;
                photoStrapLengthRef.current = photoRef.current?.offsetTop || PHOTO_RIG_TOP_GAP;

                heroRef.current?.style.setProperty(
                    "--hero-parallax-y",
                    `${progress * -22}px`
                );
                photoRef.current?.style.setProperty(
                    "--hero-photo-scroll-y",
                    `${photoScrollY}px`
                );

                const drag = photoDragRef.current;
                updatePhotoStrapPath(
                    photoRigRef.current,
                    [
                        photoStrapPathRef.current,
                        photoStrapEdgeRef.current,
                        photoStrapAccentRef.current,
                        photoStrapStitchRef.current,
                        photoStrapHitRef.current,
                    ],
                    drag?.x || 0,
                    drag?.y || 0,
                    photoScrollY,
                    undefined,
                    photoStrapLengthRef.current
                );
            });
        };

        const resizeObserver = "ResizeObserver" in window
            ? new ResizeObserver(updateParallax)
            : null;
        if (photoRigRef.current) resizeObserver?.observe(photoRigRef.current);

        updateParallax();
        if (!reduceMotion) {
            window.addEventListener("scroll", updateParallax, { passive: true });
        }
        window.addEventListener("resize", updateParallax);

        return () => {
            window.removeEventListener("scroll", updateParallax);
            window.removeEventListener("resize", updateParallax);
            resizeObserver?.disconnect();
            if (frameId) window.cancelAnimationFrame(frameId);
            if (photoFrameRef.current) window.cancelAnimationFrame(photoFrameRef.current);
            if (photoDragFrameRef.current) window.cancelAnimationFrame(photoDragFrameRef.current);
            if (photoSwingFrameRef.current) window.cancelAnimationFrame(photoSwingFrameRef.current);
        };
    }, []);

    const handlePhotoPointerDown = (event) => {
        const target = event.target instanceof Element ? event.target : null;
        if (
            photoDragRef.current ||
            !target?.closest(".hero-photo-stage, .hero-photo-strap__hit")
        ) {
            return;
        }

        const photo = photoRef.current;
        const rig = photoRigRef.current;
        if (!photo || !rig) return;

        if (photoFrameRef.current) {
            window.cancelAnimationFrame(photoFrameRef.current);
            photoFrameRef.current = 0;
        }
        if (photoSwingFrameRef.current) {
            window.cancelAnimationFrame(photoSwingFrameRef.current);
            photoSwingFrameRef.current = 0;
        }
        if (photoDragFrameRef.current) {
            window.cancelAnimationFrame(photoDragFrameRef.current);
            photoDragFrameRef.current = 0;
        }
        photo.dataset.swinging = "false";
        pendingPhotoTiltRef.current = null;

        const rigBounds = rig.getBoundingClientRect();
        const photoBounds = photo.getBoundingClientRect();
        const initialX = Number.parseFloat(photo.style.getPropertyValue("--hero-photo-drag-x")) || 0;
        const initialY = Number.parseFloat(photo.style.getPropertyValue("--hero-photo-drag-y")) || 0;
        const now = performance.now();
        const drag = {
            target: photo,
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            lastTime: now,
            lastFrameTime: now,
            initialX,
            initialY,
            x: initialX,
            y: initialY,
            targetX: initialX,
            targetY: initialY,
            width: Math.max(rigBounds.width, 1),
            rigHeight: Math.max(rigBounds.height, 1),
            height: Math.max(photoBounds.height, 1),
            maxX: Math.min(
                Math.max(rigBounds.width * 0.95, 170),
                window.innerWidth * 0.44
            ),
            maxY: Math.min(
                Math.max(rigBounds.height * 0.66, 180),
                window.innerHeight * 0.4
            ),
            velocityX: 0,
            velocityY: 0,
            pointerVelocityX: 0,
            pointerVelocityY: 0,
        };

        photoDragRef.current = drag;
        photo.dataset.dragging = "true";
        photo.dataset.swinging = "false";
        rig.dataset.dragging = "true";
        event.currentTarget.setPointerCapture(event.pointerId);
        event.preventDefault();
        applyPhotoPose(drag);
    };

    const handlePhotoPointerMove = (event) => {
        const drag = photoDragRef.current;
        if (drag?.pointerId === event.pointerId) {
            if (event.cancelable) event.preventDefault();
            const now = performance.now();
            const elapsed = Math.max(8, now - drag.lastTime);
            const nextX = clamp(
                drag.initialX + event.clientX - drag.startX,
                -drag.maxX,
                drag.maxX
            );
            const nextY = clamp(
                drag.initialY + event.clientY - drag.startY,
                -drag.maxY,
                drag.maxY
            );

            drag.pointerVelocityX = clamp((nextX - drag.targetX) / elapsed, -2.4, 2.4);
            drag.pointerVelocityY = clamp((nextY - drag.targetY) / elapsed, -2.4, 2.4);
            drag.targetX = nextX;
            drag.targetY = nextY;
            drag.lastTime = now;

            if (!photoDragFrameRef.current) {
                drag.lastFrameTime = now;
                photoDragFrameRef.current = window.requestAnimationFrame(followPhotoPointer);
            }
            return;
        }

        const target = event.target instanceof Element ? event.target : null;
        const photo = photoRef.current;
        if (
            !photo ||
            !target?.closest(".hero-photo-stage") ||
            window.matchMedia("(pointer: coarse)").matches ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            photoSwingFrameRef.current
        ) {
            return;
        }

        const bounds = photo.getBoundingClientRect();
        pendingPhotoTiltRef.current = {
            target: photo,
            pointerX: (event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5,
            pointerY: (event.clientY - bounds.top) / Math.max(bounds.height, 1) - 0.5,
        };
        if (photoFrameRef.current) return;

        photoFrameRef.current = window.requestAnimationFrame(() => {
            photoFrameRef.current = 0;
            const tilt = pendingPhotoTiltRef.current;
            if (!tilt?.target.isConnected || photoDragRef.current) return;

            tilt.target.style.setProperty("--photo-tilt-x", `${tilt.pointerX * 6}deg`);
            tilt.target.style.setProperty("--photo-tilt-y", `${tilt.pointerY * -6}deg`);
        });
    };

    const handlePhotoPointerUp = (event) => {
        const drag = photoDragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;

        if (photoFrameRef.current) {
            window.cancelAnimationFrame(photoFrameRef.current);
            photoFrameRef.current = 0;
        }
        if (photoDragFrameRef.current) {
            window.cancelAnimationFrame(photoDragFrameRef.current);
            photoDragFrameRef.current = 0;
        }
        photoDragRef.current = null;
        drag.target.dataset.dragging = "false";
        drag.target.dataset.swinging = "true";
        photoRigRef.current.dataset.dragging = "false";
        applyPhotoPose(drag);

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            drag.target.style.setProperty("--hero-photo-drag-x", "0px");
            drag.target.style.setProperty("--hero-photo-drag-y", "0px");
            drag.target.style.setProperty("--hero-photo-swing", "0deg");
            drag.target.style.setProperty("--photo-tilt-x", "0deg");
            drag.target.style.setProperty("--photo-tilt-y", "0deg");
            drag.target.dataset.swinging = "false";
            updatePhotoStrapPath(
                photoRigRef.current,
                [
                    photoStrapPathRef.current,
                    photoStrapEdgeRef.current,
                    photoStrapAccentRef.current,
                    photoStrapStitchRef.current,
                    photoStrapHitRef.current,
                ],
                0,
                0,
                photoScrollYRef.current,
                { width: drag.width, height: drag.rigHeight },
                photoStrapLengthRef.current
            );
            return;
        }

        const releasedAt = performance.now();
        const releaseMomentum = Math.exp(-Math.max(0, releasedAt - drag.lastTime) / 120);
        let x = drag.x;
        let y = drag.y;
        let velocityX = clamp(drag.velocityX + drag.pointerVelocityX * 0.18 * releaseMomentum, -1.8, 1.8);
        let velocityY = clamp(drag.velocityY + drag.pointerVelocityY * 0.18 * releaseMomentum, -1.8, 1.8);
        let previousTime = releasedAt;

        const settleSwing = (now) => {
            const elapsed = Math.min(32, Math.max(1, now - previousTime));
            previousTime = now;
            velocityX += -x * 0.000085 * elapsed;
            velocityY += -y * 0.000085 * elapsed;
            velocityX *= Math.exp(-0.0042 * elapsed);
            velocityY *= Math.exp(-0.0042 * elapsed);
            x += velocityX * elapsed;
            y += velocityY * elapsed;

            const settled = Math.hypot(x, y) < 0.2 && Math.hypot(velocityX, velocityY) < 0.01;
            if (settled) {
                x = 0;
                y = 0;
            }
            applyPhotoPose({ ...drag, x, y, velocityX, velocityY });

            if (settled) {
                drag.target.dataset.swinging = "false";
                photoSwingFrameRef.current = 0;
                return;
            }
            photoSwingFrameRef.current = window.requestAnimationFrame(settleSwing);
        };

        photoSwingFrameRef.current = window.requestAnimationFrame(settleSwing);
    };

    const resetPhotoTilt = (event) => {
        if (
            photoDragRef.current?.pointerId === event.pointerId ||
            photoSwingFrameRef.current
        ) {
            return;
        }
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

                <h1 aria-label="Building things that matter" className="hero-title-parallax mt-20 font-display text-[clamp(4rem,10vw,8rem)] font-medium leading-[0.9] tracking-[-0.07em]">
                    <span className="hero-title-line" aria-hidden="true">
                        <span className="hero-title-line__inner">
                            <InteractiveLetters text="Building things" />
                        </span>
                    </span>
                    <span className="hero-title-line text-neutral-400" aria-hidden="true">
                        <span className="hero-title-line__inner">
                            <InteractiveLetters text="that matter" />
                        </span>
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

                <div className="hero-enter hero-enter--photo relative mx-auto w-[min(19rem,calc(100vw-3rem))] shrink-0 md:mx-0 md:w-[19rem]">
                    <div className="hero-photo-float">
                        <div
                            ref={photoRigRef}
                            className="hero-photo-rig"
                            onPointerDown={handlePhotoPointerDown}
                            onPointerMove={handlePhotoPointerMove}
                            onPointerUp={handlePhotoPointerUp}
                            onPointerCancel={handlePhotoPointerUp}
                            onLostPointerCapture={handlePhotoPointerUp}
                        >
                            <svg
                                className="hero-photo-strap"
                                viewBox="0 0 1000 1000"
                                preserveAspectRatio="none"
                                aria-hidden="true"
                            >
                                <path
                                    ref={photoStrapPathRef}
                                    className="hero-photo-strap__line"
                                    d="M 500 0 C 500 42 500 84 500 124"
                                />
                                <path
                                    ref={photoStrapEdgeRef}
                                    className="hero-photo-strap__edge"
                                    d="M 500 0 C 500 42 500 84 500 124"
                                />
                                <path
                                    ref={photoStrapAccentRef}
                                    className="hero-photo-strap__accent"
                                    d="M 500 0 C 500 42 500 84 500 124"
                                />
                                <path
                                    ref={photoStrapStitchRef}
                                    className="hero-photo-strap__stitch"
                                    d="M 500 0 C 500 42 500 84 500 124"
                                />
                                <path
                                    ref={photoStrapHitRef}
                                    className="hero-photo-strap__hit"
                                    d="M 500 0 C 500 42 500 84 500 124"
                                />
                            </svg>
                            <div
                                ref={photoRef}
                                className="hero-photo-stage"
                                onPointerLeave={resetPhotoTilt}
                            >
                                <span className="hero-photo-halo" aria-hidden="true" />
                                <div className="hero-photo-portrait">
                                    <span className="hero-photo-portrait__label">PROFILE <span>01</span></span>
                                    <span className="hero-photo-portrait__status" aria-hidden="true" />
                                    <img
                                        src="/images/ilham-hilmi.png"
                                        alt="Ilham Hilmi Hilmawan in a yellow blazer"
                                        draggable="false"
                                        className="hero-photo-image"
                                    />
                                </div>
                                <div className="hero-photo-card__identity">
                                    <p className="hero-photo-card__eyebrow">PERSONAL PORTFOLIO <span>· 2026</span></p>
                                    <h2 aria-label="Ilham Hilmi Hilmawan">
                                        <InteractiveLetters text="Ilham Hilmi" />
                                        <br />
                                        <InteractiveLetters text="Hilmawan" />
                                    </h2>
                                </div>
                                <div className="hero-photo-card__footer">
                                    <div>
                                        <span className="hero-photo-card__footer-label">BASED IN</span>
                                        <span className="hero-photo-card__location">SURABAYA, ID</span>
                                    </div>
                                    <span className="hero-photo-card__barcode" aria-hidden="true" />
                                    <span className="hero-photo-card__serial">HH—26</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
