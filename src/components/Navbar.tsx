"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import { navConfig, personalConfig } from "@/config/config";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navConfig.map((link) => link.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const handleLinkClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const id = href.replace("#", "");
      setActiveSection(id);
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      closeMobile();
    },
    [closeMobile]
  );

  const initials = personalConfig.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} id="navbar">
      <div className="container navbar-inner">
        <a
          href="#hero"
          className="navbar-logo"
          onClick={(e) => handleLinkClick(e, "#hero")}
        >
          <span className="navbar-logo-mark">{initials}</span>
          <span className="gradient-text">
            {personalConfig.name.split(" ")[0]}
          </span>
        </a>

        <div className="navbar-links">
          {navConfig.map((link) => {
            const sectionId = link.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`navbar-link ${isActive ? "active" : ""}`}
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="navbar-actions">
          <ThemeSwitcher />
          <a
            href={personalConfig.resumeFile}
            download
            className="btn btn-primary btn-sm"
            id="navbar-resume-btn"
          >
            <FiDownload />
            Resume
          </a>
        </div>

        <div className="navbar-mobile-controls">
          <ThemeSwitcher compact />
          <button
            className={`navbar-toggle ${mobileOpen ? "open" : ""}`}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            id="navbar-toggle"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="navbar-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMobile}
            />
            <motion.div
              className="navbar-mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              {navConfig.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`navbar-link ${
                    activeSection === link.href.replace("#", "") ? "active" : ""
                  }`}
                  onClick={(e) => handleLinkClick(e, link.href)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={personalConfig.resumeFile}
                download
                className="btn btn-primary"
                style={{ marginTop: "var(--space-4)" }}
                onClick={closeMobile}
              >
                <FiDownload />
                Download Resume
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
