"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiNextdotjs,
  SiReact,
  SiVuedotjs,
  SiTypescript,
  SiReactquery,
  SiFramer,
  SiHtml5,
  SiPython,
  SiFastapi,
  SiNodedotjs,
  SiFlask,
  SiMysql,
  SiElasticsearch,
  SiPostgresql,
  SiMongodb,
  SiKubernetes,
  SiArgo,
  SiDocker,
  SiJest,
  SiTestinglibrary,
  SiCypress,
} from "react-icons/si";
import { FaAws, FaMicrosoft, FaDatabase } from "react-icons/fa";
import { FiBox, FiCpu, FiGlobe, FiGrid, FiLayers, FiServer } from "react-icons/fi";
import type { SkillCategory } from "@/config/types";

interface SkillNode {
  name: string;
  category: string;
  icon: React.ReactNode;
  accent: string;
  x: number;
  y: number;
  z: number;
}

function getSkillMeta(name: string): { icon: React.ReactNode; accent: string } {
  const key = name.toLowerCase();

  if (key.includes("next.js")) return { icon: <SiNextdotjs />, accent: "var(--text-primary)" };
  if (key.includes("react query")) return { icon: <SiReactquery />, accent: "#ff4154" };
  if (key.includes("react testing")) return { icon: <SiTestinglibrary />, accent: "#e33332" };
  if (key.includes("react")) return { icon: <SiReact />, accent: "#61dafb" };
  if (key.includes("vue")) return { icon: <SiVuedotjs />, accent: "#42b883" };
  if (key.includes("typescript")) return { icon: <SiTypescript />, accent: "#3178c6" };
  if (key.includes("micro frontend")) return { icon: <FiLayers />, accent: "#a78bfa" };
  if (key.includes("framer")) return { icon: <SiFramer />, accent: "#bb4dff" };
  if (key.includes("html")) return { icon: <SiHtml5 />, accent: "#e34f26" };
  if (key.includes("python")) return { icon: <SiPython />, accent: "#3776ab" };
  if (key.includes("fastapi")) return { icon: <SiFastapi />, accent: "#009688" };
  if (key.includes("node")) return { icon: <SiNodedotjs />, accent: "#5fa04e" };
  if (key.includes("flask")) return { icon: <SiFlask />, accent: "var(--text-secondary)" };
  if (key.includes("rest")) return { icon: <FiServer />, accent: "#22d3ee" };
  if (key.includes("rag") || key.includes("ai")) return { icon: <FiCpu />, accent: "#c084fc" };
  if (key.includes("mysql")) return { icon: <SiMysql />, accent: "#4479a1" };
  if (key.includes("dynamo")) return { icon: <FaDatabase />, accent: "#3b82f6" };
  if (key.includes("elastic")) return { icon: <SiElasticsearch />, accent: "#f9b110" };
  if (key.includes("postgres")) return { icon: <SiPostgresql />, accent: "#4169e1" };
  if (key.includes("qdrant")) return { icon: <FiBox />, accent: "#f43f5e" };
  if (key.includes("mongo")) return { icon: <SiMongodb />, accent: "#47a248" };
  if (key.includes("aws")) return { icon: <FaAws />, accent: "#ff9900" };
  if (key.includes("kubernetes")) return { icon: <SiKubernetes />, accent: "#326ce5" };
  if (key.includes("argocd")) return { icon: <SiArgo />, accent: "#ef7b4d" };
  if (key.includes("docker")) return { icon: <SiDocker />, accent: "#2496ed" };
  if (key.includes("microsoft") || key.includes("sso")) {
    return { icon: <FaMicrosoft />, accent: "#00a4ef" };
  }
  if (key.includes("jest")) return { icon: <SiJest />, accent: "#c21325" };
  if (key.includes("cypress")) return { icon: <SiCypress />, accent: "#69d3a7" };

  return { icon: <FiBox />, accent: "#818cf8" };
}

function TiltedSkillCard({
  node,
  isSelected,
  onSelect,
}: {
  node: SkillNode;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const tiltX = (0.5 - py) * 18;
    const tiltY = (px - 0.5) * 18;
    el.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
    el.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.22 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onSelect}
      className={`skill-3d-tile ${isSelected ? "selected" : ""}`}
      style={{ "--skill-accent": node.accent } as React.CSSProperties}
    >
      <span className="skill-3d-tile-glare" aria-hidden="true" />
      <span className="skill-3d-tile-icon">{node.icon}</span>
      <span className="skill-3d-tile-name">{node.name}</span>
      <span className="skill-3d-tile-cat">{node.category}</span>
    </motion.button>
  );
}

export default function Skills3DView({
  skills,
  activeCategory,
}: {
  skills: SkillCategory[];
  activeCategory: string;
}) {
  const [viewMode, setViewMode] = useState<"sphere" | "cards">("sphere");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rotRef = useRef({ x: 0.28, y: 0 });
  const velRef = useRef({ vx: 0.0022, vy: 0.0045 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const radiusRef = useRef(155);
  const hoverPauseRef = useRef(false);

  const nodes: SkillNode[] = useMemo(() => {
    const flat = skills.flatMap((cat) =>
      cat.items.map((item) => ({
        name: item,
        category: cat.category,
        ...getSkillMeta(item),
      }))
    );

    const n = flat.length || 1;
    return flat.map((item, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        ...item,
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.cos(phi),
        z: Math.sin(theta) * Math.sin(phi),
      };
    });
  }, [skills]);

  const activeMatchSet = useMemo(() => {
    if (activeCategory === "All") {
      return new Set(nodes.map((n) => n.name));
    }
    return new Set(
      nodes.filter((n) => n.category === activeCategory).map((n) => n.name)
    );
  }, [nodes, activeCategory]);

  const filteredCards = useMemo(() => {
    if (activeCategory === "All") return nodes;
    return nodes.filter((n) => n.category === activeCategory);
  }, [nodes, activeCategory]);

  const inspectedNode = useMemo(() => {
    const targetName = hoveredSkill ?? selectedSkill;
    if (targetName) {
      return nodes.find((n) => n.name === targetName) ?? nodes[0];
    }
    return nodes[0];
  }, [hoveredSkill, selectedSkill, nodes]);

  useEffect(() => {
    hoverPauseRef.current = Boolean(hoveredSkill);
  }, [hoveredSkill]);

  // Measure stage dimensions so 3D sphere scales smoothly on phones, tablets, and desktops
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateRadius = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      radiusRef.current = Math.max(96, Math.min(w, h) * 0.36);
    };

    updateRadius();
    const ro = new ResizeObserver(updateRadius);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [viewMode]);

  // 60fps 3D Fibonacci projection loop (zero React re-renders per frame)
  useEffect(() => {
    if (viewMode !== "sphere") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;

    const renderFrame = () => {
      if (!dragRef.current.active && !hoverPauseRef.current && !reducedMotion) {
        rotRef.current.x += velRef.current.vx;
        rotRef.current.y += velRef.current.vy;

        // Gradually ease velocity back to gentle ambient spin
        velRef.current.vx += (0.0018 - velRef.current.vx) * 0.03;
        velRef.current.vy += (0.0042 - velRef.current.vy) * 0.03;
      }

      const cosX = Math.cos(rotRef.current.x);
      const sinX = Math.sin(rotRef.current.x);
      const cosY = Math.cos(rotRef.current.y);
      const sinY = Math.sin(rotRef.current.y);
      const r = radiusRef.current;
      const focal = r * 2.75;

      nodes.forEach((node, idx) => {
        const el = nodeRefs.current[idx];
        if (!el) return;

        // Rotate around Y then X
        const x1 = node.x * cosY - node.z * sinY;
        const z1 = node.z * cosY + node.x * sinY;
        const y2 = node.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + node.y * sinX;

        const perspective = focal / (focal - z2 * r);
        const px = x1 * r * perspective;
        const py = y2 * r * perspective;
        const depthNorm = (z2 + 1) / 2; // 0 (back) -> 1 (front)
        const scale = 0.66 + depthNorm * 0.44;
        const isMatch = activeMatchSet.has(node.name);
        const baseOpacity = 0.28 + depthNorm * 0.72;
        const finalOpacity = isMatch ? baseOpacity : baseOpacity * 0.28;

        el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = finalOpacity.toFixed(3);
        el.style.zIndex = String(Math.round(depthNorm * 100));
        el.style.filter =
          depthNorm < 0.3
            ? `blur(${((0.3 - depthNorm) * 2.5).toFixed(2)}px)`
            : "none";
      });

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [nodes, activeMatchSet, viewMode]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      lastX: e.clientX,
      lastY: e.clientY,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;

    rotRef.current.y += dx * 0.008;
    rotRef.current.x -= dy * 0.008;
    velRef.current.vy = dx * 0.004;
    velRef.current.vx = -dy * 0.004;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="skills-3d-wrapper">
      <div className="skills-3d-toolbar">
        <span className="skills-3d-hint">
          {viewMode === "sphere"
            ? "Drag to orbit · Click any skill"
            : "Hover cards for 3D tilt"}
        </span>

        <div
          className="skills-view-toggle"
          role="group"
          aria-label="Skills view mode"
        >
          <button
            type="button"
            className={`skills-view-btn ${viewMode === "sphere" ? "active" : ""}`}
            onClick={() => setViewMode("sphere")}
          >
            {viewMode === "sphere" && (
              <motion.span
                layoutId="skills-view-pill"
                className="skills-view-pill"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
              />
            )}
            <FiGlobe />
            <span>3D Sphere</span>
          </button>
          <button
            type="button"
            className={`skills-view-btn ${viewMode === "cards" ? "active" : ""}`}
            onClick={() => setViewMode("cards")}
          >
            {viewMode === "cards" && (
              <motion.span
                layoutId="skills-view-pill"
                className="skills-view-pill"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
              />
            )}
            <FiGrid />
            <span>3D Cards</span>
          </button>
        </div>
      </div>

      {viewMode === "sphere" ? (
        <div
          ref={stageRef}
          className="skills-sphere-stage"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Interactive 3D Skills Sphere"
        >
          <div className="skills-sphere-core-glow" aria-hidden="true" />
          <div className="skills-sphere-ring" aria-hidden="true" />

          {nodes.map((node, idx) => {
            const isSelected = selectedSkill === node.name;
            const isMatch = activeMatchSet.has(node.name);
            return (
              <button
                key={node.name}
                ref={(el) => {
                  nodeRefs.current[idx] = el;
                }}
                type="button"
                className={`skill-sphere-node ${isSelected ? "selected" : ""} ${
                  isMatch ? "match" : ""
                }`}
                style={{ "--skill-accent": node.accent } as React.CSSProperties}
                onMouseEnter={() => setHoveredSkill(node.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSkill((prev) =>
                    prev === node.name ? null : node.name
                  );
                }}
              >
                <span className="skill-sphere-icon">{node.icon}</span>
                <span className="skill-sphere-label">{node.name}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="skills-3d-cards-grid">
          <AnimatePresence mode="popLayout">
            {filteredCards.map((node) => (
              <TiltedSkillCard
                key={node.name}
                node={node}
                isSelected={selectedSkill === node.name}
                onSelect={() =>
                  setSelectedSkill((prev) =>
                    prev === node.name ? null : node.name
                  )
                }
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {inspectedNode && (
        <div className="skills-inspector">
          <div
            className="skills-inspector-icon"
            style={{ color: inspectedNode.accent }}
          >
            {inspectedNode.icon}
          </div>
          <div className="skills-inspector-text">
            <strong>{inspectedNode.name}</strong>
            <span>{inspectedNode.category}</span>
          </div>
          {selectedSkill && (
            <button
              type="button"
              className="skills-inspector-clear"
              onClick={() => setSelectedSkill(null)}
            >
              Clear
            </button>
          )}
        </div>
      )}
    </div>
  );
}
