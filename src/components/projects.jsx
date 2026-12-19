import { useEffect, useRef, useState } from "react";
import InteractiveLetters from "./interactive-letters";

const projects = [
    {
        number: "01",
        filter: "Finance",
        category: "FINANCE & OPERATIONS",
        title: "Finance & Operations Management System",
        description:
            "Developed during my internship at PT Vipayment Digital Solution, this role-based system manages an organization's finances and operations. It brings budgeting, transactions, journal entries, project requests, accounts payable and receivable, payroll, loans, and income reporting into a single workflow for administrators and staff.",
        year: "2025",
        tags: ["Laravel 12", "PHP", "MySQL", "Excel Export"],
        showGithub: false,
        images: [
            {
                src: "/projects/finance/login.jpeg",
                alt: "Finance App sign-in page",
            },
            {
                src: "/projects/finance/admin-dashboard.jpeg",
                alt: "Finance App administrator dashboard",
            },
        ],
        background: "/projects/finance/admin-dashboard.jpeg",
        github: "https://github.com/Hilmi85/app-finance",
    },

    {
        number: "02",
        filter: "HR",
        category: "HR MANAGEMENT SYSTEM",
        title: "Human Resource Management System",
        description:
            "A role-based HR system for managing employee records, departments, and roles, as well as attendance, payroll, leave requests, and staff tasks. HR staff can monitor team activity and approve or reject leave requests from a central workspace.",
        year: "2025",
        tags: ["Laravel 12", "PHP", "Blade", "Tailwind CSS", "Alpine.js"],
        showGithub: false,
        images: [
            {
                src: "/projects/hr/login.jpeg",
                alt: "Human Resources App sign-in page",
            },
            {
                src: "/projects/hr/dashboard.jpeg",
                alt: "Human Resources App dashboard in dark mode",
            },
            {
                src: "/projects/hr/tasks.jpeg",
                alt: "Human Resources App task board",
            },
        ],
        background: "/projects/hr/dashboard.jpeg",
        github: "https://github.com/Hilmi85/humanresourcesapp",
    },

    {
        number: "03",
        filter: "Booking",
        category: "COSTUME RENTAL & MAKEUP BOOKING PLATFORM",
        title: "Quin Salon Rental & Booking System",
        description:
            "Quin Salon is a web platform for renting traditional and carnival outfits and accessories, as well as booking makeup services. Customers can browse the catalog, add items to a cart, and check out. Administrators manage categories, items, bundles, orders, bookings, payments, and reports. Customers can book makeup services by selecting a date, time, location, and number of people, then pay through Midtrans.",
        year: "2026",
        tags: ["Laravel", "MySQL", "JavaScript", "Vite", "Midtrans"],
        images: [
            {
                src: "/projects/quin-salon/customer-home.jpeg",
                alt: "Quin Salon customer homepage with rental catalog navigation",
            },
            {
                src: "/projects/quin-salon/admin-dashboard.jpeg",
                alt: "Quin Salon administrator dashboard for orders, bookings, and inventory",
            },
            {
                src: "/projects/quin-salon/admin-login.jpeg",
                alt: "Quin Salon administrator sign-in page",
            },
        ],
    },

    {
        number: "04",
        filter: "Village",
        category: "VILLAGE INFORMATION SYSTEM",
        title: "Village Information System — Desa Pandanwangi",
        description:
            "A complete digital home for Desa Pandanwangi — a warm, welcoming village portal paired with a full-featured editorial panel. Citizens can follow the latest news, announcements, agendas, galleries, public documents, and village potential, while the village team curates every page, category, and incoming message from one calm, well-organized dashboard. It turns everyday village information into an open, modern, and genuinely approachable experience.",
        year: "2026",
        tags: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Blade"],
        images: [
            {
                src: "/projects/sistem-informasi-desa/dashboard.jpeg",
                alt: "Desa Pandanwangi public homepage with village news, agenda, and services",
            },
            {
                src: "/projects/sistem-informasi-desa/admin.jpeg",
                alt: "Desa Pandanwangi admin panel dashboard with content summaries",
            },
        ],
        background: "/projects/sistem-informasi-desa/dashboard.jpeg",
    },

    {
        number: "05",
        filter: "Aura",
        category: "SOCIAL MEDIA APPLICATION",
        title: "Aura — Social Media Application",
        description:
            "Aura is a responsive social media application built with Laravel Blade and a REST API. Users can share posts, interact with the community, manage their profiles, and discover content on desktop or mobile.",
        year: "2026",
        tags: ["Laravel Blade", "JWT Auth", "JavaScript", "Tailwind CSS", "Vite", "MySQL"],
        images: [
            {
                src: "/projects/aura/login-light.webp",
                alt: "Aura sign-in screen in light mode",
            },
            {
                src: "/projects/aura/feed-dark.webp",
                alt: "Aura social feed in dark mode",
            },
            {
                src: "/projects/aura/login-dark.webp",
                alt: "Aura sign-in screen in dark mode",
            },
        ],
    },
];

const projectFilters = [
    { label: "All projects", value: "All" },
    { label: "Finance", value: "Finance" },
    { label: "HR", value: "HR" },
    { label: "Booking", value: "Booking" },
    { label: "Village", value: "Village" },
    { label: "Aura", value: "Aura" },
];

const getProjectCount = (filterValue) =>
    filterValue === "All"
        ? projects.length
        : projects.filter((project) => project.filter === filterValue).length;

function Projects() {
    const projectTrackRef = useRef(null);
    const projectRouteRef = useRef(null);
    const projectProgressRef = useRef(null);
    const projectDotRef = useRef(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [isModalClosing, setIsModalClosing] = useState(false);
    const [activeFilter, setActiveFilter] = useState("All");
    const visibleProjects = activeFilter === "All"
        ? projects
        : projects.filter((project) => project.filter === activeFilter);

    const openImage = (image) => {
        setIsModalClosing(false);
        setSelectedImage(image);
    };

    const closeImage = () => {
        if (!selectedImage) return;
        setIsModalClosing(true);

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            window.setTimeout(() => {
                setSelectedImage(null);
                setIsModalClosing(false);
            }, 0);
        }
    };

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                    setSelectedImage(null);
                    setIsModalClosing(false);
                } else {
                    setIsModalClosing(true);
                }
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    useEffect(() => {
        if (!selectedImage) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [selectedImage]);

    useEffect(() => {
        const revealItems = document.querySelectorAll(".scroll-reveal, .text-reveal");

        if (!("IntersectionObserver" in window)) {
            revealItems.forEach((item) => item.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
        );

        revealItems.forEach((item) => observer.observe(item));

        return () => observer.disconnect();
    }, [activeFilter]);

    useEffect(() => {
        const track = projectTrackRef.current;
        const route = projectRouteRef.current;
        const progressPath = projectProgressRef.current;
        const dot = projectDotRef.current;
        if (!track || !route || !progressPath || !dot) return;

        const anchors = [...track.querySelectorAll(".project-path-anchor")];
        const nodes = [...route.querySelectorAll("[data-project-path-node]")];
        const dotHalo = route.querySelector(".project-scroll-path__dot-halo");
        if (anchors.length < 2) return;

        let points = [];
        let pathLength = 0;
        let frameId = 0;

        const updateProgress = () => {
            if (!points.length || !pathLength) return;
            const trackBounds = track.getBoundingClientRect();
            const firstY = trackBounds.top + window.scrollY + points[0].y;
            const lastY = trackBounds.top + window.scrollY + points[points.length - 1].y;
            const start = firstY - window.innerHeight * 0.72;
            const end = lastY - window.innerHeight * 0.42;
            const progress = Math.max(0, Math.min(1, (window.scrollY - start) / Math.max(end - start, 1)));
            const position = progressPath.getPointAtLength(pathLength * progress);

            progressPath.style.strokeDashoffset = `${pathLength * (1 - progress)}`;
            dot.setAttribute("cx", String(position.x));
            dot.setAttribute("cy", String(position.y));
            dot.style.opacity = progress > 0.002 ? "1" : "0";
            dotHalo?.setAttribute("cx", String(position.x));
            dotHalo?.setAttribute("cy", String(position.y));
            if (dotHalo) dotHalo.style.opacity = progress > 0.002 ? "0.22" : "0";

            nodes.forEach((node, index) => {
                node.classList.toggle("is-active", progress >= index / (nodes.length - 1) - 0.025);
            });
        };

        const measureRoute = () => {
            const bounds = track.getBoundingClientRect();
            points = anchors.map((anchor) => {
                const anchorBounds = anchor.getBoundingClientRect();
                return {
                    x: anchorBounds.left - bounds.left + anchorBounds.width / 2,
                    y: anchorBounds.top - bounds.top + track.scrollTop + anchorBounds.height / 2,
                };
            });

            const amplitude = Math.min(18, Math.max(8, points[0].x * 0.5));
            let pathData = `M ${points[0].x} ${points[0].y}`;
            for (let index = 1; index < points.length; index += 1) {
                const previous = points[index - 1];
                const current = points[index];
                const segment = current.y - previous.y;
                const bend = index % 2 === 0 ? -amplitude : amplitude;
                pathData += ` C ${previous.x + bend} ${previous.y + segment * 0.34}, ${current.x + bend} ${previous.y + segment * 0.66}, ${current.x} ${current.y}`;
            }

            route.setAttribute("viewBox", `0 0 ${Math.max(track.clientWidth, 1)} ${Math.max(track.scrollHeight, 1)}`);
            route.querySelectorAll("path").forEach((path) => path.setAttribute("d", pathData));
            nodes.forEach((node, index) => {
                node.setAttribute("cx", String(points[index].x));
                node.setAttribute("cy", String(points[index].y));
            });
            pathLength = progressPath.getTotalLength();
            progressPath.style.strokeDasharray = String(pathLength);
            progressPath.style.strokeDashoffset = String(pathLength);
            route.style.visibility = "visible";

            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                progressPath.style.strokeDashoffset = "0";
                return;
            }
            updateProgress();
        };

        const scheduleProgress = () => {
            if (frameId) return;
            frameId = window.requestAnimationFrame(() => {
                frameId = 0;
                updateProgress();
            });
        };

        const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(measureRoute) : null;
        resizeObserver?.observe(track);
        window.addEventListener("resize", measureRoute);
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            window.addEventListener("scroll", scheduleProgress, { passive: true });
        }
        measureRoute();

        return () => {
            resizeObserver?.disconnect();
            window.removeEventListener("resize", measureRoute);
            window.removeEventListener("scroll", scheduleProgress);
            if (frameId) window.cancelAnimationFrame(frameId);
        };
    }, [activeFilter]);

    return (
        <>
            <section
                id="projects"
                className="border-t border-neutral-200 bg-[#f7f7f5] px-5 py-20 md:px-10 md:py-28"
            >
                <div className="mx-auto max-w-7xl">

                    {/* SECTION HEADER */}
                    <div className="scroll-reveal mb-16 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
                                Selected Work
                            </p>

                            <h2 aria-label="Projects" className="text-4xl font-medium tracking-tight text-neutral-950 md:text-6xl">
                                <InteractiveLetters text="Projects" />
                            </h2>
                        </div>

                        <p className="max-w-md text-sm leading-6 text-neutral-500 md:text-right">
                            A selection of projects that reflect my approach to
                            building practical, maintainable, and purposeful
                            software.
                        </p>
                    </div>

                    <div
                        className="project-filter-list scroll-reveal mb-10 flex flex-wrap gap-2"
                        role="group"
                        aria-label="Filter projects by type"
                    >
                        {projectFilters.map((filter) => {
                            const count = getProjectCount(filter.value);
                            const isActive = activeFilter === filter.value;

                            return (
                                <button
                                    key={filter.value}
                                    type="button"
                                    aria-pressed={isActive}
                                    onClick={() => setActiveFilter(filter.value)}
                                    className="project-filter-button inline-flex items-center gap-2 text-xs"
                                >
                                    {filter.label}
                                    <span className="font-mono text-[10px]">
                                        {String(count).padStart(2, "0")}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <p className="sr-only" aria-live="polite">
                        Showing {visibleProjects.length} of {projects.length} projects
                    </p>

                    {/* PROJECT LIST */}
                    <div
                        ref={projectTrackRef}
                        key={activeFilter}
                        className="project-scroll-track relative pl-8 md:pl-14"
                    >
                        {visibleProjects.length > 1 && (
                            <svg
                                ref={projectRouteRef}
                                className="project-scroll-path"
                                aria-hidden="true"
                                preserveAspectRatio="none"
                            >
                                <path className="project-scroll-path__track" />
                                <path
                                    ref={projectProgressRef}
                                    className="project-scroll-path__progress"
                                />
                                {visibleProjects.map((project) => (
                                    <circle
                                        key={project.number}
                                        className="project-scroll-path__node"
                                        data-project-path-node
                                        r="4"
                                    />
                                ))}
                                <circle className="project-scroll-path__dot-halo" r="12" />
                                <circle ref={projectDotRef} className="project-scroll-path__dot" r="5" />
                            </svg>
                        )}
                        {visibleProjects.map((project, index) => (
                            <article
                                key={project.number}
                                className="scroll-reveal relative z-[1]"
                                style={{ "--reveal-delay": `${index * 90}ms` }}
                            >
                                <span className="project-path-anchor" aria-hidden="true" />

                                {/* PROJECT META */}
                                <div className="mb-6 flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.12em]">
                                    <div className="flex items-center gap-4">
                                        <span className="text-neutral-400">
                                            {project.number}
                                        </span>

                                        <span className="text-neutral-600">
                                            {project.category}
                                        </span>
                                    </div>

                                    <span className="text-neutral-400">
                                        {project.year}
                                    </span>
                                </div>

                                {/* =====================================================
                                    PROJECT IMAGE
                                ====================================================== */}

                                {project.number === "01" ? (

                                    /* =================================================
                                       PROJECT 01 — FINANCE DASHBOARD
                                    ================================================== */

                                    <div data-project-visual="true" className="relative min-h-[420px] overflow-hidden rounded-xl border border-emerald-900 bg-[#071a20] md:min-h-[560px]">

                                        {/* BACKGROUND */}
                                        <img
                                            src={project.background}
                                            alt=""
                                            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-[0.08] blur-[4px] saturate-0"
                                        />

                                        {/* OVERLAY */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#071a20]/95 via-[#0c332f]/90 to-[#172d3e]/95" />
                                        <div
                                            className="pointer-events-none absolute inset-0 opacity-40"
                                            style={{
                                                backgroundImage:
                                                    "radial-gradient(circle, rgba(217, 249, 157, 0.8) 1px, transparent 1.5px), repeating-linear-gradient(135deg, rgba(45, 212, 191, 0.12) 0px, rgba(45, 212, 191, 0.12) 1px, transparent 1px, transparent 22px)",
                                                backgroundSize: "26px 26px, 100% 100%",
                                            }}
                                        />
                                        <div className="pointer-events-none absolute -right-24 -top-48 h-[34rem] w-[34rem] rounded-full border border-lime-200/20" />
                                        <div className="pointer-events-none absolute -right-5 -top-28 h-[25rem] w-[25rem] rounded-full border border-teal-200/20" />
                                        <div className="pointer-events-none absolute -bottom-32 -left-20 h-[28rem] w-[28rem] rounded-full bg-teal-400/20 blur-3xl" />
                                        <div className="pointer-events-none absolute left-8 top-1/2 hidden -translate-y-1/2 text-[8rem] font-black uppercase tracking-tighter text-lime-200/[0.08] md:block xl:text-[11rem]">
                                            01
                                        </div>
                                        <div className="pointer-events-none absolute bottom-0 right-8 hidden h-48 items-end gap-2 opacity-35 md:flex">
                                            <span className="h-[24%] w-3 rounded-t bg-teal-300" />
                                            <span className="h-[42%] w-3 rounded-t bg-lime-300" />
                                            <span className="h-[31%] w-3 rounded-t bg-emerald-300" />
                                            <span className="h-[68%] w-3 rounded-t bg-teal-200" />
                                            <span className="h-[52%] w-3 rounded-t bg-lime-200" />
                                            <span className="h-[88%] w-3 rounded-t bg-emerald-200" />
                                        </div>
                                        <div className="absolute left-7 top-6 z-10 hidden items-center gap-2 rounded-full border border-lime-200/25 bg-slate-950/45 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-lime-100 shadow-sm backdrop-blur-md md:inline-flex">
                                            <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
                                            Finance &amp; operations
                                        </div>
                                        <div className="absolute left-5 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-lime-200/25 bg-slate-950/65 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-lime-100 shadow-sm backdrop-blur-md md:hidden">
                                            <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
                                            Swipe to explore · 2 screens
                                        </div>

                                        {/* FINANCE APP SCREENSHOTS */}
                                        <div className="project-gallery-scroll relative flex min-h-[420px] snap-x snap-mandatory items-center gap-4 overflow-x-auto overscroll-x-contain px-5 pb-8 pt-14 touch-auto scroll-smooth md:block md:min-h-[560px] md:overflow-visible md:px-0 md:py-0">

                                                {/* LOGIN SCREEN */}
                                                <button
                                                    type="button"
                                                    onClick={() => openImage(project.images[0])}
                                                    className="project-image-tilt group relative order-2 z-30 mx-0 w-[86%] max-w-[420px] shrink-0 snap-center -rotate-2 overflow-hidden rounded-xl border-[6px] border-emerald-50 bg-emerald-50 shadow-[0_26px_60px_rgba(20,184,166,0.3)] ring-1 ring-lime-200/40 transition duration-500 hover:z-40 hover:-translate-y-2 hover:scale-[1.03] md:order-none md:absolute md:right-[5%] md:top-[7%] md:mx-auto md:w-[35%] md:max-w-none md:snap-none md:rotate-6"
                                                >
                                                    <img
                                                        src={project.images[0].src}
                                                        alt={project.images[0].alt}
                                                        className="block h-auto w-full"
                                                    />

                                                    <div className="absolute inset-0 flex items-end justify-center bg-black/0 pb-5 text-white opacity-0 transition duration-300 group-hover:bg-black/25 group-hover:opacity-100">
                                                        <span className="rounded-full bg-black/70 px-3 py-1.5 text-[10px] tracking-wide backdrop-blur-sm">
                                                            View full-size image ↗
                                                        </span>
                                                    </div>
                                                </button>

                                                {/* ADMIN DASHBOARD */}
                                                <button
                                                    type="button"
                                                    onClick={() => openImage(project.images[1])}
                                                    className="project-image-tilt group relative order-1 z-20 mx-0 w-[86%] max-w-[420px] shrink-0 snap-center -rotate-1 overflow-hidden rounded-xl border-[6px] border-emerald-50 bg-emerald-50 shadow-[0_32px_75px_rgba(20,184,166,0.25)] ring-1 ring-lime-200/40 transition duration-500 hover:z-40 hover:-translate-y-2 hover:scale-[1.03] md:order-none md:absolute md:left-[7%] md:top-[19%] md:mx-auto md:w-[72%] md:max-w-none md:snap-none md:-rotate-2"
                                                >
                                                    <img
                                                        src={project.images[1].src}
                                                        alt={project.images[1].alt}
                                                        className="block h-auto w-full"
                                                    />

                                                    <div className="absolute inset-0 flex items-end justify-center bg-black/0 pb-5 text-white opacity-0 transition duration-300 group-hover:bg-black/25 group-hover:opacity-100">
                                                        <span className="rounded-full bg-black/70 px-3 py-1.5 text-[10px] tracking-wide backdrop-blur-sm">
                                                            View full-size image ↗
                                                        </span>
                                                    </div>
                                                </button>

                                        </div>
                                    </div>

                                ) : project.number === "02" ? (

                                    /* =================================================
                                       PROJECT 02 — HR WORKSPACE SCREENSHOTS
                                    ================================================== */

                                    <div data-project-visual="true" className="relative min-h-[420px] overflow-hidden rounded-xl border border-slate-700 bg-slate-950 md:min-h-[560px]">
                                        <img
                                            src={project.background}
                                            alt=""
                                            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-[2px]"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-blue-950/75 to-indigo-950/70" />
                                        <div className="pointer-events-none absolute -right-20 -top-40 h-[28rem] w-[28rem] rounded-full border border-white/10" />
                                        <div className="pointer-events-none absolute -right-4 -top-24 h-[22rem] w-[22rem] rounded-full border border-white/10" />
                                        <div className="absolute left-7 top-6 z-10 hidden items-center gap-2 rounded-full border border-cyan-200/25 bg-slate-950/55 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-100 shadow-sm backdrop-blur-md md:inline-flex">
                                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                                            People workspace
                                        </div>
                                        <div className="absolute left-5 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-cyan-200/25 bg-slate-950/65 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-cyan-100 shadow-sm backdrop-blur-md md:hidden">
                                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                                            Swipe to explore · 3 screens
                                        </div>

                                        <div className="project-gallery-scroll relative flex min-h-[420px] snap-x snap-mandatory items-center gap-4 overflow-x-auto overscroll-x-contain px-5 pb-8 pt-14 touch-auto scroll-smooth md:block md:min-h-[560px] md:overflow-visible md:px-0 md:py-0">
                                            {project.images.map((image, index) => {
                                                const placements = [
                                                    "relative order-2 z-30 mx-0 w-[86%] max-w-[420px] shrink-0 snap-center -rotate-2 md:order-none md:absolute md:bottom-[8%] md:left-[4%] md:mx-auto md:w-[38%] md:max-w-none md:snap-none md:-rotate-6",
                                                    "relative order-1 z-20 mx-0 w-[86%] max-w-[420px] shrink-0 snap-center md:order-none md:absolute md:left-[18%] md:top-[15%] md:mx-auto md:w-[64%] md:max-w-none md:snap-none",
                                                    "relative order-3 z-30 mx-0 w-[86%] max-w-[420px] shrink-0 snap-center rotate-2 md:order-none md:absolute md:right-[4%] md:top-[8%] md:mx-auto md:w-[42%] md:max-w-none md:snap-none md:rotate-3",
                                                ];

                                                return (
                                                    <button
                                                        key={image.src}
                                                        type="button"
                                                        onClick={() =>
                                                            openImage(image)
                                                        }
                                                        className={`project-image-tilt group overflow-hidden rounded-xl border-4 border-white/90 bg-white shadow-[0_28px_70px_rgba(0,0,0,0.4)] transition duration-500 hover:z-40 hover:-translate-y-2 hover:scale-[1.03] ${placements[index]}`}
                                                    >
                                                        <img
                                                            src={image.src}
                                                            alt={image.alt}
                                                            className="block h-auto w-full"
                                                        />

                                                        <div className="absolute inset-0 flex items-end justify-center bg-black/0 pb-5 text-white opacity-0 transition duration-300 group-hover:bg-black/20 group-hover:opacity-100">
                                                            <span className="rounded-full bg-black/70 px-3 py-1.5 text-[10px] tracking-wide backdrop-blur-sm">
                                                                View full-size image ↗
                                                            </span>
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                ) : project.number === "03" ? (

                                    /* =================================================
                                       PROJECT 03 — QUIN SALON SCREENSHOTS
                                    ================================================== */

                                    <div data-project-visual="true" className="relative min-h-[420px] overflow-hidden rounded-2xl border border-emerald-950 bg-[#082e2a] md:min-h-[560px]">
                                        <div
                                            aria-hidden="true"
                                            className="project-quin-motif pointer-events-none absolute inset-0 opacity-[0.3]"
                                            style={{
                                                backgroundImage:
                                                    'url("/projects/quin-salon/motif-pattern.svg")',
                                                backgroundSize: "420px 420px",
                                            }}
                                        />
                                        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-40 h-[32rem] w-[32rem] rounded-full border border-emerald-100/10" />
                                        <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-20 h-[23rem] w-[23rem] rounded-full border border-[#D5BD91]/15" />
                                        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-20 h-[28rem] w-[28rem] rounded-full bg-emerald-400/8 blur-3xl" />

                                        <div className="absolute left-7 top-6 z-10 hidden items-center gap-2 rounded-full border border-[#D5BD91]/30 bg-slate-950/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5EBDD] shadow-sm backdrop-blur-md md:inline-flex">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#D5BD91]" />
                                            Quin Salon · Rentals &amp; Makeup Services
                                        </div>
                                        <div className="absolute left-5 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-[#D5BD91]/30 bg-slate-950/65 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F5EBDD] shadow-sm backdrop-blur-md md:hidden">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#D5BD91]" />
                                            Swipe to explore · 3 screens
                                        </div>

                                        <div className="project-gallery-scroll relative flex min-h-[420px] snap-x snap-mandatory items-center gap-4 overflow-x-auto overscroll-x-contain px-5 pb-8 pt-14 touch-auto scroll-smooth md:block md:min-h-[560px] md:overflow-visible md:px-0 md:py-0">
                                            {project.images.map((image, index) => {
                                                const placements = [
                                                    "relative order-1 z-40 mx-0 w-[86%] max-w-[420px] shrink-0 snap-center -rotate-1 md:order-none md:absolute md:left-[5%] md:top-[20%] md:w-[60%] md:max-w-none md:snap-none md:-rotate-2",
                                                    "relative order-2 z-30 mx-0 w-[86%] max-w-[420px] shrink-0 snap-center rotate-1 md:order-none md:absolute md:right-[6%] md:top-[7%] md:w-[47%] md:max-w-none md:snap-none md:rotate-2",
                                                    "relative order-3 z-20 mx-0 w-[86%] max-w-[420px] shrink-0 snap-center -rotate-1 md:order-none md:absolute md:right-[5%] md:top-[56%] md:w-[30%] md:max-w-none md:snap-none md:rotate-1",
                                                ];

                                                return (
                                                    <button
                                                        key={image.src}
                                                        type="button"
                                                        onClick={() => openImage(image)}
                                                        className={"project-image-tilt group overflow-hidden rounded-xl border-4 border-white/90 bg-white shadow-[0_28px_70px_rgba(0,0,0,0.38)] transition duration-500 hover:z-40 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_35px_90px_rgba(0,0,0,0.48)] " + placements[index]}
                                                    >
                                                        <img
                                                            src={image.src}
                                                            alt={image.alt}
                                                            className="block h-auto w-full"
                                                        />

                                                        <div className="absolute inset-0 flex items-end justify-center bg-black/0 pb-5 text-white opacity-0 transition duration-300 group-hover:bg-black/20 group-hover:opacity-100">
                                                            <span className="rounded-full bg-black/70 px-3 py-1.5 text-[10px] tracking-wide backdrop-blur-sm">
                                                                View full-size image
                                                            </span>
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                ) : project.number === "04" ? (

                                    /* =================================================
                                       PROJECT 04 — DESA PANDANWANGI (VILLAGE PORTAL)
                                    ================================================== */

                                    <div data-project-visual="true" className="relative min-h-[420px] overflow-hidden rounded-2xl border border-[#14532d]/20 bg-[#f6f1e4] shadow-[0_25px_60px_rgba(20,83,45,0.08)] md:min-h-[560px]">
                                        <div
                                            aria-hidden="true"
                                            className="project-desa-motif pointer-events-none absolute inset-0 opacity-[0.55]"
                                            style={{
                                                backgroundImage:
                                                    'url("/projects/sistem-informasi-desa/motif-pattern.svg")',
                                                backgroundSize: "420px 420px",
                                            }}
                                        />
                                        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-36 h-[30rem] w-[30rem] rounded-full border border-[#14532d]/10" />
                                        <div aria-hidden="true" className="pointer-events-none absolute -right-6 -top-16 h-[20rem] w-[20rem] rounded-full border border-[#b45309]/15" />
                                        <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-24 h-[26rem] w-[26rem] rounded-full bg-[#d9c49a]/45 blur-3xl" />

                                        <div className="pointer-events-none absolute left-6 top-1/2 hidden -translate-y-1/2 text-[8rem] font-black uppercase tracking-tighter text-[#14532d]/[0.06] md:block xl:text-[11rem]">
                                            04
                                        </div>

                                        <div className="absolute left-7 top-6 z-10 hidden items-center gap-2 rounded-full border border-[#f5e7c4]/20 bg-[#102d20]/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f5e7c4] shadow-sm backdrop-blur-md md:inline-flex">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#b45309]" />
                                            Desa Pandanwangi · Portal &amp; Panel Admin
                                        </div>
                                        <div className="absolute left-5 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-[#f5e7c4]/20 bg-[#102d20]/70 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#f5e7c4] shadow-sm backdrop-blur-md md:hidden">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#b45309]" />
                                            Swipe to explore · 2 screens
                                        </div>

                                        <div className="project-gallery-scroll relative flex min-h-[420px] snap-x snap-mandatory items-center gap-4 overflow-x-auto overscroll-x-contain px-5 pb-8 pt-14 touch-auto scroll-smooth md:block md:min-h-[560px] md:overflow-visible md:px-0 md:py-0">
                                            {project.images.map((image, index) => {
                                                const placements = [
                                                    "relative order-1 z-20 mx-0 w-[86%] max-w-[420px] shrink-0 snap-center -rotate-1 md:order-none md:absolute md:left-[6%] md:top-[19%] md:w-[72%] md:max-w-none md:snap-none md:-rotate-1",
                                                    "relative order-2 z-30 mx-0 w-[86%] max-w-[420px] shrink-0 snap-center rotate-1 md:order-none md:absolute md:right-[5%] md:top-[8%] md:w-[38%] md:max-w-none md:snap-none md:rotate-2",
                                                ];

                                                return (
                                                    <button
                                                        key={image.src}
                                                        type="button"
                                                        onClick={() => openImage(image)}
                                                        className={`project-image-tilt group overflow-hidden rounded-xl border-[5px] border-white bg-white shadow-[0_28px_70px_rgba(20,83,45,0.28)] ring-1 ring-[#14532d]/10 transition duration-500 hover:z-40 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_35px_90px_rgba(20,83,45,0.34)] ${placements[index]}`}
                                                    >
                                                        <img
                                                            src={image.src}
                                                            alt={image.alt}
                                                            className="block h-auto w-full"
                                                        />

                                                        <div className="absolute inset-0 flex items-end justify-center bg-black/0 pb-5 text-white opacity-0 transition duration-300 group-hover:bg-black/20 group-hover:opacity-100">
                                                            <span className="rounded-full bg-black/70 px-3 py-1.5 text-[10px] tracking-wide backdrop-blur-sm">
                                                                View full-size image ↗
                                                            </span>
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        <div aria-hidden="true" className="pointer-events-none absolute bottom-6 right-7 hidden items-center gap-2 md:flex">
                                            <span className="h-[3px] w-10 rounded-full bg-[#14532d]/25" />
                                            <span className="h-[3px] w-6 rounded-full bg-[#b45309]/35" />
                                            <span className="h-[3px] w-3 rounded-full bg-[#14532d]/20" />
                                        </div>
                                    </div>

                                ) : project.number === "05" ? (

                                    /* PROJECT 05 — AURA SOCIAL EXPERIENCE */

                                    <div data-project-visual="true" className="relative min-h-[500px] overflow-hidden rounded-2xl border border-[#373832] bg-[#10110f] shadow-[0_28px_80px_rgba(0,0,0,0.35)] md:min-h-[660px]">
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-0 opacity-70"
                                            style={{
                                                backgroundImage:
                                                    "radial-gradient(circle at 50% 48%, rgba(8, 167, 160, 0.14), transparent 40%), radial-gradient(circle, rgba(241, 239, 220, 0.28) 1px, transparent 1.5px)",
                                                backgroundSize: "auto, 28px 28px",
                                            }}
                                        />
                                        <div aria-hidden="true" className="pointer-events-none absolute -left-28 -top-44 h-[34rem] w-[34rem] rounded-full border border-[#f1efdc]/10" />
                                        <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-28 h-[25rem] w-[25rem] rounded-full border border-[#f1efdc]/10" />
                                        <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 -right-20 h-[30rem] w-[30rem] rounded-full bg-[#08a7a0]/10 blur-3xl" />
                                        <div aria-hidden="true" className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 text-[10rem] font-black tracking-[-0.12em] text-[#f1efdc]/[0.05] md:block xl:text-[15rem]">
                                            aura
                                        </div>

                                        <div className="absolute left-6 top-5 z-10 hidden items-center gap-2 rounded-full border border-[#f1efdc]/15 bg-[#10110f]/75 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f1efdc] shadow-sm backdrop-blur-md md:inline-flex">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#08a7a0] shadow-[0_0_12px_rgba(8,167,160,0.65)]" />
                                            Aura · Community, in your rhythm
                                        </div>
                                        <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-[#f1efdc]/15 bg-[#10110f]/80 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#f1efdc] shadow-sm backdrop-blur-md md:hidden">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#08a7a0]" />
                                            Swipe to explore · 3 screens
                                        </div>

                                        <div className="project-aura-gallery project-gallery-scroll relative flex min-h-[500px] snap-x snap-mandatory items-center gap-4 overflow-x-auto overscroll-x-contain px-5 pb-8 pt-16 touch-auto scroll-smooth md:block md:min-h-[660px] md:overflow-visible md:px-0 md:py-0">
                                            {project.images.map((image, index) => {
                                                const placements = [
                                                    "relative order-1 z-10 mx-0 w-[76%] max-w-[270px] shrink-0 snap-center -rotate-2 md:order-none md:absolute md:left-[12%] md:top-[7%] md:w-[23%] md:max-w-none md:snap-none md:-rotate-3",
                                                    "relative order-2 z-30 mx-0 w-[76%] max-w-[270px] shrink-0 snap-center md:order-none md:absolute md:left-[38.5%] md:top-[11%] md:w-[23%] md:max-w-none md:snap-none md:rotate-1",
                                                    "relative order-3 z-20 mx-0 w-[76%] max-w-[270px] shrink-0 snap-center rotate-2 md:order-none md:absolute md:right-[12%] md:top-[7%] md:w-[23%] md:max-w-none md:snap-none md:rotate-3",
                                                ];

                                                return (
                                                    <button
                                                        key={image.src}
                                                        type="button"
                                                        onClick={() => openImage(image)}
                                                        className={`project-image-tilt group overflow-hidden rounded-[2.7rem] border-[5px] border-[#34352f] bg-[#090c0b] p-[3px] shadow-[0_30px_70px_rgba(0,0,0,0.55)] ring-1 ring-[#f1efdc]/10 transition duration-500 hover:z-40 hover:-translate-y-2 hover:scale-[1.025] hover:shadow-[0_34px_80px_rgba(8,167,160,0.18)] ${placements[index]}`}
                                                    >
                                                        <img
                                                            src={image.src}
                                                            alt={image.alt}
                                                            className="block h-auto w-full rounded-[2.25rem]"
                                                        />
                                                        <span className="absolute inset-x-4 bottom-5 rounded-full border border-white/10 bg-black/75 px-3 py-2 text-[10px] font-medium tracking-wide text-white/90 opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                                                            View full-size image ↗
                                                        </span>
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        <div aria-hidden="true" className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#f1efdc]/45 md:flex">
                                            <span>01 · Light</span>
                                            <span className="h-px w-7 bg-[#f1efdc]/20" />
                                            <span>02 · Feed</span>
                                            <span className="h-px w-7 bg-[#f1efdc]/20" />
                                            <span>03 · Dark</span>
                                        </div>
                                    </div>

                                ) : (

                                    /* =================================================
                                       OTHER PROJECT SCREENSHOTS
                                    ================================================== */

                                    <div data-project-visual="true" className="relative min-h-[420px] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 md:min-h-[520px]">

                                        {/* BACKGROUND */}
                                        <img
                                            src={project.background}
                                            alt=""
                                            className="absolute inset-0 h-full w-full object-cover"
                                        />

                                        {/* OVERLAY */}
                                        <div className="absolute inset-0 bg-white/50" />
                                        <div className="absolute left-7 top-6 z-10 hidden items-center gap-2 rounded-full border border-white/70 bg-white/75 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-800 shadow-sm backdrop-blur-md md:inline-flex">
                                            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                            Quin Salon · Rentals &amp; Bookings
                                        </div>

                                        <div className="absolute left-5 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-800 shadow-sm backdrop-blur-md md:hidden">
                                            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                            Swipe to explore · 2 screens
                                        </div>

                                        {/* DESKTOP SCREENSHOTS */}
                                        <div className="relative flex min-h-[420px] items-center justify-center px-3 pb-8 pt-14 md:min-h-[520px] md:px-16 md:py-12">
                                            <div className="project-gallery-scroll relative flex w-full max-w-5xl snap-x snap-mandatory items-center gap-4 overflow-x-auto overscroll-x-contain px-2 touch-auto scroll-smooth md:block md:overflow-visible md:px-0">

                                                {/* LEFT SCREENSHOT */}
                                                <button
                                                    type="button"
                                                    onClick={() => openImage(project.images[0])}
                                                    className="project-image-tilt group relative order-1 z-10 block w-[86%] max-w-[420px] shrink-0 snap-center overflow-hidden rounded-2xl border-4 border-white/90 bg-white shadow-[0_25px_70px_rgba(0,0,0,0.25)] transition duration-500 hover:z-40 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_35px_90px_rgba(0,0,0,0.35)] md:order-none md:w-[65%] md:max-w-none md:snap-none"
                                                >
                                                    <img
                                                        src={project.images[0].src}
                                                        alt={project.images[0].alt}
                                                        className="block h-auto w-full"
                                                    />

                                                    <div className="absolute inset-0 flex items-end justify-center bg-black/0 pb-5 text-white opacity-0 transition duration-300 group-hover:bg-black/20 group-hover:opacity-100">
                                                        <span className="rounded-full bg-black/70 px-3 py-1.5 text-[10px] tracking-wide backdrop-blur-sm">
                                                            View full-size image ↗
                                                        </span>
                                                    </div>
                                                </button>

                                                {/* RIGHT SCREENSHOT */}
                                                <button
                                                    type="button"
                                                    onClick={() => openImage(project.images[1])}
                                                    className="project-image-tilt group relative order-2 z-20 mt-0 ml-0 block w-[86%] max-w-[420px] shrink-0 snap-center overflow-hidden rounded-2xl border-4 border-white/90 bg-white shadow-[0_25px_70px_rgba(0,0,0,0.25)] transition duration-500 hover:z-40 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_35px_90px_rgba(0,0,0,0.35)] md:order-none md:ml-auto md:-mt-[25%] md:w-[60%] md:max-w-none md:snap-none"
                                                >
                                                    <img
                                                        src={project.images[1].src}
                                                        alt={project.images[1].alt}
                                                        className="block h-auto w-full"
                                                    />

                                                    <div className="absolute inset-0 flex items-end justify-center bg-black/0 pb-5 text-white opacity-0 transition duration-300 group-hover:bg-black/20 group-hover:opacity-100">
                                                        <span className="rounded-full bg-black/70 px-3 py-1.5 text-[10px] tracking-wide backdrop-blur-sm">
                                                            View full-size image ↗
                                                        </span>
                                                    </div>
                                                </button>

                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* =====================================================
                                    PROJECT INFO
                                ====================================================== */}

                                <div className="mt-7 flex flex-col gap-6 md:mt-8 md:flex-row md:items-start md:justify-between">

                                    {/* TITLE + DESCRIPTION + TAGS */}
                                    <div className="max-w-3xl">

                                        <h3 aria-label={project.title} className="text-3xl font-medium tracking-tight text-neutral-950 md:text-4xl">
                                            <InteractiveLetters text={project.title} />
                                        </h3>

                                        <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-500 md:text-base">
                                            {project.description}
                                        </p>

                                        {/* TAGS */}
                                        <div className="mt-6 flex flex-wrap gap-2">
                                            {project.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="rounded-full border border-neutral-300 px-3 py-1.5 text-[11px] text-neutral-600"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* =================================================
                                        GITHUB LINKS
                                    ================================================== */}

                                    {project.github && project.showGithub !== false ? (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            className="group/link hidden shrink-0 items-center gap-3 border-b border-neutral-400 pb-2 text-sm text-neutral-900 transition hover:border-neutral-950 md:inline-flex"
                                        >
                                            <span>
                                                View on GitHub
                                            </span>

                                            <span className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1">
                                                ↗
                                            </span>
                                        </a>

                                    ) : null}

                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================================
                FULLSCREEN IMAGE MODAL
            ============================================================ */}

            {selectedImage && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={selectedImage.alt}
                    data-state={isModalClosing ? "closing" : "open"}
                    className="project-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-sm"
                    onClick={closeImage}
                    onAnimationEnd={(event) => {
                        if (
                            event.target === event.currentTarget &&
                            event.animationName === "project-modal-fade-out"
                        ) {
                            setSelectedImage(null);
                            setIsModalClosing(false);
                        }
                    }}
                >

                    {/* CLOSE BUTTON */}
                    <button
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation();
                            closeImage();
                        }}
                        className="project-modal-close absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl font-light text-white transition hover:rotate-90 hover:bg-white/20"
                        aria-label="Close image viewer"
                    >
                        ×
                    </button>

                    {/* IMAGE */}
                    <div
                        className="relative flex max-h-[90vh] max-w-[95vw] items-center justify-center"
                        onClick={(event) =>
                            event.stopPropagation()
                        }
                    >
                        <img
                            src={selectedImage.src}
                            alt={selectedImage.alt}
                            className="project-modal-image max-h-[90vh] max-w-[95vw] rounded-lg object-contain shadow-2xl"
                        />
                    </div>
                </div>
            )}
        </>
    );
}

export default Projects;
