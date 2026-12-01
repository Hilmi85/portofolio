import { useEffect, useState } from "react";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Projects from "./components/projects";
import Experience from "./components/experience";
import Skills from "./components/skills";
import Contact from "./components/contact";
import Footer from "./components/footer";

function ScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let frameId = 0;

        const updateProgress = () => {
            if (frameId) return;

            frameId = window.requestAnimationFrame(() => {
                frameId = 0;
                const scrollableHeight =
                    document.documentElement.scrollHeight - window.innerHeight;
                const nextProgress = scrollableHeight > 0
                    ? window.scrollY / scrollableHeight
                    : 0;

                setProgress(Math.min(1, Math.max(0, nextProgress)));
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
            className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] bg-neutral-200/70"
        >
            <div
                className="scroll-progress-fill h-full origin-left bg-neutral-900"
                style={{ transform: `scaleX(${progress})` }}
            />
        </div>
    );
}

function App() {
    return (
        <>
            <ScrollProgress />
            <div className="mx-auto w-[calc(100%-32px)] max-w-[1200px] md:w-[calc(100%-48px)]">
                <Navbar />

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
