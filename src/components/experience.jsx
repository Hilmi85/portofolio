import { useEffect, useRef } from "react";

const experiences = [
    {
        role: "Packing and Service Staff",
        company: "PT Energy Station Indonesia — Pasuruan, Indonesia",
        period: "June 2020 — June 2021",
        description:
            "Prepared orders and supported catering services for corporate events, weddings, meetings, and graduation ceremonies as part of the packing and service team.",
    },
    {
        role: "Technical Support (Project-Based)",
        company: "Dili, Timor-Leste",
        period: "February 2024 — March 2024",
        description:
            "Implemented a point-of-sale (POS) system during a one-week assignment in Dili. Configured the devices and applications, then trained employees to use the system.",
    },
    {
        role: "Administrator",
        company: "YezzTopUp Game — Jombang, Indonesia",
        period: "March 2025 — April 2025",
        description:
            "Resolved customer service and transaction issues, monitored website stability and security, and worked with developers to maintain service quality and smooth operations.",
    },
    {
        role: "Web Developer Intern",
        company: "PT Vipayment Digital Solution",
        period: "May 2025 — June 2025",
        description:
            "Developed a finance management website as an internship assignment, turning day-to-day financial operations into clear, organized digital workflows. Built features for budgeting, transactions, accounting records, and reporting for administrators and staff. Strengthened my full-stack development and problem-solving skills while creating software for practical business needs.",
    },
    {
        role: "Production Staff",
        company: "CV Sumber Wangi Kimia — Jombang, Indonesia",
        period: "May 2026 — November 2026",
        description:
            "Produced and packaged liquid products such as laundry detergent, dishwashing liquid, and car wash soap. The role also involved packaging other chemicals and supporting daily production operations.",
    },
];

function Experience() {
    const experienceRef = useRef(null);

    useEffect(() => {
        const timeline = experienceRef.current;
        const rows = timeline?.querySelectorAll(".experience-row");
        if (!timeline || !rows?.length) return;
        const revealItems = [timeline, ...rows];

        if (!("IntersectionObserver" in window)) {
            revealItems.forEach((item) => item.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
        );

        revealItems.forEach((item) => observer.observe(item));
        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="experience"
            className="border-b border-neutral-200 px-5 py-20 md:px-10 md:py-28"
        >
            <div className="mx-auto max-w-7xl">

                {/* SECTION HEADER */}
                <div className="mb-16 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
                            Career
                        </p>

                        <h2 className="text-reveal text-4xl font-medium tracking-tight text-neutral-950 md:text-6xl">
                            Experience
                        </h2>
                    </div>

                    <p className="max-w-md text-sm leading-6 text-neutral-500 md:text-right">
                        Experience across web development, IT support, customer
                        service, catering, and production operations.
                    </p>
                </div>

                {/* EXPERIENCE LIST */}
                <div ref={experienceRef} className="experience-timeline border-t border-neutral-200">
                    {experiences.map((experience, index) => (
                        <article
                            key={`${experience.company}-${experience.period}`}
                            className="experience-row grid grid-cols-[36px_1fr] gap-5 border-b border-neutral-200 py-9 md:grid-cols-[120px_1fr_180px] md:gap-12 md:px-4"
                            style={{ "--row-delay": `${index * 90}ms` }}
                        >
                            {/* NUMBER */}
                            <div className="experience-row__marker text-xs text-neutral-400">
                                {String(index + 1).padStart(2, "0")}
                            </div>

                            {/* MAIN CONTENT */}
                            <div className="experience-row__content">
                                <h3 className="text-2xl font-medium tracking-[-0.03em] text-neutral-950 md:text-3xl">
                                    {experience.role}
                                </h3>

                                <h4 className="mt-2 text-sm text-neutral-500">
                                    {experience.company}
                                </h4>

                                <p className="mt-5 max-w-2xl text-sm leading-7 text-neutral-500">
                                    {experience.description}
                                </p>

                                {/* TECHNOLOGIES */}
                                {experience.tags?.length > 0 && (
                                    <div className="mt-6 flex flex-wrap gap-2">
                                        {experience.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-full border border-neutral-300 px-3 py-1.5 text-[11px] text-neutral-600"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* PERIOD */}
                            <div className="experience-row__period text-xs text-neutral-400 md:text-right">
                                {experience.period}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;
