import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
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
        let pointerX = 0;
        let pointerY = 0;

        const hideSpotlight = () => {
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
            if (event.pointerType === "touch") return;
            if (isMotionSuppressedSurface(event.target)) {
                hideSpotlight();
                return;
            }
            scheduleSpotlight(event.clientX, event.clientY);
        };

        const handlePointerOut = (event) => {
            if (!event.relatedTarget) hideSpotlight();
        };

        window.addEventListener("pointermove", updateSpotlight, { passive: true });
        window.addEventListener("pointerout", handlePointerOut);
        window.addEventListener("blur", hideSpotlight);

        return () => {
            window.removeEventListener("pointermove", updateSpotlight);
            window.removeEventListener("pointerout", handlePointerOut);
            window.removeEventListener("blur", hideSpotlight);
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

function TouchScrollTrail() {
    const svgRef = useRef(null);
    const glowPathRef = useRef(null);
    const linePathRef = useRef(null);
    const endPointRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let points = [];
        let frameId = 0;
        let hideTimer = 0;
        let clearTimer = 0;

        const updateViewBox = () => {
            svgRef.current?.setAttribute(
                "viewBox",
                `0 0 ${window.innerWidth} ${window.innerHeight}`
            );
        };

        const renderPath = () => {
            frameId = 0;
            if (points.length < 2) return;

            const path = points
                .map(({ x, y }, index) => `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`)
                .join(" ");
            glowPathRef.current?.setAttribute("d", path);
            linePathRef.current?.setAttribute("d", path);
            const lastPoint = points[points.length - 1];
            endPointRef.current?.setAttribute("cx", lastPoint.x.toFixed(1));
            endPointRef.current?.setAttribute("cy", lastPoint.y.toFixed(1));
            svgRef.current?.setAttribute("data-visible", "true");
        };

        const scheduleRender = () => {
            if (frameId) return;
            frameId = window.requestAnimationFrame(renderPath);
        };

        const clearTrail = () => {
            if (hideTimer) {
                window.clearTimeout(hideTimer);
                hideTimer = 0;
            }
            if (clearTimer) {
                window.clearTimeout(clearTimer);
                clearTimer = 0;
            }
            points = [];
            svgRef.current?.setAttribute("data-visible", "false");
            glowPathRef.current?.removeAttribute("d");
            linePathRef.current?.removeAttribute("d");
        };

        const handleTouchStart = (event) => {
            const touch = event.touches[0];
            if (!touch) return;
            clearTrail();
            points = [{ x: touch.clientX, y: touch.clientY }];
        };

        const handleTouchMove = (event) => {
            const touch = event.touches[0];
            if (!touch) return;

            const point = { x: touch.clientX, y: touch.clientY };
            const lastPoint = points[points.length - 1];
            if (lastPoint && Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y) < 2) return;

            points.push(point);
            if (points.length > 56) points.shift();
            scheduleRender();
        };

        const handleTouchEnd = () => {
            if (hideTimer) window.clearTimeout(hideTimer);
            if (clearTimer) window.clearTimeout(clearTimer);
            hideTimer = window.setTimeout(() => {
                hideTimer = 0;
                svgRef.current?.setAttribute("data-visible", "false");
                clearTimer = window.setTimeout(clearTrail, 420);
            }, 900);
        };

        updateViewBox();
        window.addEventListener("resize", updateViewBox, { passive: true });
        window.visualViewport?.addEventListener("resize", updateViewBox, { passive: true });
        window.addEventListener("touchstart", handleTouchStart, { passive: true });
        window.addEventListener("touchmove", handleTouchMove, { passive: true });
        window.addEventListener("touchend", handleTouchEnd, { passive: true });
        window.addEventListener("touchcancel", handleTouchEnd, { passive: true });

        return () => {
            window.removeEventListener("resize", updateViewBox);
            window.visualViewport?.removeEventListener("resize", updateViewBox);
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("touchend", handleTouchEnd);
            window.removeEventListener("touchcancel", handleTouchEnd);
            if (frameId) window.cancelAnimationFrame(frameId);
            if (hideTimer) window.clearTimeout(hideTimer);
            if (clearTimer) window.clearTimeout(clearTimer);
        };
    }, []);

    return (
        <svg
            ref={svgRef}
            aria-hidden="true"
            className="touch-scroll-trail"
            data-visible="false"
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
        >
            <path ref={glowPathRef} className="touch-scroll-trail__glow" />
            <path ref={linePathRef} className="touch-scroll-trail__line" />
            <circle ref={endPointRef} className="touch-scroll-trail__point" r="3.5" />
        </svg>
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
    const themeTransitionTimeoutRef = useRef(0);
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

    useEffect(() => () => {
        if (themeTransitionTimeoutRef.current) {
            window.clearTimeout(themeTransitionTimeoutRef.current);
        }
    }, []);

    const toggleTheme = (event) => {
        const nextTheme = theme === "dark" ? "light" : "dark";
        const root = document.documentElement;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const bounds = event.currentTarget.getBoundingClientRect();
        const usePointerPosition = event.detail > 0;
        const x = usePointerPosition ? event.clientX : bounds.left + bounds.width / 2;
        const y = usePointerPosition ? event.clientY : bounds.top + bounds.height / 2;
        const radius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        );

        const applyTheme = () => {
            flushSync(() => {
                root.dataset.theme = nextTheme;
                setTheme(nextTheme);
            });
        };

        if (!reduceMotion && typeof document.startViewTransition === "function") {
            root.style.setProperty("--theme-transition-x", `${x}px`);
            root.style.setProperty("--theme-transition-y", `${y}px`);
            root.style.setProperty("--theme-transition-radius", `${radius}px`);

            const transition = document.startViewTransition(applyTheme);
            const clearTransitionPoint = () => {
                root.style.removeProperty("--theme-transition-x");
                root.style.removeProperty("--theme-transition-y");
                root.style.removeProperty("--theme-transition-radius");
            };
            transition.finished.then(clearTransitionPoint, clearTransitionPoint);
            return;
        }

        if (!reduceMotion) {
            root.classList.add("theme-transitioning");
            window.clearTimeout(themeTransitionTimeoutRef.current);
            themeTransitionTimeoutRef.current = window.setTimeout(() => {
                root.classList.remove("theme-transitioning");
                themeTransitionTimeoutRef.current = 0;
            }, 580);
        }

        applyTheme();
    };

    return (
        <>
            <CursorSpotlight />
            <TouchScrollTrail />
            <ScrollProgress />
            <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px] md:w-[calc(100%-48px)]">
                <Navbar
                    theme={theme}
                    onToggleTheme={toggleTheme}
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
