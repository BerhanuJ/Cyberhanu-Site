import type { ReactNode } from "react";
import type { Cargo, Place, View } from "@/lib/certificates-lesson";

/*
 * The lesson's 3D diagram: boxes in a small world, projected onto an SVG. The camera only turns
 * between 0 and 90 degrees, so the top, front (z+) and left (x-) of a box are always the sides
 * that show.
 */

type Vec = [x: number, y: number, z: number];
export type Camera = { turn: number; width: number; height: number; centerY: number; phone: boolean };

const UNIT = 100;
const TILT = (33 * Math.PI) / 180;

const INK = "#101820";
const ROYAL = "#0000ff";
const RED = "#dc3a2a";
const ICE = "#b8d0de";
const MIST = "#f0f5f7";
const SLATE = "#354b60";

const spots: Record<Place, Vec> = {
  client: [-3.5, 0, 0],
  wifi: [0, 0, 0],
  attacker: [0.2, 0, 2.5],
  server: [3.5, 0, 0],
  authority: [0, 0, -2.6],
};

const names: Record<Place, [string, string]> = {
  client: ["You", "client"],
  wifi: ["Wi-Fi", "network"],
  attacker: ["Attacker", "in the middle"],
  server: ["Website", "server"],
  authority: ["Authority", "signs certificates"],
};

/** How high above its tile each thing's card floats. */
const tops: Record<Place, number> = { client: 1.55, wifi: 1.2, attacker: 1.55, server: 2.15, authority: 1.85 };

/** On phones these names would cover the thing in front of them, so they sit beside their tile. */
const beside: Partial<Record<Place, Vec>> = { server: [2.3, 0.4, -1.15], authority: [1.15, 0, -1.4] };

function projector({ turn, width, height, centerY }: Camera) {
  const a = (turn * Math.PI) / 180;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  const depth = ([x, , z]: Vec) => z * cos - x * sin;
  const point = (v: Vec): [number, number] => [
    Math.round((width / 2 + (v[0] * cos + v[2] * sin) * UNIT) * 10) / 10,
    Math.round((height * centerY + (depth(v) * Math.sin(TILT) - v[1] * Math.cos(TILT)) * UNIT) * 10) / 10,
  ];
  return { point, depth, path: (points: Vec[]) => points.map((p) => point(p).join(",")).join(" ") };
}

type Projector = ReturnType<typeof projector>;
type Faces = { top: string; front: string; side: string };

const white: Faces = { top: "#ffffff", front: MIST, side: ICE };
const dark: Faces = { top: "#2a3a4a", front: "#1b2733", side: INK };
const royal: Faces = { top: "#4a4aff", front: ROYAL, side: "#0000b8" };
const danger: Faces = { top: "#ffffff", front: "#ffffff", side: "#f0b5ae" };

/** A box standing on `at`, its middle in x and z. */
function Box({ p, at, size, faces }: { p: Projector; at: Vec; size: Vec; faces: Faces }) {
  const [x, y, z] = at;
  const [w, h, d] = [size[0] / 2, size[1], size[2] / 2];
  return (
    <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
      <polygon fill={faces.side} points={p.path([[x - w, y, z - d], [x - w, y, z + d], [x - w, y + h, z + d], [x - w, y + h, z - d]])} />
      <polygon fill={faces.front} points={p.path([[x - w, y, z + d], [x + w, y, z + d], [x + w, y + h, z + d], [x - w, y + h, z + d]])} />
      <polygon fill={faces.top} points={p.path([[x - w, y + h, z - d], [x + w, y + h, z - d], [x + w, y + h, z + d], [x - w, y + h, z + d]])} />
    </g>
  );
}

/** A flat rectangle facing front. */
function Panel({ p, x, y, z, w, h, fill }: { p: Projector; x: number; y: number; z: number; w: number; h: number; fill: string }) {
  return <polygon fill={fill} points={p.path([[x, y, z], [x + w, y, z], [x + w, y + h, z], [x, y + h, z]])} />;
}

/** A flat ellipse facing front. `from` and `to` are parts of a full turn. */
function round(x: number, y: number, z: number, rx: number, ry = rx, from = 0, to = 1): Vec[] {
  return Array.from({ length: 25 }, (_, i) => {
    const a = (from + ((to - from) * i) / 24) * Math.PI * 2;
    return [x + Math.cos(a) * rx, y + Math.sin(a) * ry, z];
  });
}

function Laptop({ p, at, faces, children }: { p: Projector; at: Vec; faces: Faces; children: (screen: Vec) => ReactNode }) {
  const [x, y, z] = at;
  return (
    <>
      <Box p={p} at={[x, y, z - 0.5]} size={[1.6, 1.15, 0.1]} faces={faces} />
      {children([x - 0.7, y + 0.18, z - 0.449])}
      <Box p={p} at={[x, y, z + 0.1]} size={[1.6, 0.1, 1.1]} faces={faces} />
      <polygon
        fill={SLATE}
        points={p.path([[x - 0.65, y + 0.1, z - 0.3], [x + 0.65, y + 0.1, z - 0.3], [x + 0.65, y + 0.1, z + 0.2], [x - 0.65, y + 0.1, z + 0.2]])}
      />
      <polygon
        fill={ICE}
        points={p.path([[x - 0.25, y + 0.1, z + 0.3], [x + 0.25, y + 0.1, z + 0.3], [x + 0.25, y + 0.1, z + 0.55], [x - 0.25, y + 0.1, z + 0.55]])}
      />
    </>
  );
}

function ClientScreen({ p, at: [x, y, z], screen }: { p: Projector; at: Vec; screen: View["screen"] }) {
  const bar = (dx: number, dy: number, w: number, h: number, fill: string) => (
    <Panel p={p} x={x + dx} y={y + dy} z={z} w={w} h={h} fill={fill} />
  );
  return (
    <>
      {bar(0, 0, 1.4, 0.87, screen === "blank" ? "#dae6ed" : "#ffffff")}
      {screen === "page" ? (
        <>
          {bar(0, 0.65, 1.4, 0.22, ROYAL)}
          {bar(0.12, 0.44, 0.75, 0.09, INK)}
          {bar(0.12, 0.28, 1.1, 0.07, ICE)}
          {bar(0.12, 0.14, 0.95, 0.07, ICE)}
        </>
      ) : null}
      {screen === "warning" ? (
        <>
          <polygon fill={RED} points={p.path([[x + 0.4, y + 0.24, z], [x + 1, y + 0.24, z], [x + 0.7, y + 0.8, z]])} />
          {bar(0.665, 0.42, 0.07, 0.2, "#ffffff")}
          {bar(0.665, 0.3, 0.07, 0.07, "#ffffff")}
          {bar(0.3, 0.09, 0.8, 0.07, SLATE)}
        </>
      ) : null}
    </>
  );
}

function Thing({ p, place, view }: { p: Projector; place: Place; view: View }) {
  const [x, , z] = spots[place];
  const y = 0.28;
  const at: Vec = [x, y, z];

  switch (place) {
    case "client":
      return (
        <Laptop p={p} at={at} faces={white}>
          {(screen) => <ClientScreen p={p} at={screen} screen={view.screen} />}
        </Laptop>
      );
    case "attacker":
      return (
        <Laptop p={p} at={at} faces={dark}>
          {([sx, sy, sz]) => {
            const cx = sx + 0.7;
            const cy = sy + 0.43;
            return (
              <>
                <Panel p={p} x={sx} y={sy} z={sz} w={1.4} h={0.87} fill={INK} />
                <polygon fill="#ffffff" points={p.path([...round(cx, cy - 0.22, sz, 0.5, 0.5, 0.07, 0.43), ...round(cx, cy + 0.22, sz, 0.5, 0.5, 0.57, 0.93)])} />
                <polygon fill={RED} points={p.path(round(cx, cy, sz, 0.2))} />
                <polygon fill={INK} points={p.path(round(cx, cy, sz, 0.08))} />
              </>
            );
          }}
        </Laptop>
      );
    case "wifi":
      return (
        <>
          <Box p={p} at={[x - 0.4, y + 0.2, z - 0.3]} size={[0.09, 0.7, 0.09]} faces={dark} />
          <Box p={p} at={[x + 0.4, y + 0.2, z - 0.3]} size={[0.09, 0.7, 0.09]} faces={dark} />
          <Box p={p} at={at} size={[1.2, 0.26, 0.8]} faces={white} />
          {[-0.35, -0.15, 0.05].map((dx) => (
            <Panel key={dx} p={p} x={x + dx} y={y + 0.09} z={z + 0.401} w={0.1} h={0.08} fill={ROYAL} />
          ))}
        </>
      );
    case "server":
      return (
        <>
          {[0, 1, 2].map((row) => (
            <g key={row}>
              <Box p={p} at={[x, y + row * 0.56, z]} size={[1.25, 0.56, 1.1]} faces={white} />
              <Panel p={p} x={x - 0.48} y={y + row * 0.56 + 0.2} z={z + 0.551} w={0.55} h={0.14} fill={SLATE} />
              <Panel p={p} x={x + 0.36} y={y + row * 0.56 + 0.2} z={z + 0.551} w={0.14} h={0.14} fill={ROYAL} />
            </g>
          ))}
        </>
      );
    case "authority":
      return (
        <>
          <Box p={p} at={at} size={[1.6, 0.16, 1.2]} faces={white} />
          <Box p={p} at={[x, y + 0.16, z - 0.1]} size={[1.2, 0.75, 0.7]} faces={{ ...dark, front: SLATE }} />
          {[-0.57, -0.19, 0.19, 0.57].map((dx) => (
            <Box key={dx} p={p} at={[x + dx, y + 0.16, z + 0.4]} size={[0.16, 0.75, 0.16]} faces={white} />
          ))}
          <Box p={p} at={[x, y + 0.91, z]} size={[1.6, 0.14, 1.2]} faces={white} />
          <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
            <polygon fill={ICE} points={p.path([[x - 0.8, y + 1.05, z - 0.6], [x - 0.8, y + 1.05, z + 0.6], [x, y + 1.5, z + 0.6], [x, y + 1.5, z - 0.6]])} />
            <polygon fill="#ffffff" points={p.path([[x + 0.8, y + 1.05, z - 0.6], [x + 0.8, y + 1.05, z + 0.6], [x, y + 1.5, z + 0.6], [x, y + 1.5, z - 0.6]])} />
            <polygon fill={ROYAL} points={p.path([[x - 0.8, y + 1.05, z + 0.6], [x + 0.8, y + 1.05, z + 0.6], [x, y + 1.5, z + 0.6]])} />
          </g>
        </>
      );
  }
}

function Package({ p, at, cargo }: { p: Projector; at: Vec; cargo: Cargo }) {
  const [x, y, z] = at;
  if (cargo === "locked") {
    const front = z + 0.301;
    return (
      <>
        <Box p={p} at={at} size={[0.6, 0.6, 0.6]} faces={royal} />
        <polyline fill="none" stroke="#ffffff" strokeWidth="5" points={p.path(round(x, y + 0.32, front, 0.1, 0.13, 0, 0.5))} />
        <Panel p={p} x={x - 0.16} y={y + 0.12} z={front} w={0.32} h={0.21} fill="#ffffff" />
      </>
    );
  }
  if (cargo === "cert" || cargo === "fake") {
    const front = z + 0.041;
    const color = cargo === "cert" ? ROYAL : RED;
    return (
      <>
        <Box p={p} at={at} size={[0.95, 0.72, 0.08]} faces={cargo === "cert" ? white : danger} />
        <Panel p={p} x={x - 0.38} y={y + 0.52} z={front} w={0.5} h={0.08} fill={INK} />
        <Panel p={p} x={x - 0.38} y={y + 0.36} z={front} w={0.4} h={0.06} fill={ICE} />
        <Panel p={p} x={x - 0.38} y={y + 0.22} z={front} w={0.32} h={0.06} fill={ICE} />
        <polygon fill={color} points={p.path(round(x + 0.24, y + 0.26, front, 0.14))} />
      </>
    );
  }
  const front = z + 0.041;
  return (
    <>
      <Box p={p} at={at} size={[0.95, 0.6, 0.08]} faces={white} />
      {cargo === "page" ? (
        <>
          <Panel p={p} x={x - 0.475} y={y + 0.42} z={front} w={0.95} h={0.18} fill={ROYAL} />
          <Panel p={p} x={x - 0.36} y={y + 0.25} z={front} w={0.7} h={0.06} fill={SLATE} />
          <Panel p={p} x={x - 0.36} y={y + 0.12} z={front} w={0.55} h={0.06} fill={ICE} />
        </>
      ) : (
        <polyline fill="none" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" points={p.path([[x - 0.475, y + 0.6, front], [x, y + 0.26, front], [x + 0.475, y + 0.6, front]])} />
      )}
    </>
  );
}

export type Traveller = { from: Place; to: Place; cargo: Cargo; text: string; progress: number };

/** The path the traffic takes, and the direct one it was pulled away from. */
function wires(places: Place[]): { real: [Place, Place][]; missed: [Place, Place][] } {
  if (places.includes("attacker")) return { real: [["client", "attacker"], ["attacker", "server"]], missed: [["client", "server"]] };
  if (places.includes("authority")) return { real: [["server", "authority"]], missed: [["client", "server"]] };
  return { real: [["client", "server"]], missed: [] };
}

export function Scene({ camera, places, view, traveller, title }: {
  camera: Camera;
  places: Place[];
  view: View;
  traveller?: Traveller;
  title: string;
}) {
  const p = projector(camera);
  const { real, missed } = wires(places);

  let packet: Vec | null = null;
  if (traveller) {
    const t = traveller.progress;
    const eased = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
    const [a, b] = [spots[traveller.from], spots[traveller.to]];
    packet = [a[0] + (b[0] - a[0]) * eased, 0.9 + Math.sin(eased * Math.PI) * 0.75, a[2] + (b[2] - a[2]) * eased];
  }

  const things: { key: string; depth: number; draw: ReactNode }[] = places.map((place) => ({
    key: place,
    depth: p.depth(spots[place]),
    draw: <Thing p={p} place={place} view={view} />,
  }));
  if (packet && traveller) {
    things.push({ key: "packet", depth: p.depth(packet) + 0.6, draw: <Package p={p} at={packet} cargo={traveller.cargo} /> });
  }
  things.sort((a, b) => a.depth - b.depth);

  const place = (v: Vec, dy = 0) => {
    const [x, y] = p.point(v);
    return { left: `${(x / camera.width) * 100}%`, top: `${((y + dy) / camera.height) * 100}%` };
  };

  /** Cards near a side stay whole. */
  const inside = (v: Vec) => {
    const { left, top } = place(v);
    const edge = camera.phone ? "4.4rem" : "5.5rem";
    return { left: `clamp(${edge}, ${left}, 100% - ${edge})`, top };
  };

  const line = ([from, to]: [Place, Place]) => p.path([spots[from], spots[to]]);
  const isBeside = (name: Place) =>
    camera.phone && (name === "authority" || (name === "server" && places.includes("attacker")));
  const grid = Array.from({ length: 21 }, (_, i) => i - 10);

  return (
    <>
      <svg className="scene-svg" viewBox={`0 0 ${camera.width} ${camera.height}`} role="img" aria-label={title}>
        <g className="scene-grid">
          {grid.map((i) => (
            <g key={i}>
              <polyline points={p.path([[i, 0, -10], [i, 0, 10]])} />
              <polyline points={p.path([[-10, 0, i], [10, 0, i]])} />
            </g>
          ))}
        </g>
        {missed.map((wire) => (
          <polyline key={wire.join()} className="scene-wire-missed" points={line(wire)} />
        ))}
        {real.map((wire) => (
          <g key={wire.join()}>
            <polyline className="scene-wire" points={line(wire)} />
            <polyline className={view.secure ? "scene-wire-fill is-secure" : "scene-wire-fill"} points={line(wire)} />
          </g>
        ))}
        {places.map((name) => {
          const [x, , z] = spots[name];
          const shadow: Vec[] = [[x - 1.05, 0, z + 1.35], [x + 1.35, 0, z + 1.35], [x + 1.35, 0, z - 1.05], [x - 1.05, 0, z - 1.05]];
          return (
            <g key={name}>
              <polygon fill={INK} opacity="0.9" points={p.path(shadow)} />
              <Box p={p} at={[x, 0, z]} size={[2.3, 0.28, 2.3]} faces={name === "attacker" ? { top: "#f6d3ce", front: RED, side: "#a92617" } : { top: "#ffffff", front: ICE, side: "#93b0c1" }} />
            </g>
          );
        })}
        {things.map(({ key, draw }) => (
          <g key={key}>{draw}</g>
        ))}
      </svg>

      {places.map((name) => (
        <p
          key={name}
          className="scene-name"
          data-place={name}
          data-beside={isBeside(name) || undefined}
          style={isBeside(name) ? place(beside[name] ?? spots[name]) : place(spots[name], UNIT * 1.02)}
        >
          <b>{names[name][0]}</b> <span>{names[name][1]}</span>
        </p>
      ))}
      {places.map((name) => {
        const says = view.says[name];
        if (!says) return null;
        const [x, , z] = spots[name];
        return (
          <p key={name} className="scene-says" data-place={name} data-tone={says.tone ?? "plain"} style={inside([x, tops[name], z])}>
            {says.text}
          </p>
        );
      })}
      {packet && traveller ? (
        <p className="scene-cargo" data-cargo={traveller.cargo} style={inside([packet[0], packet[1] + 0.8, packet[2]])}>
          {traveller.text}
        </p>
      ) : null}
    </>
  );
}
