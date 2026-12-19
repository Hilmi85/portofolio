import { useEffect } from "react";

function useScrollTimeline(timelineRef, rowSelector) {
  useEffect(() => {
    const timeline = timelineRef.current;
    const rows = timeline?.querySelectorAll(rowSelector);
    if (!timeline || !rows?.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCompactViewport = window.matchMedia("(max-width: 767px)").matches;
    let observer = null;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      rows.forEach((row) => row.classList.add("is-visible"));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        {
          threshold: isCompactViewport ? 0.06 : 0.12,
          rootMargin: isCompactViewport ? "0px 0px -16px 0px" : "0px 0px -36px 0px",
        }
      );

      rows.forEach((row) => observer.observe(row));
    }

    let frameId = 0;
    const updateProgress = () => {
      if (prefersReducedMotion || frameId) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const bounds = timeline.getBoundingClientRect();
        const viewportHeight = window.visualViewport?.height || window.innerHeight;
        const triggerLine = viewportHeight * 0.65;
        const progress = Math.min(
          1,
          Math.max(0, (triggerLine - bounds.top) / Math.max(bounds.height, 1))
        );
        timeline.style.setProperty("--timeline-progress", progress.toFixed(3));
        timeline.style.setProperty(
          "--timeline-dot-position",
          `${(progress * 99).toFixed(2)}%`
        );
      });
    };

    if (prefersReducedMotion) {
      timeline.style.setProperty("--timeline-progress", "1");
      timeline.style.setProperty("--timeline-dot-position", "99%");
    } else {
      updateProgress();
      window.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress, { passive: true });
      window.visualViewport?.addEventListener("resize", updateProgress, { passive: true });

      const resizeObserver = "ResizeObserver" in window
        ? new ResizeObserver(updateProgress)
        : null;
      resizeObserver?.observe(timeline);

      return () => {
        observer?.disconnect();
        resizeObserver?.disconnect();
        window.removeEventListener("scroll", updateProgress);
        window.removeEventListener("resize", updateProgress);
        window.visualViewport?.removeEventListener("resize", updateProgress);
        if (frameId) window.cancelAnimationFrame(frameId);
      };
    }

    return () => observer?.disconnect();
  }, [timelineRef, rowSelector]);
}

export default useScrollTimeline;
