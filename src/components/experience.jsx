const experiences = [
    {
        role: "IT Dept Intern — Kerja Praktik",
        company:
            "Center of Excellence for Technological Society (CAATIS) — Telkom University",
        period: "Jun 2025 — Jul 2025",
        description:
            "Completed a practical work program as part of the IT Department, contributing to a team-based software development project and gaining hands-on experience in web application development and API integration.",
        tags: ["REST APIs", "Laravel", "PHP", "JavaScript", "CSS", "Flutter", "Dart"],
    },
    {
        role: "Project Intern",
        company: "Telkom Indonesia",
        period: "Jul 2025 — Aug 2025",
        description:
            "Re-engineered an existing application by migrating its architecture from Yii to a Laravel-based monolithic application, contributing to feature development and improving system maintainability.",
        tags: ["PHP", "Laravel", "JavaScript", "CSS", "Monolithic Architecture"],
    },
    {
        role: "IT Dept Intern — MBKM",
        company:
            "Center of Excellence for Technological Society (CAATIS) — Telkom University",
        period: "Aug 2025 — Jan 2026",
        description:
            "Participated in a six-month MBKM program within the IT Department, developing a gamification-based mobile application for the final thesis project using Flutter and Clean Architecture.",
        tags: ["Flutter", "Dart", "Clean Architecture", "REST APIs"],
    },
];

function Experience() {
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
                            className="grid gap-8 border-b border-neutral-200 py-10 transition-colors duration-300 hover:bg-neutral-50 md:grid-cols-[120px_1fr_180px] md:gap-12 md:px-4"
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