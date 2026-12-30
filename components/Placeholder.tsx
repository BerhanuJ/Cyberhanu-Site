import type { ReactNode } from "react";

/** Marks text BJ still has to supply. Remove the wrapper once the real words are in. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <div className="placeholder">
      <span className="placeholder-tag">Placeholder</span>
      {children}
    </div>
  );
}
