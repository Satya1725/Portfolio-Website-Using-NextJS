"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiDownload, FiArrowDown, FiLayers, FiCpu, FiBriefcase } from "react-icons/fi";
import { personalConfig } from "@/config/config";

const TECH_MARQUEE = [
  "Next.js",
  "React.js",
  "Vue.js",
  "TypeScript",
  "Python",
  "FastAPI",
  "React Query",
  "AWS Lambda & S3",
  "MySQL",
  "DynamoDB",
  "Elasticsearch",
  "Kubernetes",
  "ArgoCD",
  "RAG & Multimodal AI",
  "Microsoft SSO",
  "Jest & RTL",
  "Cypress",
];

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(words[0]?.length ?? 0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (words.length <= 1) return;

    const currentWord = words[index % words.length];
    let delay = isDeleting ? 38 : 65;

    if (!isDeleting && subIndex === currentWord.length) {
      delay = 1900;
    } else if (isDeleting && subIndex === 0) {
      delay = 320;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && subIndex === currentWord.length) {
        setIsDeleting(true);
      } else if (isDeleting && subIndex === 0) {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
      } else {
        setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [words, index, subIndex, isDeleting]);

  return words[index % words.length]?.slice(0, subIndex) ?? "";
}

export default function Hero() {
  const roles =
    personalConfig.roles && personalConfig.roles.length > 0
      ? personalConfig.roles
      : [personalConfig.tagline];

  const typedRole = useTypewriter(roles);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 20,
  });

  const handlePhotoMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePhotoLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (e: React.MouseEvent, selector: string) => {
    e.preventDefault();
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero section" id="hero">
      <div className="container hero-inner">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {personalConfig.availability && (
            <motion.div
              className="hero-status-badge"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <span className="hero-status-dot" />
              <span>{personalConfig.availability}</span>
            </motion.div>
          )}

          <p className="hero-greeting mono">Hello, I&apos;m</p>
          <h1 className="hero-name">
            <span className="gradient-text">{personalConfig.name}</span>
          </h1>

          <div className="hero-tagline-row" aria-label={personalConfig.tagline}>
            <span className="hero-typing-text">{typedRole}</span>
            <span className="typing-cursor" aria-hidden="true" />
          </div>

          <p className="hero-description">{personalConfig.bio}</p>

          <div className="hero-actions">
            <a
              href="#projects"
              className="btn btn-primary"
              onClick={(e) => scrollToSection(e, "#projects")}
              id="hero-cta-projects"
            >
              <FiArrowDown />
              View Projects
            </a>
            <a
              href="#experience"
              className="btn btn-secondary"
              onClick={(e) => scrollToSection(e, "#experience")}
              id="hero-cta-experience"
            >
              <FiBriefcase />
              Experience
            </a>
            <a
              href={personalConfig.resumeFile}
              className="btn btn-secondary"
              download
              id="hero-cta-resume"
            >
              <FiDownload />
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-photo-wrapper"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.75,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <motion.div
            className="hero-photo-container"
            onMouseMove={handlePhotoMove}
            onMouseLeave={handlePhotoLeave}
            style={{
              rotateX,
              rotateY,
              transformPerspective: 900,
            }}
          >
            <div className="hero-photo-glow" />
            <div className="hero-photo-ring" />
            <div className="hero-photo">
              <Image
                src="/images/hero-photo-2.jpg"
                alt={`${personalConfig.name} - Professional Photo`}
                width={340}
                height={340}
                preload
              />
            </div>

            <motion.div
              className="hero-float-badge hero-float-badge-top"
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <FiLayers style={{ color: "var(--text-cyan)" }} />
              <span>Next.js · Python · AWS</span>
            </motion.div>

            <motion.div
              className="hero-float-badge hero-float-badge-bottom"
              animate={{ y: [0, 7, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
            >
              <FiCpu style={{ color: "var(--text-accent)" }} />
              <span>GenAI · Kubernetes</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <div className="hero-marquee-wrap" aria-label="Core Technologies">
        <div className="hero-marquee-track">
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((tech, idx) => (
            <span key={`${tech}-${idx}`} className="hero-marquee-item">
              <span className="hero-marquee-dot" />
              <span>{tech}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
