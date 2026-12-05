import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { portfolio } from "../../data/portfolio";
import { useEffect, useCallback, useRef } from "react";

import { useReducedMotion } from "../../hooks/useReducedMotion";

interface ExpandedPanelProps {
  panelId: string | null;
  onClose: () => void;
}

export function ExpandedPanel({ panelId, onClose }: ExpandedPanelProps) {
  const reduced = useReducedMotion();
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!panelId) return;
    const previous = document.activeElement as HTMLElement | null;
    const overlay = document.querySelector<HTMLElement>(".overlay");
    if (overlay) overlay.inert = true;
    dialog.current?.querySelector<HTMLButtonElement>("button")?.focus();
    return () => { if (overlay) overlay.inert = false; previous?.focus(); };
  }, [panelId]);
  // Escape key handler
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  // Prevent body scroll when expanded
  useEffect(() => {
    if (panelId) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [panelId]);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose],
  );

  const renderContent = () => {
    switch (panelId) {
      case "about":
        return (
          <div>
            <h2>{portfolio.about.title}</h2>
            <p className="expanded-intro">
              {portfolio.about.expanded.introduction}
            </p>

            <h3>Education</h3>
            <p className="expanded-body-text">{portfolio.about.expanded.education}</p>

            <h3>Technical Interests</h3>
            <ul className="interest-list">
              {portfolio.about.expanded.interests.map((interest, i) => (
                <li key={i}>{interest}</li>
              ))}
            </ul>
          </div>
        );

      case "skills":
        return (
          <div>
            <h2>{portfolio.skills.title}</h2>
            {portfolio.skills.expanded.categories.map((category, i) => (
              <div key={i} className="skill-category">
                <h3>{category.name}</h3>
                <div className="skill-tags">
                  {category.items.map((skill, j) => (
                    <span key={j} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case "projects":
        return (
          <div>
            <h2>{portfolio.projects.title}</h2>
            <div className="projects-grid">
              {portfolio.projects.expanded.map((project, i) => (
                <div key={i} className="project-card">
                  {/* Stylized project preview frame */}
                  <div className="project-preview-frame">
                    {project.image ? <img src={project.image} alt={`${project.name} preview`} style={{width:"100%",height:"100%",objectFit:"cover"}} /> : <span>Image not provided</span>}
                    <span className="project-preview-category">{project.category}</span>
                    <span className="project-preview-title">{project.name}</span>
                  </div>

                  <div className="project-card-body">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>

                    <div className="project-tech">
                      {!project.tech.length && <span className="project-action-placeholder">Technology stack not provided</span>}
                      {project.tech.map((t, j) => (
                        <span key={j} className="tech-badge">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      {!project.github && <span className="project-action-placeholder">Repository not provided</span>}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-action-btn"
                          aria-label={`GitHub repository for ${project.name}`}
                        >
                          <Github size={14} /> GitHub
                        </a>
                      )}
                      {project.demo ? (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-action-btn project-action-btn--primary"
                          aria-label={`Live demo for ${project.name}`}
                        >
                          <ExternalLink size={14} /> Live Demo
                        </a>
                      ) : (
                        <span className="project-action-placeholder">Demo not provided</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "experience":
        return (
          <div>
            <h2>{portfolio.experience.title}</h2>
            {portfolio.experience.expanded.map((item, i) => (
              <div key={i} className="experience-item">
                <span className="experience-type">{item.type}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        );

      case "achievements":
        return (
          <div>
            <h2>{portfolio.achievements.title}</h2>
            {portfolio.achievements.expanded.map((item, i) => (
              <div key={i} className="achievement-item">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        );

      case "contact":
        return (
          <div>
            <h2>{portfolio.contact.title}</h2>
            <p className="contact-intro">
              Feel free to reach out through any of these channels.
            </p>
            <div className="contact-links">
              {portfolio.contact.links.map((link, i) => (
                <a
                  key={i}
                  href={link.url || undefined}
                  aria-disabled={!link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-card"
                >
                  <span className="contact-label">{link.label}{!link.url ? " ? Not provided" : ""}</span>
                  <ArrowUpRight size={16} className="contact-arrow-icon" />
                </a>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {panelId && (
        <>
          {/* Backdrop */}
          <motion.div
            className="expanded-panel-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
            onClick={handleBackdropClick}
          />

          {/* Panel Content */}
          <motion.div
            className="expanded-panel-container"
            ref={dialog} role="dialog" aria-modal="true" aria-label={`${panelId} details`} tabIndex={-1}
            onKeyDown={(e) => {
              if (e.key !== "Tab") return;
              const nodes = dialog.current?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], [tabindex="0"]');
              if (!nodes?.length) return;
              const first = nodes[0], last = nodes[nodes.length - 1];
              if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
              else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }}
            initial={reduced ? false : { opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 30 }}
            transition={{
              duration: reduced ? 0 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <button
              className="close-button"
              onClick={onClose}
              aria-label="Close panel"
            >
              <X size={22} />
            </button>

            <div className="expanded-panel-content">
              {renderContent()}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
