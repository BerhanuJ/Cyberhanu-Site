"use client";

import { useDefinitionPassage } from "@/components/DefinitionPassage";
import type { TermDefinition } from "@/lib/definitions";

type Props = {
  definition: TermDefinition;
};

export function HoverDefinition({ definition }: Props) {
  const passage = useDefinitionPassage();
  const open = passage.activeId === definition.id;

  return (
    <span className="define-term">
      <button
        type="button"
        className="define-trigger"
        aria-expanded={open}
        aria-controls={passage.panelId}
        aria-describedby={open ? passage.panelId : undefined}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            passage.openDefinition(definition, "hover");
          }
        }}
        onFocus={() => passage.openDefinition(definition, "focus")}
        onBlur={(event) => {
          const next = event.relatedTarget as Node | null;
          if (!event.currentTarget.closest(".sample-passage-block")?.contains(next)) {
            passage.closeFocus(definition.id);
          }
        }}
        onClick={() => passage.togglePin(definition)}
      >
        {definition.term}
      </button>
    </span>
  );
}
