import { useEffect, useState } from "react";

const projects = [
    {
        number: "01",
        category: "FINANCE & OPERATIONS",
        title: "Finance & Operations Management System",
        description:
            "A role-based platform for managing organizational finances and operations. It brings budgeting, transactions, accounting journals, project requests, payables and receivables, payroll, loans, and income reporting into one workflow for administrators and staff.",
        year: "2025",
        tags: ["Laravel 12", "PHP", "MySQL", "Excel Export"],
        images: [
            {
                src: "/projects/ta/misi.png",
                alt: "Mission screen",
            },
            {
                src: "/projects/ta/leaderboard.png",
                alt: "Leaderboard screen",
            },
            {
                src: "/projects/ta/login.png",
                alt: "Login screen",
            },
        ],
        background: "/projects/ta/tult.jpg",
        github: "https://github.com/Hilmi85/app-finance",
    },

    {
        number: "02",
        category: "HR MANAGEMENT SYSTEM",
        title: "Human Resource Management System",
        description:
            "A role-based HR platform for managing employee records, departments, and roles alongside attendance, payroll, leave requests, and staff tasks. HR can review workforce activity and approve or reject leave requests from one central workspace.",
        year: "2025",
        tags: ["Laravel 12", "PHP", "Blade", "Tailwind CSS", "Alpine.js"],
        images: [
            {
                src: "/projects/telkom/pakta.png",
                alt: "MyIntegrity Pakta Integritas page",
            },
            {
                src: "/projects/telkom/home.png",
                alt: "MyIntegrity home page",
            },
        ],
        background: "/projects/telkom/building.png",
        github: "https://github.com/Hilmi85/humanresourcesapp",
    },

    {
        number: "03",
        category: "BUSINESS RENTAL PLATFORM",
        title: "Quin Salon Rental & Booking System",
        description:
            "A web platform that makes it easier to browse and rent traditional or carnival outfits, accessories, and makeup services. Customers can build a cart, schedule appointments, and check out, while admins manage inventory, bundles, bookings, orders, payments, and reports.",
        year: "2026",
        tags: ["Laravel", "MySQL", "JavaScript", "Vite", "Midtrans"],
        images: [
            {
                src: "/projects/studyit/manage.png",
                alt: "StudyIT bootcamp management page",
            },
            {
                src: "/projects/studyit/edit.png",
                alt: "StudyIT bootcamp editor page",
            },
        ],
        background: "/projects/studyit/bg-blue.jpg",
        github: "https://github.com/Hilmi85/prototype-persewaan",
    },
];

function Projects() {
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setSelectedImage(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <>
            <section
                id="projects"
                className="border-t border-neutral-200 bg-[#f7f7f5] px-5 py-20 md:px-10 md:py-28"
            >
                <div className="mx-auto max-w-7xl">

                    {/* SECTION HEADER */}
                    <div className="mb-16 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
                                Selected Work
                            </p>

                            <h2 className="text-4xl font-medium tracking-tight text-neutral-950 md:text-6xl">
                                Projects
                            </h2>
                        </div>

                        <p className="max-w-md text-sm leading-6 text-neutral-500 md:text-right">
                            A selection of projects that reflect my approach to
                            building practical, maintainable, and purposeful
                            software.
                        </p>
                    </div>

                    {/* PROJECT LIST */}
                    <div className="space-y-24 md:space-y-32">
                        {projects.map((project) => (
                            <article key={project.number}>

                                {/* PROJECT META */}
                                <div className="mb-6 flex items-center justify-between gap-4 text-xs uppercase tracking-[0.12em]">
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
                                       PROJECT 01 — MOBILE APP
                                    ================================================== */

                                    <div className="relative min-h-[420px] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 md:min-h-[520px]">

                                        {/* BACKGROUND */}
                                        <img
                                            src={project.background}
                                            alt=""
                                            className="absolute inset-0 h-full w-full object-cover"
                                        />

                                        {/* OVERLAY */}
                                        <div className="absolute inset-0 bg-white/50" />

                                        {/* MOBILE SCREENSHOTS */}
                                        <div className="relative flex min-h-[420px] items-center justify-center px-6 py-10 md:min-h-[520px] md:px-12">
                                            <div className="relative flex w-full max-w-4xl items-center justify-center">

                                                {/* LEFT — MISSION */}
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedImage(
                                                            project.images[0]
                                                        )
                                                    }
                                                    className="group relative z-10 -mr-6 w-[28%] max-w-[210px] -rotate-6 overflow-hidden rounded-2xl bg-white shadow-[0_25px_60px_rgba(0,0,0,0.25)] transition duration-500 hover:z-40 hover:-translate-y-3 hover:scale-[1.03] hover:shadow-[0_35px_80px_rgba(0,0,0,0.35)] md:-mr-10"
                                                >
                                                    <img
                                                        src={project.images[0].src}
                                                        alt={project.images[0].alt}
                                                        className="block h-auto w-full"
                                                    />

                                                    <div className="absolute inset-0 flex items-end justify-center bg-black/0 pb-5 text-white opacity-0 transition duration-300 group-hover:bg-black/25 group-hover:opacity-100">
                                                        <span className="rounded-full bg-black/70 px-3 py-1.5 text-[10px] tracking-wide backdrop-blur-sm">
                                                            View fullscreen ↗
                                                        </span>
                                                    </div>
                                                </button>

                                                {/* CENTER — LEADERBOARD */}
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedImage(
                                                            project.images[1]
                                                        )
                                                    }
                                                    className="group relative z-30 w-[32%] max-w-[240px] overflow-hidden rounded-2xl bg-white shadow-[0_30px_70px_rgba(0,0,0,0.3)] transition duration-500 hover:z-40 hover:-translate-y-4 hover:scale-[1.04] hover:shadow-[0_40px_90px_rgba(0,0,0,0.4)]"
                                                >
                                                    <img
                                                        src={project.images[1].src}
                                                        alt={project.images[1].alt}
                                                        className="block h-auto w-full"
                                                    />

                                                    <div className="absolute inset-0 flex items-end justify-center bg-black/0 pb-5 text-white opacity-0 transition duration-300 group-hover:bg-black/25 group-hover:opacity-100">
                                                        <span className="rounded-full bg-black/70 px-3 py-1.5 text-[10px] tracking-wide backdrop-blur-sm">
                                                            View fullscreen ↗
                                                        </span>
                                                    </div>
                                                </button>

                                                {/* RIGHT — LOGIN */}
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedImage(
                                                            project.images[2]
                                                        )
                                                    }
                                                    className="group relative z-20 -ml-6 w-[28%] max-w-[210px] rotate-6 overflow-hidden rounded-2xl bg-white shadow-[0_25px_60px_rgba(0,0,0,0.25)] transition duration-500 hover:z-40 hover:-translate-y-3 hover:scale-[1.03] hover:shadow-[0_35px_80px_rgba(0,0,0,0.35)] md:-ml-10"
                                                >
                                                    <img
                                                        src={project.images[2].src}
                                                        alt={project.images[2].alt}
                                                        className="block h-auto w-full"
                                                    />

                                                    <div className="absolute inset-0 flex items-end justify-center bg-black/0 pb-5 text-white opacity-0 transition duration-300 group-hover:bg-black/25 group-hover:opacity-100">
                                                        <span className="rounded-full bg-black/70 px-3 py-1.5 text-[10px] tracking-wide backdrop-blur-sm">
                                                            View fullscreen ↗
                                                        </span>
                                                    </div>
                                                </button>

                                            </div>
                                        </div>
                                    </div>

                                ) : (

                                    /* =================================================
                                       PROJECT 02 & 03 — DESKTOP WEB APP
                                    ================================================== */

                                    <div className="relative min-h-[420px] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 md:min-h-[520px]">

                                        {/* BACKGROUND */}
                                        <img
                                            src={project.background}
                                            alt=""
                                            className="absolute inset-0 h-full w-full object-cover"
                                        />

                                        {/* OVERLAY */}
                                        <div className="absolute inset-0 bg-white/50" />

                                        {/* DESKTOP SCREENSHOTS */}
                                        <div className="relative flex min-h-[420px] items-center justify-center px-6 py-12 md:min-h-[520px] md:px-16">
                                            <div className="relative w-full max-w-5xl">

                                                {/* LEFT SCREENSHOT */}
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedImage(
                                                            project.images[0]
                                                        )
                                                    }
                                                    className="group relative z-10 block w-[72%] overflow-hidden rounded-xl bg-white shadow-[0_25px_70px_rgba(0,0,0,0.25)] transition duration-500 hover:z-40 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_35px_90px_rgba(0,0,0,0.35)] md:w-[65%]"
                                                >
                                                    <img
                                                        src={project.images[0].src}
                                                        alt={project.images[0].alt}
                                                        className="block h-auto w-full"
                                                    />

                                                    <div className="absolute inset-0 flex items-end justify-center bg-black/0 pb-5 text-white opacity-0 transition duration-300 group-hover:bg-black/20 group-hover:opacity-100">
                                                        <span className="rounded-full bg-black/70 px-3 py-1.5 text-[10px] tracking-wide backdrop-blur-sm">
                                                            View fullscreen ↗
                                                        </span>
                                                    </div>
                                                </button>

                                                {/* RIGHT SCREENSHOT */}
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedImage(
                                                            project.images[1]
                                                        )
                                                    }
                                                    className="group relative z-20 ml-auto -mt-[25%] block w-[68%] overflow-hidden rounded-xl bg-white shadow-[0_25px_70px_rgba(0,0,0,0.25)] transition duration-500 hover:z-40 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_35px_90px_rgba(0,0,0,0.35)] md:w-[60%]"
                                                >
                                                    <img
                                                        src={project.images[1].src}
                                                        alt={project.images[1].alt}
                                                        className="block h-auto w-full"
                                                    />

                                                    <div className="absolute inset-0 flex items-end justify-center bg-black/0 pb-5 text-white opacity-0 transition duration-300 group-hover:bg-black/20 group-hover:opacity-100">
                                                        <span className="rounded-full bg-black/70 px-3 py-1.5 text-[10px] tracking-wide backdrop-blur-sm">
                                                            View fullscreen ↗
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

                                        <h3 className="text-3xl font-medium tracking-tight text-neutral-950 md:text-4xl">
                                            {project.title}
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

                                    {project.github ? (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            className="group/link inline-flex shrink-0 items-center gap-3 border-b border-neutral-400 pb-2 text-sm text-neutral-900 transition hover:border-neutral-950"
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
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6 backdrop-blur-sm"
                    onClick={() => setSelectedImage(null)}
                >

                    {/* CLOSE BUTTON */}
                    <button
                        type="button"
                        onClick={() => setSelectedImage(null)}
                        className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl font-light text-white transition hover:bg-white/20"
                        aria-label="Close fullscreen"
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
                            className="max-h-[90vh] max-w-[95vw] rounded-lg object-contain shadow-2xl"
                        />
                    </div>
                </div>
            )}
        </>
    );
}

export default Projects;
