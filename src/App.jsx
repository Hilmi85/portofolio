import { useEffect, useRef, useState } from "react";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Projects from "./components/projects";
import Experience from "./components/experience";
import Skills from "./components/skills";
import Contact from "./components/contact";
import Footer from "./components/footer";

function CursorSpotlight() {
    const spotlightRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const isMotionSuppressedSurface = (target) =>
            target instanceof Element &&
            Boolean(target.closest(".project-image-tilt, .project-modal-image, [data-project-visual], .skills-tile"));

        let frameId = 0;
        let touchHideTimer = 0;
        let touchStartX = 0;
        let touchStartY = 0;
        let touchMoved = false;
        let pointerX = 0;
        let pointerY = 0;

        const hideSpotlight = () => {
            if (touchHideTimer) {
                window.clearTimeout(touchHideTimer);
                touchHideTimer = 0;
            }
            if (frameId) {
                window.cancelAnimationFrame(frameId);
                frameId = 0;
            }

            if (spotlightRef.current) {
                spotlightRef.current.dataset.active = "false";
            }
        };

        const scheduleSpotlight = (x, y) => {
            pointerX = x;
            pointerY = y;
            if (frameId) return;

            frameId = window.requestAnimationFrame(() => {
                frameId = 0;
                const spotlight = spotlightRef.current;
                if (!spotlight) return;

                spotlight.style.setProperty(
                    "transform",
                    `translate3d(${pointerX}px, ${pointerY}px, 0)`
                );
                spotlight.dataset.active = "true";
            });
        };

        const updateSpotlight = (event) => {
            const isTouchScroll = event.pointerType === "touch" && touchMoved;
            if (isMotionSuppressedSurface(event.target) && !isTouchScroll) {
                hideSpotlight();
                return;
            }

            if (event.pointerType === "touch" && touchHideTimer) {
                window.clearTimeout(touchHideTimer);
                touchHideTimer = 0;
            }

            scheduleSpotlight(event.clientX, event.clientY);
        };

        const handleTouchStart = (event) => {
            const touch = event.touches[0];
            if (!touch) return;
            touchStartX = touch.clientX;
            touchStartY = touch.clientY;
            touchMoved = false;
            updateTouchSpotlight(event);
        };

        const updateTouchSpotlight = (event) => {
            const touch = event.touches[0] ?? event.changedTouches[0];
            if (!touch) return;
            touchMoved = touchMoved || Math.hypot(
                touch.clientX - touchStartX,
                touch.clientY - touchStartY
            ) > 5;

            if (isMotionSuppressedSurface(event.target) && !touchMoved) {
                hideSpotlight();
                return;
            }

            if (touchHideTimer) {
                window.clearTimeout(touchHideTimer);
                touchHideTimer = 0;
            }

            scheduleSpotlight(touch.clientX, touch.clientY);
        };

        const scheduleTouchHide = () => {
            if (touchHideTimer) window.clearTimeout(touchHideTimer);
            touchHideTimer = window.setTimeout(() => {
                touchHideTimer = 0;
                hideSpotlight();
            }, 1800);
        };

        const handleTouchEnd = () => {
            touchMoved = false;
            scheduleTouchHide();
        };

        const handlePointerCancel = (event) => {
            if (event.pointerType !== "touch") {
                hideSpotlight();
                return;
            }

            const spotlightIsVisible =
                spotlightRef.current?.dataset.active === "true" || frameId !== 0;
            touchMoved = false;
            if (spotlightIsVisible) scheduleTouchHide();
        };

        const handlePointerUp = (event) => {
            if (event.pointerType !== "touch") return;
            touchMoved = false;
            scheduleTouchHide();
        };

        const handleTouchCancel = () => {
            const spotlightIsVisible =
                spotlightRef.current?.dataset.active === "true" || frameId !== 0;
            touchMoved = false;
            if (spotlightIsVisible) {
                scheduleTouchHide();
            } else {
                hideSpotlight();
            }
        };

        const handlePointerOut = (event) => {
            if (event.pointerType !== "touch" && !event.relatedTarget) hideSpotlight();
        };

        window.addEventListener("pointermove", updateSpotlight, { passive: true });
        window.addEventListener("pointercancel", handlePointerCancel);
        window.addEventListener("pointerup", handlePointerUp, { passive: true });
        window.addEventListener("pointerout", handlePointerOut);
        window.addEventListener("blur", hideSpotlight);
        window.addEventListener("touchstart", handleTouchStart, { passive: true });
        window.addEventListener("touchmove", updateTouchSpotlight, { passive: true });
        window.addEventListener("touchend", handleTouchEnd, { passive: true });
        window.addEventListener("touchcancel", handleTouchCancel, { passive: true });

        return () => {
            window.removeEventListener("pointermove", updateSpotlight);
            window.removeEventListener("pointercancel", handlePointerCancel);
            window.removeEventListener("pointerup", handlePointerUp);
            window.removeEventListener("pointerout", handlePointerOut);
            window.removeEventListener("blur", hideSpotlight);
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchmove", updateTouchSpotlight);
            window.removeEventListener("touchend", handleTouchEnd);
            window.removeEventListener("touchcancel", handleTouchCancel);
            if (touchHideTimer) window.clearTimeout(touchHideTimer);
            if (frameId) window.cancelAnimationFrame(frameId);
        };
    }, []);

    return (
        <div
            ref={spotlightRef}
            aria-hidden="true"
            data-active="false"
            className="site-cursor-spotlight"
        />
    );
}

function ScrollProgress() {
    const progressRef = useRef(null);

    useEffect(() => {
        let frameId = 0;

        const updateProgress = () => {
            if (frameId) return;

            frameId = window.requestAnimationFrame(() => {
                frameId = 0;
                const scrollableHeight =
                    document.documentElement.scrollHeight - window.innerHeight;
                const progress = scrollableHeight > 0
                    ? window.scrollY / scrollableHeight
                    : 0;

                progressRef.current?.style.setProperty(
                    "transform",
                    `scaleX(${Math.min(1, Math.max(0, progress))})`
                );
            });
        };

        updateProgress();
        window.addEventListener("scroll", updateProgress, { passive: true });
        window.addEventListener("resize", updateProgress);
        const resizeObserver = "ResizeObserver" in window
            ? new ResizeObserver(updateProgress)
            : null;
        resizeObserver?.observe(document.documentElement);

        return () => {
            window.removeEventListener("scroll", updateProgress);
            window.removeEventListener("resize", updateProgress);
            resizeObserver?.disconnect();
            window.cancelAnimationFrame(frameId);
        };
    }, []);

    return (
        <div
            aria-hidden="true"
            className="scroll-progress-track pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px]"
        >
            <div
                ref={progressRef}
                className="scroll-progress-fill h-full origin-left"
            />
        </div>
    );
}

function App() {
    const [theme, setTheme] = useState(
        () => document.documentElement.dataset.theme || "light"
    );

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        try {
            window.localStorage.setItem("portfolio-theme", theme);
        } catch {
            // The selected theme still applies for the current session.
        }
    }, [theme]);

    return (
        <>
            <CursorSpotlight />
            <ScrollProgress />
            <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px] md:w-[calc(100%-48px)]">
                <Navbar
                    theme={theme}
                    onToggleTheme={() =>
                        setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark")
                    }
                />

                <main>
                    <Hero />
                    <About />
                    <Projects />
                    <Experience />
                    <Skills />
                    <Contact />
                </main>

                <Footer />
            </div>
        </>
    );
}

export default App;
