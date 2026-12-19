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

        const isMotionSuppressedSurface = (target, x, y, includeProjectCards = false) => {
            const surface = Number.isFinite(x) && Number.isFinite(y)
                ? document.elementFromPoint(x, y) || target
                : target;
            const suppressedSurfaces = includeProjectCards
                ? "#projects article, .project-image-tilt, .project-modal-image, [data-project-visual], .skills-tile"
                : ".project-image-tilt, .project-modal-image, [data-project-visual], .skills-tile";

            return surface instanceof Element && Boolean(
                surface.closest(suppressedSurfaces)
            );
        };

        let frameId = 0;
        let hideTimer = 0;
        let pointerX = 0;
        let pointerY = 0;

        const hideSpotlight = () => {
            if (hideTimer) {
                window.clearTimeout(hideTimer);
                hideTimer = 0;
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
            if (event.pointerType === "touch") return;
            if (isMotionSuppressedSurface(event.target, event.clientX, event.clientY, true)) {
                hideSpotlight();
                return;
            }
            scheduleSpotlight(event.clientX, event.clientY);
        };

        const updateTouchSpotlight = (event) => {
            const touch = event.touches[0];
            if (!touch) return;
            if (isMotionSuppressedSurface(event.target, touch.clientX, touch.clientY, true)) {
                hideSpotlight();
                return;
            }

            if (hideTimer) {
                window.clearTimeout(hideTimer);
                hideTimer = 0;
            }
            scheduleSpotlight(touch.clientX, touch.clientY);
        };

        const handleTouchEnd = () => {
            if (hideTimer) window.clearTimeout(hideTimer);
            hideTimer = window.setTimeout(hideSpotlight, 260);
        };

        const handlePointerOut = (event) => {
            if (event.pointerType === "touch") return;
            if (!event.relatedTarget) hideSpotlight();
        };

        window.addEventListener("pointermove", updateSpotlight, { passive: true });
        window.addEventListener("pointerout", handlePointerOut);
        window.addEventListener("touchstart", updateTouchSpotlight, { passive: true });
        window.addEventListener("touchmove", updateTouchSpotlight, { passive: true });
        window.addEventListener("touchend", handleTouchEnd, { passive: true });
        window.addEventListener("touchcancel", handleTouchEnd, { passive: true });
        window.addEventListener("blur", hideSpotlight);

        return () => {
            window.removeEventListener("pointermove", updateSpotlight);
            window.removeEventListener("pointerout", handlePointerOut);
            window.removeEventListener("touchstart", updateTouchSpotlight);
            window.removeEventListener("touchmove", updateTouchSpotlight);
            window.removeEventListener("touchend", handleTouchEnd);
            window.removeEventListener("touchcancel", handleTouchEnd);
            window.removeEventListener("blur", hideSpotlight);
            if (hideTimer) window.clearTimeout(hideTimer);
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

function IntroLoader() {
    const [progress, setProgress] = useState(0);
    const [isExiting, setIsExiting] = useState(false);
    const [isRemoved, setIsRemoved] = useState(false);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        const isMobile = window.matchMedia(
            "(max-width: 767px), (pointer: coarse)"
        ).matches;
        const reducedMotionFastPath = prefersReducedMotion && !isMobile;
        const loadingDuration = isMobile ? 3200 : 2200;
        const completionDuration = isMobile ? 1000 : 800;
        const readyHoldDuration = isMobile ? 450 : 350;
        const previousOverflow = document.body.style.overflow;
        const startedAt = performance.now();
        let readyAt = 0;
        let completionStartedAt = 0;
        let completionStartProgress = 0;
        let intervalId = 0;
        let fallbackTimeoutId = 0;
        let exitTimeoutId = 0;
        let removeTimeoutId = 0;
        let overflowRestored = false;

        document.body.style.overflow = "hidden";

        const restoreBodyOverflow = () => {
            if (overflowRestored) return;
            document.body.style.overflow = previousOverflow;
            overflowRestored = true;
        };

        const markReady = () => {
            Promise.resolve(document.fonts?.ready)
                .catch(() => {})
                .then(() => {
                    if (!readyAt) readyAt = performance.now();
                });
        };

        const handleLoad = () => markReady();
        if (document.readyState === "complete") {
            markReady();
        } else {
            window.addEventListener("load", handleLoad, { once: true });
        }

        fallbackTimeoutId = window.setTimeout(() => {
            if (!readyAt) readyAt = performance.now();
        }, 8000);

        const updateProgress = () => {
            const now = performance.now();
            const loadingProgress = Math.min(
                90,
                Math.round(90 * Math.min(1, (now - startedAt) / loadingDuration))
            );
            let nextProgress = reducedMotionFastPath ? 0 : loadingProgress;

            const finishAfter = readyAt
                ? Math.max(readyAt + readyHoldDuration, startedAt + loadingDuration)
                : 0;
            if (readyAt && now >= (reducedMotionFastPath ? readyAt : finishAfter)) {
                if (!completionStartedAt) {
                    completionStartedAt = now;
                    completionStartProgress = loadingProgress;
                }

                const ratio = reducedMotionFastPath
                    ? 1
                    : Math.min(1, (now - completionStartedAt) / completionDuration);
                const easedRatio = 1 - Math.pow(1 - ratio, 3);
                nextProgress = Math.round(
                    completionStartProgress + (100 - completionStartProgress) * easedRatio
                );
            }

            setProgress(nextProgress);
            if (nextProgress < 100) return;

            window.clearInterval(intervalId);
            if (reducedMotionFastPath) {
                removeTimeoutId = window.setTimeout(() => {
                    setIsExiting(true);
                    setIsRemoved(true);
                    restoreBodyOverflow();
                }, 140);
                return;
            }

            exitTimeoutId = window.setTimeout(() => {
                setIsExiting(true);
                removeTimeoutId = window.setTimeout(() => {
                    setIsRemoved(true);
                    restoreBodyOverflow();
                }, 520);
            }, 250);
        };

        intervalId = window.setInterval(updateProgress, 32);
        updateProgress();

        return () => {
            window.removeEventListener("load", handleLoad);
            window.clearInterval(intervalId);
            window.clearTimeout(fallbackTimeoutId);
            window.clearTimeout(exitTimeoutId);
            window.clearTimeout(removeTimeoutId);
            restoreBodyOverflow();
        };
    }, []);

    if (isRemoved) return null;

    return (
        <div
            aria-hidden="true"
            className="intro-loader"
            data-exiting={isExiting}
        >
            <div className="intro-loader__card">
                <div className="intro-loader__header">
                    <span>LOADING</span>
                    <span className="intro-loader__percentage">{progress}%</span>
                </div>

                <div className="intro-loader__segments">
                    {Array.from({ length: 22 }, (_, index) => {
                        const segmentProgress = Math.min(
                            100,
                            Math.max(0, progress * 0.22 - index) * 100
                        );

                        return (
                            <span className="intro-loader__segment" key={index}>
                                <span style={{ width: `${segmentProgress}%` }} />
                            </span>
                        );
                    })}
                </div>

                <div className="intro-loader__footer">
                    PRESS START<span className="intro-loader__cursor">_</span>
                </div>
            </div>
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
            <IntroLoader />
            <CursorSpotlight />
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
