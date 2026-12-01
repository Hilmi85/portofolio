const experiences = [
    {
        role: "Packing and Service Division",
        company: "PT Energy Station Indonesia — Pasuruan City",
        period: "Jun 2020 — Jun 2021",
        description:
            "Worked in the packing and service division of a catering services company, preparing orders and supporting corporate events, weddings, meetings, and graduation ceremonies.",
    },
    {
        role: "Technical Support",
        company: "IT Support (Project Based) — Dili, Timor-Leste",
        period: "Feb 2024 — Mar 2024",
        description:
            "Implemented a point-of-sale cashier system in Dili during a one-week assignment. Installed and configured devices and applications, then trained employees to use the system.",
    },
    {
        role: "Admin",
        company: "YezzTopUp Game — Jombang",
        period: "Mar 2025 — Apr 2025",
        description:
            "Handled customer service and transaction issues, monitored website stability and security, and coordinated with developers to maintain service quality and smooth operations.",
    },
    {
        role: "Production Staff",
        company: "CV Sumber Wangi Kimia — Jombang",
        period: "May 2026 — Nov 2026",
        description:
            "Produced and packaged liquid products, including laundry detergent, dishwashing soap, and vehicle wash soap. Also handled chemical packaging and supported other production operations.",
    },
];

function Experience() {
    return (
        <section
            id="experience"
            className="scroll-reveal border-b border-neutral-200 px-5 py-20 md:px-10 md:py-28"
        >
            <div className="mx-auto max-w-7xl">

                {/* SECTION HEADER */}
                <div className="mb-16 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
                            Career
                        </p>

                        <h2 className="text-4xl font-medium tracking-tight text-neutral-950 md:text-6xl">
                            Experience
                        </h2>
                    </div>

                    <p className="max-w-md text-sm leading-6 text-neutral-500 md:text-right">
                        Professional experience and the work I have contributed
                        to throughout my development journey.
                    </p>
                </div>

                {/* EXPERIENCE LIST */}
                <div className="border-t border-neutral-200">
                    {experiences.map((experience, index) => (
                        <article
                            key={`${experience.company}-${experience.period}`}
                            className="scroll-reveal grid gap-8 border-b border-neutral-200 py-10 transition duration-300 hover:translate-x-1 hover:bg-neutral-50 md:grid-cols-[120px_1fr_180px] md:gap-12 md:px-4"
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            {/* NUMBER */}
                            <div className="text-xs text-neutral-400">
                                {String(index + 1).padStart(2, "0")}
                            </div>

                            {/* MAIN CONTENT */}
                            <div>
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
                            <div className="text-xs text-neutral-400 md:text-right">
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
