"use client";

import { motion } from "framer-motion";
import { FiSunrise, FiSun, FiMoon } from "react-icons/fi";
import { useTheme, type ThemeMode } from "./ThemeProvider";

const MODES: { id: ThemeMode; label: string; icon: React.ReactNode }[] = [
  { id: "morning", label: "Morning", icon: <FiSunrise /> },
  { id: "midday", label: "Mid-day", icon: <FiSun /> },
  { id: "night", label: "Night", icon: <FiMoon /> },
];

export default function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className={`theme-switcher ${compact ? "compact" : ""}`}
      role="group"
      aria-label="Color theme mode"
    >
      {MODES.map((mode) => {
        const isActive = theme === mode.id;
        return (
          <button
            key={mode.id}
            type="button"
            onClick={() => setTheme(mode.id)}
            className={`theme-option ${isActive ? "active" : ""}`}
            aria-pressed={isActive}
            aria-label={`${mode.label} mode`}
            title={`${mode.label} mode`}
          >
            {isActive && (
              <motion.span
                layoutId={compact ? "theme-pill-mobile" : "theme-pill-desktop"}
                className="theme-option-bg"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="theme-option-icon">{mode.icon}</span>
            {!compact && <span className="theme-option-label">{mode.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
