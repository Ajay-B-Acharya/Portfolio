import { Download } from "lucide-react";
import { portfolio } from "../../data/portfolio";

export function ResumeButton() {
  const resumeUrl =
    portfolio.contact.links.find((l) => l.label === "Resume")?.url || "#";

  if (!resumeUrl || resumeUrl === "#") return <button className="utility-button utility-button--quiet" disabled title="Resume has not been supplied">Resume unavailable</button>;

  return (
    <a
      className="utility-button utility-button--quiet"
      href={resumeUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View or download resume"
    >
      <Download aria-hidden="true" size={13} strokeWidth={1.5} /> Resume
    </a>
  );
}
