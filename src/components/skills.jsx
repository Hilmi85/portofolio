import { useState } from "react";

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
      "Midtrans Payment Integration",
      "Excel Reporting",
    ],
  },
  {
    category: "IT Support",
    items: [
      "POS System Implementation",
      "Device and Application Configuration",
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
      "Catering and Event Support",
      "Product Manufacturing and Packaging",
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
  const [activeCategory, setActiveCategory] = useState("All");
  const [hasFilteredSkills, setHasFilteredSkills] = useState(false);
  const visibleSkills = activeCategory === "All"
    ? skills
    : skills.filter((skill) => skill.category === activeCategory);
  const categories = ["All", ...skills.map((skill) => skill.category)];

  return (
    <section
      id="skills"
      className="scroll-reveal border-b border-neutral-200 px-5 py-20 md:px-10 md:py-28"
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

        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter skill categories"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            const itemCount = category === "All"
              ? skills.reduce((total, skill) => total + skill.items.length, 0)
              : skills.find((skill) => skill.category === category).items.length;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setHasFilteredSkills(true);
                }}
                className={`inline-flex items-center gap-3 rounded-full border px-4 py-2.5 text-xs transition duration-300 hover:-translate-y-0.5 ${
                  isActive
                    ? "border-neutral-900 bg-neutral-900 text-white shadow-lg shadow-neutral-900/10"
                    : "border-neutral-300 bg-white/70 text-neutral-600 hover:border-neutral-500 hover:bg-white"
                }`}
              >
                {category === "All" ? "All skills" : category}
                <span className={isActive ? "font-mono text-[10px] text-white/65" : "font-mono text-[10px] text-neutral-400"}>
                  {String(itemCount).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* SKILLS LIST */}
        <div className="border-t border-neutral-200">
          {visibleSkills.map((skill, index) => (
            <div
              key={skill.category}
              className={`${hasFilteredSkills ? "skill-filter-enter" : "scroll-reveal"} grid gap-5 border-b border-neutral-200 py-8 md:grid-cols-[180px_1fr] md:gap-12`}
              style={{ animationDelay: `${index * 80}ms` }}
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
                    className="rounded-full border border-neutral-300 px-4 py-2 text-xs text-neutral-700 transition duration-200 hover:-translate-y-0.5 hover:border-neutral-500 hover:bg-neutral-50 hover:shadow-sm"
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
