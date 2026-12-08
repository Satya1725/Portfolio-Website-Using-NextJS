"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { FiCode, FiCpu, FiShield, FiTrendingUp } from "react-icons/fi";
import { personalConfig, skillsConfig } from "@/config/config";
import SectionHeading from "./SectionHeading";
import FadeInUp from "./animations/FadeInUp";

const ENGINEERING_PILLARS = [
  {
    icon: <FiCode />,
    title: "End-to-End Features",
    detail: "From API design and database queries to frontend UI and deployment.",
  },
  {
    icon: <FiTrendingUp />,
    title: "Healthcare Ad-Tech",
    detail: "Multi-tenant campaigns, ad tags, traffic allocation, and AI keyword suggestions.",
  },
  {
    icon: <FiCpu />,
    title: "GenAI & Dashboards",
    detail: "RAG and multimodal AI tools, plus real-time Vue.js cluster monitoring.",
  },
  {
    icon: <FiShield />,
    title: "Security & Testing",
    detail: "Microsoft SSO, role-based access, and tests in Jest, RTL, and Cypress.",
  },
];

function AnimatedStatValue({ value }: { value: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const numericMatch = value.match(/^(\d+)(.*)$/);
  const target = numericMatch ? parseInt(numericMatch[1], 10) : null;
  const suffix = numericMatch ? numericMatch[2] : "";
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || target === null) return;
    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <div ref={ref} className="about-stat-number gradient-text">
      {target !== null ? `${isInView ? count : 0}${suffix}` : value}
    </div>
  );
}

export default function About() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", ...skillsConfig.map((s) => s.category)];

  const visibleSkills =
    activeCategory === "All"
      ? skillsConfig
      : skillsConfig.filter((s) => s.category === activeCategory);

  const stats = personalConfig.stats ?? [
    { value: "3+", label: "Years Experience" },
    { value: "20+", label: "APIs & Services" },
    { value: "3", label: "Enterprise Platforms" },
  ];

  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading
          eyebrow="About"
          title="About Me"
          subtitle="How I work and the tools I use day to day"
        />

        <div className="about-grid">
          <FadeInUp delay={0.1}>
            <div className="about-bio">
              <h3>
                Building reliable{" "}
                <span className="gradient-text">full-stack software</span> from
                API to UI
              </h3>
              <p>{personalConfig.bio}</p>
              <p>
                Whether I&apos;m working on a multi-tenant healthcare ad
                platform, an enterprise GenAI tool, or a real-time monitoring
                dashboard, I care about clear API design, clean TypeScript code,
                proper access control, and solid test coverage so releases go
                out smoothly.
              </p>

              <div className="about-stats">
                {stats.map((stat) => (
                  <div key={stat.label} className="about-stat">
                    <AnimatedStatValue value={stat.value} />
                    <div className="about-stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="about-pillars">
                {ENGINEERING_PILLARS.map((pillar) => (
                  <div key={pillar.title} className="about-pillar">
                    <div className="about-pillar-icon">{pillar.icon}</div>
                    <div>
                      <h4>{pillar.title}</h4>
                      <p>{pillar.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <div className="skills-panel">
              <div className="skills-panel-header">
                <span className="skills-panel-title">Tech Stack</span>
                <div
                  className="filter-tabs"
                  role="tablist"
                  aria-label="Filter skills by category"
                >
                  {categories.map((cat) => {
                    const isActive = activeCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`filter-tab ${isActive ? "active" : ""}`}
                        onClick={() => setActiveCategory(cat)}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="skills-tab-indicator"
                            className="filter-tab-indicator"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                          />
                        )}
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="skills-grid">
                <AnimatePresence mode="popLayout">
                  {visibleSkills.map((category) => (
                    <motion.div
                      key={category.category}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="skill-category"
                    >
                      <h4>{category.category}</h4>
                      <div className="skill-items">
                        {category.items.map((item, idx) => (
                          <motion.span
                            key={item}
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.03, duration: 0.2 }}
                            className="pill"
                          >
                            {item}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
