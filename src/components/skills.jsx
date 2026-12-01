const skills = [
  {
    category: "Web Development",
    items: [
      "Laravel",
      "PHP",
      "JavaScript",
      "Blade",
      "Tailwind CSS",
      "Alpine.js",
      "Vite",
    ],
  },
  {
    category: "Data & Integrations",
    items: [
      "MySQL",
      "Midtrans Payments",
      "Excel Reporting",
    ],
  },
  {
    category: "IT Support",
    items: [
      "POS System Implementation",
      "Device & Application Setup",
      "User Training",
    ],
  },
  {
    category: "Customer Service",
    items: [
      "Customer Support",
      "Transaction Troubleshooting",
      "Website Monitoring",
      "Developer Coordination",
    ],
  },
  {
    category: "Operations",
    items: [
      "Order Preparation",
      "Catering & Event Support",
      "Product Production & Packaging",
    ],
  },
  {
    category: "Work Style",
    items: [
      "Independent Work",
      "Team Collaboration",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-neutral-200 px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* SECTION HEADER */}
        <div className="mb-16 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
              Expertise
            </p>

            <h2 className="text-4xl font-medium tracking-tight text-neutral-950 md:text-6xl">
              Skills
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-neutral-500 md:text-right">
            Technical tools and practical capabilities developed through
            software projects, IT support, customer service, and operations.
          </p>
        </div>

        {/* SKILLS LIST */}
        <div className="border-t border-neutral-200">
          {skills.map((skill) => (
            <div
              key={skill.category}
              className="grid gap-5 border-b border-neutral-200 py-8 md:grid-cols-[180px_1fr] md:gap-12"
            >
              {/* CATEGORY */}
              <span className="text-xs uppercase tracking-[0.12em] text-neutral-400">
                {skill.category}
              </span>

              {/* SKILL PILLS */}
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-neutral-300 px-4 py-2 text-xs text-neutral-700 transition-colors duration-200 hover:border-neutral-500 hover:bg-neutral-50"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
