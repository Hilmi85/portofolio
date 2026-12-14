import { useEffect, useRef } from "react";

const skills = [
  {
    category: "Web Development",
    items: [
      "Laravel",
      "PHP",
      "REST API",
      "JWT Authentication",
      "JavaScript",
      "React",
      "Blade",
      "Tailwind CSS",
      "Alpine.js",
      "Vite",
    ],
  },
  {
    category: "Data & Integrations",
    items: ["MySQL", "Midtrans Payment Integration", "Excel Reporting"],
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
    items: ["Independent Work", "Team Collaboration"],
  },
];

const skillVisuals = {
  Laravel: { icon: "laravel", color: "#f05340" },
  PHP: { icon: "php", color: "#777bb4" },
  "REST API": { icon: "api", color: "#45c3b1" },
  "JWT Authentication": { icon: "jwt", color: "#e04b57" },
  JavaScript: { icon: "javascript", color: "#f0d63d" },
  React: { icon: "react", color: "#61dafb" },
  Blade: { icon: "blade", color: "#f05340" },
  "Tailwind CSS": { icon: "tailwind", color: "#38bdf8" },
  "Alpine.js": { icon: "alpine", color: "#77c1d2" },
  Vite: { icon: "vite", color: "#8b83ff" },
  MySQL: { icon: "mysql", color: "#1685a4" },
  "Midtrans Payment Integration": { icon: "payment", color: "#2d78d2" },
  "Excel Reporting": { icon: "excel", color: "#21a366" },
  "POS System Implementation": { icon: "pos", color: "#42b8a5" },
  "Device and Application Configuration": { icon: "devices", color: "#8295a7" },
  "User Training": { icon: "training", color: "#55bba9" },
  "Customer Support": { icon: "support", color: "#55bba9" },
  "Transaction Troubleshooting": { icon: "troubleshoot", color: "#e3ae52" },
  "Website Monitoring": { icon: "monitor", color: "#61a8bd" },
  "Developer Coordination": { icon: "coordination", color: "#9a8bf4" },
  "Order Preparation": { icon: "package", color: "#d5a65d" },
  "Catering and Event Support": { icon: "catering", color: "#d88b73" },
  "Product Manufacturing and Packaging": { icon: "manufacturing", color: "#76a878" },
  "Independent Work": { icon: "independent", color: "#b6a06f" },
  "Team Collaboration": { icon: "team", color: "#6baea5" },
};

const skillIconMarkup = {
  laravel: (
    <g fill="currentColor" fillRule="nonzero" transform="translate(4 4) scale(.75)">
      <path d="M4.3 8.85l9.14-2.19c-.507-.718-2.806-3.977-3.028-4.287-.25-.35.006-.512.412-.58.406-.07 3.902-.657 4.202-.7.252-.037.46-.118.808.205C15.514.536 14.758 0 13.878 0H2.122C1.086 0 .225.74.038 1.722L4.3 8.85z" />
      <path d="M15.157 1.917c-.137.03-3.178.58-3.365.605-.187.025-.125.13-.05.238l2.676 3.67L16 6.04V2.617c-.22-.28-.38-.485-.418-.54-.17-.23-.288-.192-.425-.16M16 10.087c-.778-1.065-1.625-2.225-1.706-2.34-.11-.16-.17-.19-.432-.106l-8.91 2.32s2.735 4.732 2.945 5.035c.21.304.338.28.502.21.126-.054 5.202-1.77 7.6-2.583v-2.535zM16 8.52V7.18l-.834.223L16 8.52M10.53 16h3.348c1.117 0 2.032-.863 2.115-1.958-1.71.618-3.924 1.41-5.464 1.958M3.698 10.288c-.994.26-2.423.634-3.698.964v2.626C0 15.05.95 16 2.122 16h4.8c-.628-1.026-2.337-4.105-3.224-5.712M2.95 8.908L0 3.816v6.07l2.887-.69c.235-.055.18-.085.063-.288M15.095 7.305L16 7.06v.42l-.62.207-.285-.382z" />
    </g>
  ),
  php: (
    <>
      <ellipse cx="12" cy="12" rx="10" ry="6.4" fill="currentColor" />
      <text x="12" y="14" textAnchor="middle" fill="#ffffff" fontSize="6.4" fontWeight="800" fontFamily="Arial, sans-serif">php</text>
    </>
  ),
  api: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 5-5 7 5 7M16 5l5 7-5 7M14 4l-4 16" />
    </g>
  ),
  jwt: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M12 3 20 6v5.4c0 4.6-3.1 7.8-8 9.6-4.9-1.8-8-5-8-9.6V6z" />
      <path d="M8 10h8M8 13h6" strokeLinecap="round" />
    </g>
  ),
  javascript: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor" />
      <text x="17.8" y="18" textAnchor="end" fill="var(--skill-mark-ink)" fontSize="8" fontWeight="800" fontFamily="Arial, sans-serif">JS</text>
    </>
  ),
  react: (
    <g fill="none" stroke="currentColor" strokeWidth="1.4">
      <ellipse cx="12" cy="12" rx="10" ry="3.9" />
      <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </g>
  ),
  blade: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 17c5.8-1 9.5-4.6 13.7-10.2.8 5.5-.4 10-4 12.4-2.9 1.9-6.4.8-9.7-2.2Z" />
      <path d="M7 16c2-2.2 4.5-4.4 8.1-6.5" />
    </g>
  ),
  tailwind: (
    <path fill="currentColor" d="M3 9.2c1.4-3.2 3.7-4.8 7-4.8 5 0 5.7 7.2 10.6 7.2 2.3 0 4.1-1.1 5.4-3.4-1.4 3.2-3.7 4.8-7 4.8-5 0-5.7-7.2-10.6-7.2-2.3 0-4.1 1.1-5.4 3.4Zm-1 6.4c1.4-3.2 3.7-4.8 7-4.8 5 0 5.7 7.2 10.6 7.2 2.3 0 4.1-1.1 5.4-3.4-1.4 3.2-3.7 4.8-7 4.8-5 0-5.7-7.2-10.6-7.2-2.3 0-4.1 1.1-5.4 3.4Z" />
  ),
  alpine: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3.5 18 7-12 5.2 8.5 2.1-3.5 2.7 4.5" />
      <path d="M7.2 18h13.3" />
    </g>
  ),
  vite: (
    <>
      <path fill="#7567ef" d="m12 2 9.3 3.4-5.8 16.2-5.3-2.2L12 2Z" />
      <path fill="#ffd43b" d="m12 2-8.8 3.2 2.1 6.1 5.3-2.7-2.3 8.8 4.8-5.6 1-6.8L12 2Z" />
    </>
  ),
  mysql: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 17c4.3.3 6.8-1.5 8.8-5.7 1.5-3.2 3.3-4.7 6.8-4.3-1.1 1.5-1.3 2.7-.7 3.8.7 1.4 2.4 2.1 2.5 3.5.1 1.4-1 2.8-3.2 3.8" />
      <path d="M5 17c1.1 1.5 2.8 2.1 5.1 1.7M17.3 7.1c.2 1.4 1 2.3 2.4 2.8M12.7 11.1c.6 1.5 1.8 2.3 3.6 2.4" />
    </g>
  ),
  payment: (
    <g>
      <rect x="4" y="9" width="4" height="10" rx="1" fill="#78c7ef" />
      <rect x="10" y="4" width="4" height="15" rx="1" fill="#2584c5" />
      <rect x="16" y="7" width="4" height="12" rx="1" fill="#12b8d2" />
    </g>
  ),
  excel: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7z" />
      <path d="M3 6.5 13 4v16L3 17.5z" fill="currentColor" />
      <path d="m6.5 10 3 4m0-4-3 4" stroke="#ffffff" strokeLinecap="round" />
    </g>
  ),
  pos: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8M8 11h8M8 15h3" />
      <circle cx="16" cy="16" r="1.2" fill="currentColor" stroke="none" />
    </g>
  ),
  devices: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
      <rect x="3" y="4" width="13" height="12" rx="1.8" />
      <path d="M7 20h5m-2.5-4v4" strokeLinecap="round" />
      <rect x="17" y="8" width="4" height="11" rx="1.2" />
    </g>
  ),
  training: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20M16 5h5v7h-5zM18.5 12v3l2-3" />
    </g>
  ),
  support: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 13v-1a8 8 0 0 1 16 0v1M4 13v3a2 2 0 0 0 2 2h2v-6H6a2 2 0 0 0-2 1Zm16 0v3a2 2 0 0 1-2 2h-2v-6h2a2 2 0 0 1 2 1ZM14 20h-3" />
    </g>
  ),
  troubleshoot: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 6.5a5 5 0 0 0-6.2 6.2L3.5 17.5a2.1 2.1 0 0 0 3 3l4.8-4.8a5 5 0 0 0 6.2-6.2l-3 3-3-3z" />
    </g>
  ),
  monitor: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8m-4-4v4m-5-9 3-3 2 2 3-4 2 2" />
    </g>
  ),
  coordination: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="2.5" /><circle cx="5" cy="18" r="2.5" /><circle cx="19" cy="18" r="2.5" />
      <path d="m10.8 7.2-4.5 8.5m6.9-8.5 4.5 8.5M7.5 18h9" />
    </g>
  ),
  package: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
      <path d="m12 3 9 4.5v9L12 21l-9-4.5v-9z" />
      <path d="m3 7.5 9 4.8 9-4.8M12 12.3V21m-4.5-15 9 4.8" />
    </g>
  ),
  catering: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 3v6m-3-6v4a3 3 0 0 0 6 0V3M7 10v11M16 3v18m0-18c3.2 2.5 4 6.4 0 9" />
    </g>
  ),
  manufacturing: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6m-5 0v6l-5.5 9.3A2.5 2.5 0 0 0 6.7 22h10.6a2.5 2.5 0 0 0 2.2-3.7L14 9V3M7 16h10" />
      <path d="M10 13h.01M14 19h.01" />
    </g>
  ),
  independent: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="3.5" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2M12 12v5m-2-2 2 2 2-2" />
    </g>
  ),
  team: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" />
      <path d="M3 20v-1a6 6 0 0 1 12 0v1m1-5a4.5 4.5 0 0 1 5 4v1" />
    </g>
  ),
};

function SkillIcon({ name }) {
  const visual = skillVisuals[name] ?? { icon: "api", color: "#737373" };
  const icon = skillIconMarkup[visual.icon] ?? skillIconMarkup.api;

  return (
    <span
      aria-hidden="true"
      className="skill-chip__icon"
      style={{ "--skill-icon-color": visual.color }}
    >
      <svg viewBox="0 0 24 24" fill="none" focusable="false">
        {icon}
      </svg>
    </span>
  );
}

function Skills() {
  const gridRef = useRef(null);
  const frameRef = useRef(0);
  const pointerRef = useRef(null);

  useEffect(() => {
    const revealItems = gridRef.current?.querySelectorAll(".skills-tile, .text-reveal");
    if (!revealItems?.length) return;

    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -28px 0px" }
      );

      revealItems.forEach((item) => observer.observe(item));
      return () => {
        observer.disconnect();
        if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      };
    }

    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const handleCardPointer = (event) => {
    if (event.pointerType === "touch") return;

    pointerRef.current = {
      target: event.currentTarget,
      clientX: event.clientX,
      clientY: event.clientY,
    };
    if (frameRef.current) return;

    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      const pointer = pointerRef.current;
      if (!pointer?.target.isConnected) return;
      const bounds = pointer.target.getBoundingClientRect();
      pointer.target.style.setProperty("--pointer-x", `${pointer.clientX - bounds.left}px`);
      pointer.target.style.setProperty("--pointer-y", `${pointer.clientY - bounds.top}px`);
    });
  };

  const resetCardPointer = (event) => {
    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }
    pointerRef.current = null;
    event.currentTarget.style.removeProperty("--pointer-x");
    event.currentTarget.style.removeProperty("--pointer-y");
  };

  return (
    <section
      id="skills"
      className="skills-section border-b border-neutral-200 px-5 py-20 md:px-10 md:py-28"
    >
      <div ref={gridRef} className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
              Expertise / 06 disciplines
            </p>
            <h2 className="text-reveal text-4xl font-medium tracking-tight text-neutral-950 md:text-6xl">
              Skills
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-neutral-500 md:text-right">
            Technical tools and practical capabilities developed through software
            projects, IT support, customer service, and operations.
          </p>
        </div>

        <div
          className="skills-grid grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12"
        >
          {skills.map((group, index) => (
            <article
              key={group.category}
              tabIndex={0}
              onPointerMove={handleCardPointer}
              onPointerLeave={resetCardPointer}
              className={`skills-tile skills-tile--${index}`}
              style={{ "--tile-delay": `${index * 60}ms` }}
            >
              <div className="skills-tile__glow" aria-hidden="true" />
              <div className="skills-tile__content">
                <div className="skills-tile__eyebrow font-mono">
                  <span>{String(index + 1).padStart(2, "0")} / DISCIPLINE</span>
                  <span className="skills-tile__rule" aria-hidden="true" />
                </div>
                <h3>{group.category}</h3>
                <ul className="skills-chip-grid">
                  {group.items.map((item) => (
                    <li key={item} className="skill-chip">
                      <SkillIcon name={item} />
                      <span className="skill-chip__label">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
