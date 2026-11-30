import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Bank } from "@phosphor-icons/react/dist/csr/Bank";
import { Student } from "@phosphor-icons/react/dist/csr/Student";
import { Books } from "@phosphor-icons/react/dist/csr/Books";
import { Trophy } from "@phosphor-icons/react/dist/csr/Trophy";
import { Baby } from "@phosphor-icons/react/dist/csr/Baby";
import { Barbell } from "@phosphor-icons/react/dist/csr/Barbell";
import { FirstAid } from "@phosphor-icons/react/dist/csr/FirstAid";
import { MaskHappy } from "@phosphor-icons/react/dist/csr/MaskHappy";
import { PuzzlePiece } from "@phosphor-icons/react/dist/csr/PuzzlePiece";
import { GraduationCap } from "@phosphor-icons/react/dist/csr/GraduationCap";
import { MapPin } from "@phosphor-icons/react/dist/csr/MapPin";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { X } from "@phosphor-icons/react/dist/csr/X";
import { Play } from "@phosphor-icons/react/dist/csr/Play";
import { Pause } from "@phosphor-icons/react/dist/csr/Pause";
import { SkipBack } from "@phosphor-icons/react/dist/csr/SkipBack";
import { SkipForward } from "@phosphor-icons/react/dist/csr/SkipForward";
import { CheckCircle } from "@phosphor-icons/react/dist/csr/CheckCircle";
import { NavigationArrow } from "@phosphor-icons/react/dist/csr/NavigationArrow";
import { Hospital } from "@phosphor-icons/react/dist/csr/Hospital";
import { Coffee } from "@phosphor-icons/react/dist/csr/Coffee";
import { campusPlaces, campusRoads, campusBounds, tourStops, signNames } from "@/data/campusMap";
import { campusLifeItems, lifeZones } from "./CampusLife";
import "./campus-map.css";

export const MAP_ICONS = { Bank, Student, Books, Trophy, Baby, Barbell, FirstAid, MaskHappy, PuzzlePiece, GraduationCap, Hospital, Coffee };
const byId = Object.fromEntries(campusPlaces.map((p) => [p.id, p]));

/* ---------- isometric projection ----------
   world: x = metres east, y = metres north, z = metres up
   screen: north-east → right, south-east → down (viewer stands south-west) */
const C30 = Math.cos(Math.PI / 6);
const S30 = 0.5;
const iso = (x, y, z = 0) => [(x + y) * C30, (x - y) * S30 - z];
const pts = (arr) => arr.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");
const poly = (...corners) => pts(corners.map((c) => iso(...c)));

function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

/* Alagappa theme: cream-sage ground, navy board edges, gold lane lines */
const PALETTE = {
  ground: "#edf1df", groundEdge: "#d9dfc6", groundSide: "#003a65", groundSide2: "#00284a",
  road: "#d3dce8", roadEdge: "#ffffff", lane: "#fdc72f",
  wall: "#ffffff", roof: "#c5d1e0",
  window: "#034ea2", windowSide: "#023a7a",
  tree: "#3f8a63", treeLight: "#62aa80", treeShade: "#00284a",
  accent: "#003a65",
};

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c) => Math.max(0, Math.min(255, Math.round(c + (amt < 0 ? c * amt : (255 - c) * amt))));
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

/* A 3D box with optional window grid. Visible faces: south (left) + east (right) + top. */
function Box({ x, y, w, d, h, z = 0, wall = PALETTE.wall, roof = PALETTE.roof, windows = true, glass = false, accent }) {
  const x0 = x - w / 2, x1 = x + w / 2, y0 = y - d / 2, y1 = y + d / 2, zt = z + h;
  const els = [];
  els.push(<polygon key="s" points={poly([x0, y0, z], [x1, y0, z], [x1, y0, zt], [x0, y0, zt])} fill={wall} />);
  els.push(<polygon key="e" points={poly([x1, y0, z], [x1, y1, z], [x1, y1, zt], [x1, y0, zt])} fill={shade(wall, -0.13)} />);
  els.push(<polygon key="t" points={poly([x0, y0, zt], [x1, y0, zt], [x1, y1, zt], [x0, y1, zt])} fill={roof} />);
  const i = 1.6;
  els.push(<polygon key="ti" points={poly([x0 + i, y0 + i, zt], [x1 - i, y0 + i, zt], [x1 - i, y1 - i, zt], [x0 + i, y1 - i, zt])} fill={shade(roof, -0.07)} />);
  if (accent) {
    const b = 2;
    els.push(<polygon key="as" points={poly([x0, y0, zt - b], [x1, y0, zt - b], [x1, y0, zt], [x0, y0, zt])} fill={accent} />);
    els.push(<polygon key="ae" points={poly([x1, y0, zt - b], [x1, y1, zt - b], [x1, y1, zt], [x1, y0, zt])} fill={shade(accent, -0.2)} />);
  }
  if (windows) {
    const floorH = glass ? h : 7;
    const floors = Math.max(1, Math.floor((h - 2) / floorH));
    const addRow = (len, along, face) => {
      const cols = Math.max(1, Math.floor(len / (glass ? 9 : 7)));
      const sp = len / cols;
      for (let f = 0; f < floors; f++) {
        const t0 = z + 1.5 + f * floorH + (glass ? 1 : floorH * 0.28), t1 = t0 + (glass ? h - 4 : floorH * 0.46);
        for (let c = 0; c < cols; c++) {
          const a0 = c * sp + sp * 0.22, a1 = a0 + sp * 0.56;
          els.push(<polygon key={`${face}${f}-${c}`} points={poly(...along(a0, a1, t0, t1))} fill={face === "s" ? PALETTE.window : PALETTE.windowSide} opacity={glass ? 0.8 : 0.9} />);
        }
      }
    };
    addRow(w, (a0, a1, t0, t1) => [[x0 + a0, y0, t0], [x0 + a1, y0, t0], [x0 + a1, y0, t1], [x0 + a0, y0, t1]], "s");
    addRow(d, (a0, a1, t0, t1) => [[x1, y0 + a0, t0], [x1, y0 + a1, t0], [x1, y0 + a1, t1], [x1, y0 + a0, t1]], "e");
  }
  return <g>{els}</g>;
}

/* Name board painted in perspective on a south-facing wall.
   The matrix maps (metres along wall, metres down) onto the isometric face. */
function Signboard({ x0, y0, z0 = 0, along, width, top, height = 5.6, text, theme = "navy" }) {
  const [u0, v0] = iso(x0, y0, z0);
  const colors = theme === "play" ? { fill: "#38b6e8", text: "#ffffff" } : theme === "gold" ? { fill: "#fdc72f", text: "#051435" } : { fill: "#003a65", text: "#ffffff" };
  const fs = Math.min(3.2, height * 0.56);
  const natural = text.length * fs * 0.62;
  const fit = natural > width * 0.9;
  return (
    <g transform={`matrix(${C30} ${S30} 0 1 ${u0.toFixed(2)} ${v0.toFixed(2)})`} className="cm-sign">
      <rect x={along} y={-top} width={width} height={height} rx="0.7" fill={colors.fill} stroke="#fdc72f" strokeWidth="0.5" />
      <text
        x={along + width / 2}
        y={-top + height / 2 + fs * 0.36}
        textAnchor="middle"
        fontSize={fs}
        fontWeight="800"
        fill={colors.text}
        fontFamily="Inter, Arial, sans-serif"
        letterSpacing="0.15"
        {...(fit ? { textLength: width * 0.9, lengthAdjust: "spacingAndGlyphs" } : {})}
      >
        {text}
      </text>
    </g>
  );
}

function Shadow({ x, y, w, d, h }) {
  const o = h * 0.55;
  const x0 = x - w / 2, x1 = x + w / 2, y0 = y - d / 2, y1 = y + d / 2;
  return <polygon points={poly([x0, y0], [x1, y0], [x1 + o * 0.3, y0 + o], [x1 + o * 0.3, y1 + o], [x0 + o * 0.3, y1 + o], [x0, y1])} fill={PALETTE.treeShade} opacity="0.12" />;
}

function Building({ place }) {
  const [x, y] = place.pos;
  const s = place.shape;
  const sign = signNames[place.id];
  const parts = [];
  if (s.kind === "cricket") {
    const ring = (rx, ry) => pts(Array.from({ length: 48 }, (_, i) => iso(x + rx * Math.cos((i / 48) * Math.PI * 2), y + ry * Math.sin((i / 48) * Math.PI * 2))));
    parts.push(<polygon key="o" points={ring(s.rx + 3, s.ry + 3)} fill="#cfe2b8" />);
    parts.push(<polygon key="f" points={ring(s.rx, s.ry)} fill="#6aae55" stroke="#ffffff" strokeWidth="1.6" />);
    parts.push(<polygon key="i" points={ring(s.rx * 0.45, s.ry * 0.45)} fill="#78b962" stroke="#fdc72f" strokeWidth="1" strokeDasharray="3 3" />);
    parts.push(<polygon key="p" points={poly([x - 1.8, y - 11], [x + 1.8, y - 11], [x + 1.8, y + 11], [x - 1.8, y + 11])} fill="#d8b47a" />);
    parts.push(<Box key="pav" x={x - s.rx - 2} y={y - s.ry + 8} w={14} d={18} h={8} roof="#fdc72f" windows={false} accent={PALETTE.accent} />);
    // free-standing billboard on two posts at the south edge of the ground
    const bx0 = x - 24, by0 = y - s.ry - 7;
    [6, 42].forEach((a, i) => {
      const [p1u, p1v] = iso(bx0 + a, by0, 0), [p2u, p2v] = iso(bx0 + a, by0, 4);
      parts.push(<line key={"post" + i} x1={p1u} y1={p1v} x2={p2u} y2={p2v} stroke="#003a65" strokeWidth="1.4" />);
    });
    parts.push(<Signboard key="sign" x0={bx0} y0={by0} along={0} width={48} top={10.5} height={6.5} text={sign} theme="gold" />);
    return <g>{parts}</g>;
  }
  if (s.kind === "cafe") {
    const x0 = x - s.w / 2, x1 = x + s.w / 2, y0 = y - s.d / 2;
    parts.push(<Shadow key="sh" x={x} y={y} w={s.w} d={s.d} h={s.h} />);
    parts.push(<Box key="b" x={x} y={y} w={s.w} d={s.d} h={s.h} wall="#fff4e6" roof="#7a3b2e" accent="#7a3b2e" />);
    // striped awning over the south face
    const n = 8, aw = s.w / n;
    for (let i = 0; i < n; i++) {
      const a0 = x0 + i * aw, a1 = a0 + aw;
      parts.push(<polygon key={"aw" + i} points={poly([a0, y0, s.h - 3.4], [a1, y0, s.h - 3.4], [a1, y0 - 4, s.h - 5.8], [a0, y0 - 4, s.h - 5.8])} fill={i % 2 ? "#ffffff" : "#d64534"} />);
    }
    parts.push(<Signboard key="sg" x0={x0} y0={y0} along={3} width={s.w - 6} top={s.h - 0.6} height={2.6} text={sign} theme="gold" />);
    // outdoor tables with umbrellas
    [[x1 + 6, y0 + 2], [x1 + 13, y0 + 9], [x1 + 6, y0 + 15]].forEach(([tx, ty], i) => {
      const [u, v] = iso(tx, ty, 0), [tu, tv] = iso(tx, ty, 2.2), [pu, pv] = iso(tx, ty, 7);
      parts.push(
        <g key={"t" + i}>
          <ellipse cx={u} cy={v} rx="4" ry="2" fill="#00284a" opacity="0.12" />
          <line x1={u} y1={v} x2={pu} y2={pv} stroke="#5a6b80" strokeWidth="0.6" />
          <ellipse cx={tu} cy={tv} rx="2.4" ry="1.2" fill="#ffffff" stroke="#c9b98f" strokeWidth="0.4" />
          <path d={`M${pu - 5.5} ${pv + 2} Q${pu} ${pv - 3.5} ${pu + 5.5} ${pv + 2} Z`} fill={i === 1 ? "#fdc72f" : "#d64534"} />
        </g>
      );
    });
    return <g>{parts}</g>;
  }
  const wall = s.wall || (s.kind === "play" ? "#fff1c4" : s.kind === "heritage" ? "#f7f1df" : PALETTE.wall);
  const roof = s.kind === "play" ? "#fdc72f" : s.kind === "heritage" ? "#c9b98f" : PALETTE.roof;
  const main = { x, y, w: s.w, d: s.d, h: s.h, main: true };
  const blocks = [main];
  if (s.wing) blocks.push({ x: x + s.wing.dx, y: y + s.wing.dy, w: s.wing.w, d: s.wing.d, h: s.wing.h });
  blocks.sort((a, b) => (a.x - a.y) - (b.x - b.y));
  blocks.forEach((b, i) => parts.push(<Shadow key={"sh" + i} {...b} />));
  blocks.forEach((b, i) => {
    parts.push(<Box key={"b" + i} {...b} wall={wall} roof={roof} accent={s.accent || (s.kind === "play" ? "#38b6e8" : PALETTE.accent)} glass={s.kind === "glass"} />);
    if (b.main && sign && s.kind !== "heritage") {
      const bw = Math.min(b.w * 0.86, b.w - 6);
      parts.push(<Signboard key={"sg" + i} x0={b.x - b.w / 2} y0={b.y - b.d / 2} along={(b.w - bw) / 2} width={bw} top={b.h - 2.6} text={sign} theme={s.kind === "play" ? "play" : "navy"} />);
    }
  });
  if (s.kind === "heritage") {
    const x0 = x - s.w / 2, y0 = y - s.d / 2;
    for (let c = 0; c < 6; c++) {
      const cx = x0 + 10 + c * ((s.w - 20) / 5);
      parts.push(<polygon key={"c" + c} points={poly([cx - 1, y0 - 5, 0], [cx + 1, y0 - 5, 0], [cx + 1, y0 - 5, 14], [cx - 1, y0 - 5, 14])} fill="#ffffff" />);
    }
    parts.push(<polygon key="pt" points={poly([x0 + 7, y0 - 7, 14], [x0 + s.w - 7, y0 - 7, 14], [x0 + s.w - 7, y0, 14], [x0 + 7, y0, 14])} fill="#e7dcc0" />);
    parts.push(<polygon key="pf" points={poly([x0 + 7, y0 - 7, 12.2], [x0 + s.w - 7, y0 - 7, 12.2], [x0 + s.w - 7, y0 - 7, 14], [x0 + 7, y0 - 7, 14])} fill={PALETTE.accent} />);
    const bw = s.w * 0.84;
    parts.push(<Signboard key="sg" x0={x0} y0={y0} along={(s.w - bw) / 2} width={bw} top={s.h - 2.6} height={6} text={sign} />);
  }
  if (s.medical) {
    // red-cross sign standing on the roof
    const [u, v] = iso(x - s.w * 0.15, y, s.h + 7);
    parts.push(
      <g key="rx">
        <rect x={u - 6} y={v - 6} width="12" height="12" rx="2" fill="#ffffff" stroke="#d64534" strokeWidth="1" />
        <rect x={u - 1.6} y={v - 4.4} width="3.2" height="8.8" fill="#d64534" />
        <rect x={u - 4.4} y={v - 1.6} width="8.8" height="3.2" fill="#d64534" />
      </g>
    );
  }
  if (s.kind !== "play" && s.kind !== "glass") {
    parts.push(<Box key="ru" x={x + s.w * 0.2} y={y + s.d * 0.15} w={9} d={7} h={3.5} z={s.h} wall="#eef2f7" roof="#d5dde8" windows={false} />);
  }
  return <g>{parts}</g>;
}

function Tree({ x, y, r = 5, tone = 0 }) {
  const [u, v] = iso(x, y);
  return (
    <g>
      <ellipse cx={u + 2} cy={v + 1} rx={r * 0.9} ry={r * 0.45} fill={PALETTE.treeShade} opacity="0.12" />
      <rect x={u - 0.9} y={v - r * 0.9} width="1.8" height={r * 0.9} fill="#7a5a3a" />
      <circle cx={u} cy={v - r * 1.5} r={r} fill={tone ? shade(PALETTE.tree, -0.08) : PALETTE.tree} />
      <circle cx={u - r * 0.3} cy={v - r * 1.75} r={r * 0.62} fill={PALETTE.treeLight} />
    </g>
  );
}

function pinAnchor(place) {
  const s = place.shape;
  const h = s.kind === "cricket" ? 10 : s.h + (s.kind === "heritage" ? 4 : 2);
  return iso(place.pos[0], place.pos[1], h + 6);
}

function Pin({ place, active, onSelect }) {
  const [u, v] = pinAnchor(place);
  const Icon = MAP_ICONS[place.icon];
  const size = active ? 42 : 36;
  return (
    <g
      className={`cm-pin ${active ? "is-active" : ""}`}
      transform={`translate(${u.toFixed(1)} ${v.toFixed(1)})`}
      onClick={(e) => { e.stopPropagation(); onSelect(place.id); }}
      onMouseEnter={() => onSelect(place.id, true)}
      role="button"
      tabIndex={0}
      aria-label={`${place.n}. ${place.name}`}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onSelect(place.id)}
    >
      <g className="cm-pin-inner">
        <path d="M0 0 L-6 -10 L6 -10 Z" fill={active ? "#003a65" : "#ffffff"} stroke="#003a65" strokeWidth="1.5" />
        <rect x={-size / 2} y={-10 - size} width={size} height={size} rx="8" fill={active ? "#003a65" : "#ffffff"} stroke="#003a65" strokeWidth="1.8" />
        <Icon x={-size * 0.32} y={-10 - size * 0.82} size={size * 0.64} weight="duotone" color={active ? "#fdc72f" : "#034ea2"} />
        <circle cx={size / 2 - 1} cy={-10 - size + 1} r="9.5" fill="#fdc72f" stroke="#ffffff" strokeWidth="1.5" />
        <text x={size / 2 - 1} y={-10 - size + 5} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#051435" fontFamily="Inter, Arial, sans-serif">{place.n}</text>
      </g>
    </g>
  );
}

/* ---------- road network + routes (computed once) ----------
   Roads are axis-aligned segments. Nodes = endpoints, intersections and the
   nearest road point ("gate") for every building; edges join consecutive
   nodes along each road. Routes are shortest paths between gates. */
function buildRoutes() {
  const roads = campusRoads;
  const isH = (r) => r.y1 === r.y2;
  const lists = roads.map((r) => [{ x: r.x1, y: r.y1 }, { x: r.x2, y: r.y2 }]);
  roads.forEach((a, i) => roads.forEach((b, j) => {
    if (j <= i || isH(a) === isH(b)) return;
    const h = isH(a) ? a : b, v = isH(a) ? b : a;
    const X = v.x1, Y = h.y1;
    if (X >= Math.min(h.x1, h.x2) && X <= Math.max(h.x1, h.x2) && Y >= Math.min(v.y1, v.y2) && Y <= Math.max(v.y1, v.y2)) {
      lists[i].push({ x: X, y: Y }); lists[j].push({ x: X, y: Y });
    }
  }));
  const clamp = (n, a, b) => Math.max(Math.min(a, b), Math.min(Math.max(a, b), n));
  const gate = {};
  campusPlaces.forEach((p) => {
    let best = null;
    roads.forEach((r, i) => {
      const pt = isH(r) ? { x: clamp(p.pos[0], r.x1, r.x2), y: r.y1 } : { x: r.x1, y: clamp(p.pos[1], r.y1, r.y2) };
      // prefer the road in front of the building (south side, where its name board faces)
      const front = isH(r) && r.y1 < p.pos[1] ? 0.75 : 1;
      const d = Math.hypot(pt.x - p.pos[0], pt.y - p.pos[1]) * front;
      if (!best || d < best.d) best = { d, i, pt };
    });
    lists[best.i].push(best.pt);
    gate[p.id] = best.pt;
  });
  const key = (p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  const adj = new Map(), node = new Map();
  const link = (a, b) => {
    const ka = key(a), kb = key(b);
    if (ka === kb) return;
    node.set(ka, a); node.set(kb, b);
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (!adj.has(ka)) adj.set(ka, []);
    if (!adj.has(kb)) adj.set(kb, []);
    adj.get(ka).push([kb, d]); adj.get(kb).push([ka, d]);
  };
  lists.forEach((L, i) => {
    L.sort((a, b) => (isH(roads[i]) ? a.x - b.x : a.y - b.y));
    for (let k = 0; k < L.length - 1; k++) link(L[k], L[k + 1]);
  });
  const shortest = (from, to) => {
    const s = key(from), t = key(to);
    const dist = new Map([[s, 0]]), prev = new Map(), done = new Set();
    while (true) {
      let u = null, best = Infinity;
      for (const [k, d] of dist) if (!done.has(k) && d < best) { best = d; u = k; }
      if (u === null || u === t) break;
      done.add(u);
      for (const [v, w] of adj.get(u) || []) {
        const nd = best + w;
        if (nd < (dist.get(v) ?? Infinity)) { dist.set(v, nd); prev.set(v, u); }
      }
    }
    const path = [];
    for (let k = t; k; k = prev.get(k)) { path.unshift(node.get(k) || to); if (k === s) break; }
    return path;
  };
  const legs = [null];
  for (let i = 1; i < tourStops.length; i++) {
    const a = byId[tourStops[i - 1].id], b = byId[tourStops[i].id];
    const world = [{ x: a.pos[0], y: a.pos[1] }, ...shortest(gate[a.id], gate[b.id]), { x: b.pos[0], y: b.pos[1] }];
    const screen = world.map((p) => iso(p.x, p.y, 0.6));
    const cum = [0];
    for (let k = 1; k < screen.length; k++) cum.push(cum[k - 1] + Math.hypot(screen[k][0] - screen[k - 1][0], screen[k][1] - screen[k - 1][1]));
    legs.push({ screen, cum, len: cum[cum.length - 1], d: screen.map((p, k) => `${k ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") });
  }
  return legs;
}
const LEGS = buildRoutes();
const LIFE = campusLifeItems();
const pointAt = (leg, t) => {
  const target = leg.len * t;
  let k = 1;
  while (k < leg.cum.length - 1 && leg.cum[k] < target) k++;
  const seg = leg.cum[k] - leg.cum[k - 1] || 1;
  const f = Math.min(1, Math.max(0, (target - leg.cum[k - 1]) / seg));
  const a = leg.screen[k - 1], b = leg.screen[k];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
};

/* ---------- camera / tour timing ---------- */
const FULL = [-525, -330, 1060, 650];
const AR = FULL[2] / FULL[3];
const INTRO_MS = 3200;
const TRAVEL_MS = 3000;
const HOLD_MS = 5600;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function cameraFor(place) {
  const [u, v] = pinAnchor(place);
  const w = 520, h = w / AR;
  return [u - w * 0.58, v - h * 0.4, w, h];
}
function cameraForLeg(leg) {
  const xs = leg.screen.map((p) => p[0]), ys = leg.screen.map((p) => p[1]);
  const pad = 90;
  const minX = Math.min(...xs) - pad, maxX = Math.max(...xs) + pad, minY = Math.min(...ys) - pad - 40, maxY = Math.max(...ys) + pad;
  const w = Math.max(maxX - minX, (maxY - minY) * AR, 460), h = w / AR;
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  return [cx - w / 2, cy - h / 2, w, h];
}

export default function CampusMap({ theater = false, autoTour = false, onClose }) {
  const [active, setActive] = useState(null);
  const [hover, setHover] = useState(null);
  const [step, setStep] = useState(autoTour ? -1 : null); // null explore · -1 intro · 0..N-1 stops · N finale
  const [playing, setPlaying] = useState(autoTour);
  const [phase, setPhase] = useState({ step: null, value: "arrived" });
  const svgRef = useRef(null);
  const barRef = useRef(null);
  const routeRef = useRef(null);
  const markerRef = useRef(null);
  const vbRef = useRef([...FULL]);
  const anim = useRef(0);
  const clock = useRef({ start: 0, elapsed: 0 });
  const phaseRef = useRef("arrived");
  const { x0, x1, y0, y1 } = campusBounds;
  const touring = step !== null;
  const N = tourStops.length;
  const leg = touring && step >= 1 && step < N ? LEGS[step] : null;

  const flyTo = useCallback((target, ms) => {
    cancelAnimationFrame(anim.current);
    const from = [...vbRef.current];
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      const e = easeInOut(t);
      const vb = from.map((f, i) => f + (target[i] - f) * e);
      vbRef.current = vb;
      svgRef.current?.setAttribute("viewBox", vb.map((n) => n.toFixed(2)).join(" "));
      if (t < 1) anim.current = requestAnimationFrame(tick);
    };
    anim.current = requestAnimationFrame(tick);
  }, []);

  /* new step: reset phase and move the camera (overview of the route, or the building) */
  useEffect(() => {
    if (step === null) { flyTo(FULL, 900); return; }
    clock.current = { start: performance.now(), elapsed: 0 };
    const travelling = !!leg;
    phaseRef.current = travelling ? "travel" : "arrived";
    setPhase({ step, value: phaseRef.current });
    if (step === -1 || step === N) flyTo(FULL, 1600);
    else if (travelling) flyTo(cameraForLeg(leg), 1100);
    else flyTo(cameraFor(byId[tourStops[step].id]), 1500);
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  /* arrived at the institution: zoom in on it */
  useEffect(() => {
    if (phase.step === step && phase.value === "arrived" && leg) flyTo(cameraFor(byId[tourStops[step].id]), 1200);
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  /* single clock: draws the route, moves the marker, fills the progress bar, advances steps */
  useEffect(() => {
    if (step === null) return;
    let raf;
    const dur = step === -1 || step === N ? INTRO_MS : (leg ? TRAVEL_MS : 0) + HOLD_MS;
    if (playing) clock.current.start = performance.now() - clock.current.elapsed;
    const tick = (now) => {
      if (playing) clock.current.elapsed = now - clock.current.start;
      const el = clock.current.elapsed;
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(1, el / dur)})`;
      if (leg) {
        const rp = easeInOut(Math.min(1, Math.max(0, (el - 400) / (TRAVEL_MS - 600))));
        routeRef.current?.setAttribute("stroke-dashoffset", (leg.len * (1 - rp)).toFixed(1));
        const [mu, mv] = pointAt(leg, rp);
        markerRef.current?.setAttribute("transform", `translate(${mu.toFixed(1)} ${mv.toFixed(1)})`);
        if (el >= TRAVEL_MS && phaseRef.current !== "arrived") {
          phaseRef.current = "arrived";
          setPhase({ step, value: "arrived" });
        }
      }
      if (playing && el >= dur) {
        if (step >= N) { setStep(null); setPlaying(false); } else setStep(step + 1);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [step, playing, N, leg]);

  useEffect(() => () => cancelAnimationFrame(anim.current), []);

  useEffect(() => {
    if (!touring) return;
    const onKey = (e) => {
      if (e.key === " " && theater) { e.preventDefault(); setPlaying((p) => !p); }
      else if (e.key === "ArrowRight") setStep((s) => Math.min(N, s + 1));
      else if (e.key === "ArrowLeft") setStep((s) => Math.max(-1, s - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [touring, theater, N]);

  const startTour = () => { setActive(null); setHover(null); setStep(-1); setPlaying(true); };
  const exitTour = () => { setStep(null); setPlaying(false); onClose?.(); };

  const select = (id, isHover) => {
    if (touring) return;
    if (isHover) setHover(id);
    else setActive((a) => (a === id ? null : id));
  };
  const arrived = touring && step >= 0 && step < N && phase.step === step && phase.value === "arrived";
  const tourId = touring && step >= 0 && step < N ? tourStops[step].id : null;
  const hotId = (arrived && tourId) || (!touring && (active || hover)) || null;
  const current = !touring && campusPlaces.find((p) => p.id === (active || hover));

  const trees = useMemo(() => {
    const rand = rng(20251130);
    const out = [];
    const blocked = (tx, ty) => {
      for (const r of campusRoads) {
        const minx = Math.min(r.x1, r.x2) - 12, maxx = Math.max(r.x1, r.x2) + 12;
        const miny = Math.min(r.y1, r.y2) - 12, maxy = Math.max(r.y1, r.y2) + 12;
        if (tx > minx && tx < maxx && ty > miny && ty < maxy) return true;
      }
      for (const p of campusPlaces) {
        const s = p.shape;
        const [px, py] = p.pos;
        const hw = (s.rx || s.w / 2) + (s.wing ? Math.abs(s.wing.dx) + s.wing.w / 2 : 0) + 10;
        const hd = (s.ry || s.d / 2) + (s.wing ? Math.abs(s.wing.dy) + s.wing.d / 2 : 0) + (s.kind === "cricket" ? 18 : 10);
        if (Math.abs(tx - px) < hw && Math.abs(ty - py) < hd) return true;
      }
      for (const z of lifeZones) if (tx > z.x0 && tx < z.x1 && ty > z.y0 && ty < z.y1) return true;
      return tx < x0 + 8 || tx > x1 - 8 || ty < y0 + 8 || ty > y1 - 8;
    };
    for (let gx = x0; gx <= x1; gx += 17) {
      for (let gy = y0; gy <= y1; gy += 17) {
        const tx = gx + (rand() - 0.5) * 10, ty = gy + (rand() - 0.5) * 10;
        if (rand() < 0.42 && !blocked(tx, ty)) out.push({ x: tx, y: ty, r: 4 + rand() * 2.2, tone: rand() > 0.5 ? 1 : 0 });
      }
    }
    return out;
  }, [x0, x1, y0, y1]);

  const scene = useMemo(() => {
    const items = [
      ...trees.map((t, i) => ({ depth: t.x - t.y, el: <Tree key={"t" + i} {...t} /> })),
      ...LIFE,
      ...campusPlaces.map((p) => ({
        depth: p.pos[0] - p.pos[1] + (p.shape.kind === "cricket" ? -200 : 0),
        el: (
          <g key={p.id} className={`cm-bld ${hotId === p.id ? "is-hot" : ""}`} onClick={(e) => { e.stopPropagation(); select(p.id); }} onMouseEnter={() => !touring && setHover(p.id)} onMouseLeave={() => setHover(null)}>
            <Building place={p} />
          </g>
        ),
      })),
    ];
    return items.sort((a, b) => a.depth - b.depth).map((i) => i.el);
  }, [trees, hotId, touring]); // eslint-disable-line react-hooks/exhaustive-deps

  const plate = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const T = 14;
  const [, bottomV] = iso(x1, y0);
  const stop = arrived ? byId[tourId] : null;
  const stopData = arrived ? tourStops[step] : null;
  const nextName = touring && step >= 0 && step < N ? byId[tourStops[step].id].name : "";
  const trailUpTo = !touring ? 0 : step >= N ? N : Math.max(0, step);
  const startAt = byId[tourStops[0].id];
  const [su, sv] = iso(startAt.pos[0], startAt.pos[1], 0.6);

  return (
    <div className={`cm ${theater ? "cm-theater" : ""} ${touring ? "is-touring" : ""}`}>
      <div className="cm-stage" onMouseLeave={() => setHover(null)}>
        <svg ref={svgRef} viewBox={FULL.join(" ")} className="cm-svg" role="img" aria-label="Illustrated map of the Alagappa campus, Karaikudi" onClick={() => !touring && setActive(null)}>
          <polygon points={pts([iso(x0, y0), iso(x1, y0), [iso(x1, y0)[0], iso(x1, y0)[1] + T], [iso(x0, y0)[0], iso(x0, y0)[1] + T]])} fill={PALETTE.groundSide} />
          <polygon points={pts([iso(x1, y0), iso(x1, y1), [iso(x1, y1)[0], iso(x1, y1)[1] + T], [iso(x1, y0)[0], iso(x1, y0)[1] + T]])} fill={PALETTE.groundSide2} />
          <polygon points={pts([[iso(x0, y0)[0], iso(x0, y0)[1] + T - 3], [iso(x1, y0)[0], iso(x1, y0)[1] + T - 3], [iso(x1, y0)[0], iso(x1, y0)[1] + T], [iso(x0, y0)[0], iso(x0, y0)[1] + T]])} fill="#fdc72f" />
          <polygon points={pts([[iso(x1, y0)[0], iso(x1, y0)[1] + T - 3], [iso(x1, y1)[0], iso(x1, y1)[1] + T - 3], [iso(x1, y1)[0], iso(x1, y1)[1] + T], [iso(x1, y0)[0], iso(x1, y0)[1] + T]])} fill="#e9b210" />
          <polygon points={pts(plate.map(([x, y]) => iso(x, y)))} fill={PALETTE.ground} stroke={PALETTE.groundEdge} strokeWidth="2" />
          {campusRoads.map((r, i) => {
            const horiz = r.y1 === r.y2;
            const band = (half) => horiz
              ? poly([r.x1, r.y1 - half], [r.x2, r.y1 - half], [r.x2, r.y1 + half], [r.x1, r.y1 + half])
              : poly([r.x1 - half, r.y1], [r.x1 + half, r.y1], [r.x1 + half, r.y2], [r.x1 - half, r.y2]);
            const [a, b] = [iso(r.x1, r.y1), iso(r.x2, r.y2)];
            return (
              <g key={"r" + i}>
                <polygon points={band(9)} fill={PALETTE.roadEdge} />
                <polygon points={band(6.5)} fill={PALETTE.road} />
                <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={PALETTE.lane} strokeWidth="1.3" strokeDasharray="7 6" />
              </g>
            );
          })}

          {/* journey: completed legs (trail) + the leg being travelled now */}
          {touring && (
            <g className="cm-route">
              {LEGS.slice(1, trailUpTo).map((l, i) => (
                <path key={"trail" + i} d={l.d} className="cm-trail" />
              ))}
              {leg && (
                <>
                  <path d={leg.d} className="cm-route-glow" />
                  <path key={"leg" + step} ref={routeRef} d={leg.d} className="cm-route-line" strokeDasharray={leg.len.toFixed(1)} strokeDashoffset={leg.len.toFixed(1)} />
                </>
              )}
            </g>
          )}

          {scene}

          {[...campusPlaces].sort((a, b) => (a.pos[0] - a.pos[1]) - (b.pos[0] - b.pos[1])).map((p) => (
            <Pin key={p.id} place={p} active={hotId === p.id} onSelect={select} />
          ))}

          {/* start flag at the Trust Office + travelling marker */}
          {touring && (
            <g className="cm-start" transform={`translate(${su.toFixed(1)} ${(sv + 18).toFixed(1)})`}>
              <rect x="-26" y="-9" width="52" height="18" rx="9" fill="#fdc72f" stroke="#003a65" strokeWidth="1.4" />
              <text y="4" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#051435" fontFamily="Inter, Arial, sans-serif">START</text>
            </g>
          )}
          {leg && (
            <g ref={markerRef} className="cm-marker" transform={`translate(${leg.screen[0][0]} ${leg.screen[0][1]})`}>
              <circle r="14" className="cm-marker-pulse" />
              <circle r="8.5" fill="#003a65" stroke="#fdc72f" strokeWidth="3" />
              <circle r="2.6" fill="#ffffff" />
            </g>
          )}

          <g className="cm-title" transform="translate(500 -270)">
            <text textAnchor="end" fontFamily="Bitter, Georgia, serif" fontStyle="italic" fontWeight="800" fontSize="46" fill="#003a65">CAMPUS</text>
            <text textAnchor="end" y="46" fontFamily="Bitter, Georgia, serif" fontStyle="italic" fontWeight="800" fontSize="46" fill="#034ea2">MAP</text>
            <rect x="-120" y="58" width="120" height="4" rx="2" fill="#fdc72f" />
            <text textAnchor="end" y="82" fontFamily="Inter, Arial, sans-serif" fontWeight="600" fontSize="13" fill="#4c5a6a" letterSpacing="1.5">ALAGAPPAPURAM · KARAIKUDI</text>
          </g>
          <g transform={`translate(-430 ${bottomV - 40})`} className="cm-compass">
            <circle r="22" fill="#ffffff" stroke="#003a65" strokeWidth="1.5" />
            <path d={`M0 0 L${C30 * 16} ${-S30 * 16}`} stroke="#fdc72f" strokeWidth="3.4" strokeLinecap="round" />
            <path d={`M0 0 L${-C30 * 12} ${S30 * 12}`} stroke="#003a65" strokeWidth="3" strokeLinecap="round" />
            <text x={C30 * 27} y={-S30 * 27 + 4} fontSize="12" fontWeight="800" fill="#003a65" fontFamily="Inter, Arial, sans-serif" textAnchor="middle">N</text>
          </g>
        </svg>

        {current && (
          <div className="cm-card" role="dialog" aria-label={current.name}>
            <span className="cm-card-ic">{(() => { const I = MAP_ICONS[current.icon]; return <I size={24} weight="duotone" />; })()}</span>
            <div className="cm-card-body">
              <small>{current.n}. {current.type}</small>
              <strong>{current.name}</strong>
              <a href={current.href} target="_blank" rel="noopener noreferrer" className="cm-card-link">
                <MapPin size={15} weight="fill" /> Get directions <ArrowUpRight size={13} weight="bold" />
              </a>
            </div>
            {active && <button className="cm-card-close" onClick={() => setActive(null)} aria-label="Close"><X size={14} weight="bold" /></button>}
          </div>
        )}

        {!touring && (
          <button className="cm-play" onClick={startTour} aria-label="Play the campus tour">
            <span className="cm-play-ring"><Play size={22} weight="fill" /></span>
            <span className="cm-play-text"><strong>Campus Tour</strong><small>From the Trust to every institution</small></span>
          </button>
        )}

        {touring && (
          <>
            {(step === -1 || step === N) && (
              <div className="cm-tour-intro" key={"intro" + step}>
                <img src="/brand/mark.svg" alt="" />
                <h3>{step === -1 ? "Welcome to the Alagappa Campus" : "Journey complete!"}</h3>
                <p>
                  {step === -1
                    ? "Our tour starts at the Trust Office and travels the campus roads to every Alagappa institution."
                    : `You have visited all ${N} stops on the Alagappapuram campus. We look forward to welcoming you in person.`}
                </p>
              </div>
            )}

            {leg && phase.step === step && phase.value === "travel" && (
              <div className="cm-enroute" key={"en" + step}>
                <NavigationArrow size={16} weight="fill" />
                <span>On the way to</span>
                <strong>{nextName}</strong>
              </div>
            )}

            {stop && (
              <div className="cm-tour-card" key={stop.id}>
                {stopData.photo ? (
                  <div className="cm-tour-photo"><img src={stopData.photo} alt={stop.name} /></div>
                ) : (
                  <div className="cm-tour-photo cm-tour-photo-ic">{(() => { const I = MAP_ICONS[stop.icon]; return <I size={56} weight="duotone" />; })()}</div>
                )}
                <div className="cm-tour-body">
                  <small><span>{step + 1}</span> of {N} · {stop.name}</small>
                  <strong className="cm-tagline">{stopData.tagline}</strong>
                  <p>{stopData.text}</p>
                  <ul className="cm-highlights">
                    {stopData.highlights.map((h) => (
                      <li key={h}><CheckCircle size={16} weight="fill" /> {h}</li>
                    ))}
                  </ul>
                  <a href={stop.href} target="_blank" rel="noopener noreferrer" className="cm-card-link">
                    <MapPin size={15} weight="fill" /> Get directions <ArrowUpRight size={13} weight="bold" />
                  </a>
                </div>
              </div>
            )}

            <div className="cm-player" onClick={(e) => e.stopPropagation()}>
              <div className="cm-progress" aria-hidden="true">
                {Array.from({ length: N + 2 }, (_, i) => i - 1).map((i) => (
                  <span key={i} className={`cm-seg ${i < step ? "done" : ""}`} onClick={() => setStep(i)} title={i === -1 ? "Intro" : i === N ? "Finish" : byId[tourStops[i].id].name}>
                    {i === step && <i ref={barRef} />}
                  </span>
                ))}
              </div>
              <div className="cm-controls">
                <button onClick={() => setStep((s) => Math.max(-1, s - 1))} aria-label="Previous stop"><SkipBack size={18} weight="fill" /></button>
                <button className="cm-ctl-main" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause tour" : "Play tour"}>
                  {playing ? <Pause size={20} weight="fill" /> : <Play size={20} weight="fill" />}
                </button>
                <button onClick={() => setStep((s) => Math.min(N, s + 1))} aria-label="Next stop"><SkipForward size={18} weight="fill" /></button>
                <span className="cm-ctl-label">
                  {step === -1 ? "Introduction" : step === N ? "Journey complete" : `${step + 1} / ${N} · ${nextName}`}
                </span>
                <button className="cm-ctl-exit" onClick={exitTour} aria-label="Exit tour"><X size={16} weight="bold" /> {theater ? "Close" : "Exit tour"}</button>
              </div>
            </div>
          </>
        )}
      </div>

      {!theater && (
        <ol className="cm-legend" aria-label="Campus map legend">
          {campusPlaces.map((p) => {
            const Icon = MAP_ICONS[p.icon];
            const on = hotId === p.id;
            return (
              <li key={p.id}>
                <button
                  className={`cm-leg ${on ? "is-on" : ""}`}
                  onClick={(e) => {
                    if (touring) { setStep(tourStops.findIndex((t) => t.id === p.id)); return; }
                    select(p.id);
                    if (window.innerWidth < 1100) e.currentTarget.closest(".cm")?.querySelector(".cm-stage")?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  onMouseEnter={() => !touring && setHover(p.id)}
                  onMouseLeave={() => setHover(null)}
                  aria-pressed={active === p.id}
                >
                  <span className="cm-leg-n">{p.n}</span>
                  <span className="cm-leg-name">{p.name}<small>{p.type}</small></span>
                  <Icon size={20} weight="duotone" className="cm-leg-ic" />
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

/* Full-screen "video" player for the campus tour (opened from the hero). */
export function CampusTourModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="cm-modal" role="dialog" aria-modal="true" aria-label="Alagappa campus tour" onClick={onClose}>
      <div className="cm-modal-inner" onClick={(e) => e.stopPropagation()}>
        <CampusMap theater autoTour onClose={onClose} />
      </div>
    </div>
  );
}
