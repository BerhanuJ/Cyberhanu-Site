"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { DefinitionDiagram } from "@/components/DefinitionDiagram";
import type { TermDefinition } from "@/lib/definitions";

type PassageContextValue = {
  activeId: string | null;
  panelId: string;
  openDefinition: (definition: TermDefinition, mode: "hover" | "focus" | "pin") => void;
  closeHover: () => void;
  closeFocus: (definitionId: string) => void;
  togglePin: (definition: TermDefinition) => void;
};

const PassageContext = createContext<PassageContextValue | null>(null);

export function useDefinitionPassage() {
  const value = useContext(PassageContext);
  if (!value) {
    throw new Error("HoverDefinition must be used inside DefinitionPassage.");
  }
  return value;
}

type Props = {
  children: ReactNode;
};

export function DefinitionPassage({ children }: Props) {
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<TermDefinition | null>(null);
  const [focused, setFocused] = useState<TermDefinition | null>(null);
  const [pinned, setPinned] = useState<TermDefinition | null>(null);
  const active = pinned ?? focused ?? hovered;

  useEffect(() => {
    if (!active || !slotRef.current) {
      return;
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    slotRef.current.scrollIntoView({
      block: "nearest",
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [active]);

  useEffect(() => {
    if (!active) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPinned(null);
        setFocused(null);
        setHovered(null);
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setPinned(null);
        setHovered(null);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [active]);

  const value = useMemo<PassageContextValue>(
    () => ({
      activeId: active?.id ?? null,
      panelId,
      openDefinition: (definition, mode) => {
        if (mode === "hover") {
          setHovered(definition);
        }
        if (mode === "focus") {
          setFocused(definition);
        }
        if (mode === "pin") {
          setPinned(definition);
        }
      },
      closeHover: () => setHovered(null),
      closeFocus: (definitionId) => {
        setFocused((current) => (current?.id === definitionId ? null : current));
      },
      togglePin: (definition) => {
        setPinned((current) => (current?.id === definition.id ? null : definition));
      },
    }),
    [active?.id, panelId],
  );

  return (
    <PassageContext.Provider value={value}>
      <div
        className="sample-passage-block"
        ref={rootRef}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") {
            setHovered(null);
          }
        }}
      >
        {children}
        <div className="define-slot" ref={slotRef}>
          {active ? (
            <div className="define-panel" id={panelId} role="tooltip">
              <div>
                <h3>{active.term}</h3>
                <p>{active.plainEnglish}</p>
              </div>
              <DefinitionDiagram kind={active.diagram} />
            </div>
          ) : (
            <p className="define-hint">
              Choose a marked term to see the plain-English explanation here.
            </p>
          )}
        </div>
      </div>
    </PassageContext.Provider>
  );
}
