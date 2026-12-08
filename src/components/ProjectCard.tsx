"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiGithub, FiArrowRight } from "react-icons/fi";
import type { Project } from "@/config/types";

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect?: (project: Project) => void;
}

export default function ProjectCard({
  project,
  index,
  onSelect,
}: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
      transition={{
        duration: 0.55,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      className="project-card"
      id={`project-card-${project.id}`}
    >
      <div className="project-card-image">
        <Image
          src={project.image}
          alt={project.title}
          width={600}
          height={340}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div className="project-card-overlay">
          <div className="project-card-actions">
            {/* {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card-link"
                aria-label={`View ${project.title} live demo`}
              >
                <FiExternalLink />
              </a>
            )} */}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card-link"
                aria-label={`View ${project.title} source code`}
              >
                <FiGithub />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="project-card-body">
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-description">{project.description}</p>
        <div className="project-card-footer">
          <div className="project-card-tech">
            {project.techStack.map((tech) => (
              <span key={tech} className="pill">
                {tech}
              </span>
            ))}
          </div>
          {onSelect && (
            <button
              type="button"
              className="project-card-more"
              onClick={() => onSelect(project)}
            >
              Read more <FiArrowRight />
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
