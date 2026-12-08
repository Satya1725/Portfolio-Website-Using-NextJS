"use client";

import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "framer-motion";
import { FiDownload, FiBriefcase } from "react-icons/fi";
import { experienceConfig, personalConfig } from "@/config/config";
import SectionHeading from "./SectionHeading";
import FadeInUp from "./animations/FadeInUp";

export default function Resume() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeProjectTag, setActiveProjectTag] = useState("All");

  const allTags = Array.from(
    new Set(
      experienceConfig.flatMap((exp) =>
        (exp.projects ?? [])
          .map((proj) => proj.tag)
          .filter((tag): tag is string => Boolean(tag))
      )
    )
  );
  const filterTabs = allTags.length > 1 ? ["All", ...allTags] : [];

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Work Experience"
          subtitle="Full-stack work across healthcare ad-tech, enterprise GenAI, and real-time dashboards"
        />

        <div className="resume-content">
          {filterTabs.length > 0 && (
            <div
              className="experience-filters"
              role="tablist"
              aria-label="Filter projects by area"
            >
              {filterTabs.map((tab) => {
                const isActive = activeProjectTag === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`filter-tab ${isActive ? "active" : ""}`}
                    onClick={() => setActiveProjectTag(tab)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="exp-tab-indicator"
                        className="filter-tab-indicator"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 28,
                        }}
                      />
                    )}
                    {tab}
                  </button>
                );
              })}
            </div>
          )}

          <div className="timeline" ref={timelineRef}>
            <div className="timeline-track" aria-hidden="true">
              <motion.div className="timeline-track-fill" style={{ scaleY }} />
            </div>

            {experienceConfig.map((exp, index) => {
              const projects = exp.projects ?? [];
              const visibleProjects =
                activeProjectTag === "All"
                  ? projects
                  : projects.filter((p) => p.tag === activeProjectTag);

              return (
                <motion.div
                  key={`${exp.company}-${exp.role}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="timeline-item"
                >
                  <div className="timeline-dot" />
                  <div className="timeline-card">
                    <div className="timeline-header">
                      <div>
                        {exp.domain && (
                          <div className="timeline-meta-badges">
                            <span className="pill pill-cyan">
                              <FiBriefcase />
                              {exp.domain}
                            </span>
                          </div>
                        )}
                        <div className="timeline-role">{exp.role}</div>
                        <div className="timeline-company">{exp.company}</div>
                      </div>
                      <span className="timeline-period mono">{exp.period}</span>
                    </div>

                    {exp.summary && (
                      <p className="timeline-summary">{exp.summary}</p>
                    )}

                    {visibleProjects.length > 0 && (
                      <div className="exp-projects">
                        <AnimatePresence mode="popLayout">
                          {visibleProjects.map((project) => (
                            <motion.div
                              key={project.name}
                              layout
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.25 }}
                              className="exp-project-block"
                            >
                              <div className="exp-project-header">
                                <h4 className="exp-project-title">
                                  {project.name}
                                </h4>
                                {project.tag && (
                                  <span className="pill">{project.tag}</span>
                                )}
                              </div>
                              <ul className="timeline-highlights">
                                {project.highlights.map((item, i) => (
                                  <li key={i}>{item}</li>
                                ))}
                              </ul>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    )}

                    {exp.highlights.length > 0 && (
                      <ul className="timeline-highlights exp-shared-highlights">
                        {exp.highlights.map((highlight, i) => (
                          <li key={i}>{highlight}</li>
                        ))}
                      </ul>
                    )}

                    {exp.techStack && exp.techStack.length > 0 && (
                      <div className="timeline-tech">
                        {exp.techStack.map((tech) => (
                          <span key={tech} className="pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <FadeInUp delay={0.2}>
            <div className="resume-download">
              <a
                href={personalConfig.resumeFile}
                className="btn btn-primary"
                download
                id="resume-download-btn"
              >
                <FiDownload />
                Download Full Resume
              </a>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
