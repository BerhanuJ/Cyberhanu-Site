"use client";

import { useSyncExternalStore } from "react";

type Look = "light" | "dark";

function subscribe() {
  return () => {};
}

function getLook(): Look {
  return new URLSearchParams(window.location.search).get("look") === "dark"
    ? "dark"
    : "light";
}

function getServerLook(): Look {
  return "light";
}

export function LookSwitcher() {
  const look = useSyncExternalStore(subscribe, getLook, getServerLook);

  return (
    <div className="look-switcher" role="region" aria-label="Temporary look switcher">
      <p>Temporary look switcher</p>
      <a href="?look=light" aria-current={look === "light" ? "true" : undefined}>
        Light
      </a>
      <a href="?look=dark" aria-current={look === "dark" ? "true" : undefined}>
        Dark
      </a>
    </div>
  );
}
