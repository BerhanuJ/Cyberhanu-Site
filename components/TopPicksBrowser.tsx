"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { picks, picksHref, pickTopics, type Pick, type PickTopicId } from "@/lib/top-picks";

const icons: Record<PickTopicId, ReactNode> = {
  phishing: <path d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7" />,
  passwords: <path d="M5 11h14v9.5H5zM8 11V7.5a4 4 0 0 1 8 0V11m-4 3.5v2.5" />,
  downloads: <path d="M12 3.5v11m-4.5-4.5 4.5 4.5 4.5-4.5M4 16.5v4h16v-4" />,
  "social-engineering": (
    <path d="M6.5 3.5 9 4l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5.5 2.5c0 1.5-1 3-3 3C10 20.5 3.5 14 3.5 6.5c0-2 1.5-3 3-3z" />
  ),
  updates: <path d="M20 12a8 8 0 0 1-14.5 4.6M4 12a8 8 0 0 1 14.5-4.6M18.5 3v4.5H14M5.5 21v-4.5H10" />,
  ai: <path d="M7 7h10v10H7zM10 7V3.5m4 3.5V3.5M10 20.5V17m4 3.5V17M7 10H3.5M7 14H3.5m17-4H17m3.5 4H17" />,
  learning: <path d="M12 5 2.5 9.5 12 14l9.5-4.5zM6.5 11.5v5c3 2.5 8 2.5 11 0v-5M21.5 9.5v6" />,
};

/** The topic buttons and cards for the topic in the address. */
export function TopPicksBrowser() {
  return <TopPicksView topic={useSearchParams().get("topic") ?? undefined} />;
}

export function TopPicksView({ topic }: { topic?: string }) {
  const views = [
    { id: "favorites", label: "Favorites", line: "My go-to picks", picks: picks.filter((pick) => pick.favorite) },
    ...pickTopics.map((item) => ({ ...item, picks: picks.filter((pick) => pick.topic === item.id) })),
  ].filter((item) => item.picks.length);
  const view = views.find((item) => item.id === topic);
  const favoritesFirst = [...picks].sort((a, b) => Number(b.favorite ?? false) - Number(a.favorite ?? false));

  return (
    <>
      <nav className="picks-topics" aria-label="Topics">
        <Link href={picksHref()} scroll={false} aria-current={view ? undefined : "true"}>
          All
        </Link>
        {views.map((item) => (
          <Link
            key={item.id}
            href={picksHref(item.id)}
            scroll={false}
            aria-current={item === view ? "true" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <h2 className={view ? "picks-line" : "sr-only"} aria-live="polite">
        {/* Headlines show in lowercase, except for "AI". */}
        {(view?.line ?? "All picks").split(/\b(AI)\b/).map((part) =>
          part === "AI" ? (
            <span className="keep-case" key={part}>
              {part}
            </span>
          ) : (
            part
          ),
        )}
      </h2>
      <ul className="picks-grid">
        {(view?.picks ?? favoritesFirst).map((pick) => (
          <PickCard key={pick.title} pick={pick} />
        ))}
      </ul>
    </>
  );
}

function PickCard({ pick }: { pick: Pick }) {
  return (
    <li className="pick-card" data-favorite={pick.favorite}>
      <div className="pick-card-top">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {icons[pick.topic]}
        </svg>
        {pick.link ? null : <span className="pick-card-sample">Sample</span>}
      </div>
      <div className="pick-card-text">
        <h3>{pick.title}</h3>
        <p>{pick.description}</p>
        <p className="pick-card-from">
          From {pick.from}
          {pick.partner ? " · Partner link" : ""}
        </p>
        {pick.link ? (
          <a className="pick-card-link" href={pick.link.href} target="_blank" rel={pick.partner ? "sponsored noopener" : "noopener"}>
            {pick.link.label} <OutArrow />
          </a>
        ) : (
          <span className="pick-card-link">
            Your link here <OutArrow />
          </span>
        )}
      </div>
    </li>
  );
}

function OutArrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </svg>
  );
}
