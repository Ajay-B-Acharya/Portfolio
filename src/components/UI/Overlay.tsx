import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "../../data/portfolio";
import { ContactButton } from "./ContactButton";
import { Navigation } from "./Navigation";
import { ResumeButton } from "./ResumeButton";
import { useInteractionStore } from "../../hooks/useInteractionStore";
import type { PanelId } from "../../types/portfolio";

const SECTIONS: { id: PanelId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export function Overlay() {
  const reducedMotion = useReducedMotion();
  const quality = useInteractionStore(s=>s.qualityLevel);
  const setQuality = useInteractionStore(s=>s.setManualQuality);
  const setExpandedPanel = useInteractionStore((s) => s.setExpandedPanel);
  const expandedPanel = useInteractionStore((s) => s.expandedPanel);

  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div className="overlay">
      <Navigation />

      <motion.section
        className="introduction"
        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
      >
        <p className="eyebrow">{portfolio.projectName}</p>
        <h1>{portfolio.name}</h1>
        <p className="role">{portfolio.role}</p>
        <p className="tagline">{portfolio.tagline}</p>
      </motion.section>

      <div className="utilities">
        <select className="utility-button" aria-label="Rendering quality" value={quality} onChange={e=>setQuality(e.target.value as "high" | "medium" | "low")}>
          <option value="high">High quality</option><option value="medium">Medium quality</option><option value="low">Low quality</option>
        </select>
        <ResumeButton />
        <ContactButton />
      </div>

      <div className="overlay-footer">
        <nav className="panel-nav" aria-label="Portfolio sections">
          {SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              className={`panel-nav-btn ${expandedPanel === sec.id ? "panel-nav-btn--active" : ""}`}
              onClick={() => setExpandedPanel(sec.id)}
            >
              {sec.label}
            </button>
          ))}
        </nav>
        <p className="scene-note">Drag to arrange ? Click to explore</p>
      </div>
    </div>
  );
}
