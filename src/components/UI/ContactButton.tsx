import { ArrowUpRight } from "lucide-react";
import { useInteractionStore } from "../../hooks/useInteractionStore";

export function ContactButton() {
  const setExpandedPanel = useInteractionStore((s) => s.setExpandedPanel);

  return (
    <button
      className="utility-button"
      type="button"
      onClick={() => setExpandedPanel("contact")}
      aria-label="Open contact panel"
    >
      Contact <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.5} />
    </button>
  );
}
