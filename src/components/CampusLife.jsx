/**
 * Illustrated campus life for the isometric map: children playing at Smart Start,
 * Montessori nursery circle time, cricket at Super Kings Academy, and students
 * around the other institutions. Everything is drawn in flat SVG and gently
 * animated with SMIL (<animate*>), and returned as depth-sorted scene items so
 * buildings in front correctly overlap the people behind them.
 */
import { iso, poly, pts, step } from "./iso";

const SKIN = ["#8a5a3c", "#a26a45", "#7a4b30", "#b67b52", "#94603f"];
const HAIR = "#1d1915";

/* ---------- a single person (screen space, feet at 0,0) ---------- */
function Person({ shirt, bottom, skin = SKIN[0], girl = false, dress = false, pose = "stand", s = 1, wave = false, cap }) {
  const hairCol = cap || HAIR;
  if (pose === "sit") {
    return (
      <g transform={`scale(${s})`}>
        <ellipse cx="0" cy="0.4" rx="2.8" ry="0.9" fill="#00284a" opacity="0.14" />
        <rect x="-2.3" y="-2.1" width="4.6" height="2.1" rx="1" fill={bottom} />
        <rect x="-1.6" y="-5.6" width="3.2" height="3.7" rx="0.9" fill={shirt} />
        {wave ? <line x1="1.5" y1="-5" x2="2.5" y2="-8.4" stroke={skin} strokeWidth="0.8" strokeLinecap="round" /> : <line x1="1.5" y1="-5" x2="2.1" y2="-2.6" stroke={skin} strokeWidth="0.8" strokeLinecap="round" />}
        <line x1="-1.5" y1="-5" x2="-2.1" y2="-2.6" stroke={skin} strokeWidth="0.8" strokeLinecap="round" />
        <circle cx="0" cy="-7.3" r="1.85" fill={skin} />
        <path d="M-1.9 -7.4 A1.9 1.9 0 0 1 1.9 -7.4 Q0 -8.2 -1.9 -7.4Z" fill={hairCol} />
        {girl && <><circle cx="-2" cy="-7.1" r="0.65" fill={HAIR} /><circle cx="2" cy="-7.1" r="0.65" fill={HAIR} /></>}
      </g>
    );
  }
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx="0" cy="0.3" rx="2.1" ry="0.7" fill="#00284a" opacity="0.15" />
      {!dress && (
        <>
          <rect x="-1.15" y="-3" width="0.9" height="3" fill={skin} />
          <rect x="0.25" y="-3" width="0.9" height="3" fill={skin} />
          <rect x="-1.4" y="-0.55" width="1.2" height="0.6" rx="0.25" fill="#1d2433" />
          <rect x="0.2" y="-0.55" width="1.2" height="0.6" rx="0.25" fill="#1d2433" />
        </>
      )}
      {dress ? (
        <path d="M-1.6 -4.8 L1.6 -4.8 L2.4 -0.4 L-2.4 -0.4 Z" fill={bottom} />
      ) : girl ? (
        <path d="M-1.5 -4.7 L1.5 -4.7 L2.1 -2.6 L-2.1 -2.6 Z" fill={bottom} />
      ) : (
        <rect x="-1.5" y="-4.7" width="3" height="1.9" rx="0.4" fill={bottom} />
      )}
      <rect x="-1.6" y="-7.7" width="3.2" height="3.4" rx="0.9" fill={shirt} />
      <line x1="-1.6" y1="-7.1" x2="-2.4" y2="-4.7" stroke={skin} strokeWidth="0.8" strokeLinecap="round" />
      {wave
        ? <line x1="1.6" y1="-7.1" x2="2.7" y2="-9.9" stroke={skin} strokeWidth="0.8" strokeLinecap="round" />
        : <line x1="1.6" y1="-7.1" x2="2.4" y2="-4.7" stroke={skin} strokeWidth="0.8" strokeLinecap="round" />}
      <circle cx="0" cy="-9.5" r="1.9" fill={skin} />
      <path d="M-1.95 -9.6 A1.95 1.95 0 0 1 1.95 -9.6 Q0 -10.5 -1.95 -9.6Z" fill={hairCol} />
      {girl && !cap && <><circle cx="-2.1" cy="-9.3" r="0.7" fill={HAIR} /><circle cx="2.1" cy="-9.3" r="0.7" fill={HAIR} /></>}
    </g>
  );
}

/* position a person at a world point, with optional bob / walk animation */
function At({ x, y, z = 0, children, bob, walk, dur = 3, begin = "0s" }) {
  const [u, v] = iso(x, y, z);
  return (
    <g transform={`translate(${u.toFixed(1)} ${v.toFixed(1)})`}>
      <g>
        {walk && (
          <animateTransform attributeName="transform" type="translate" values={`0 0; ${step(walk[0], walk[1]).join(" ")}; 0 0`} dur={`${dur}s`} begin={begin} repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" />
        )}
        <g>
          {bob && <animateTransform attributeName="transform" type="translate" values="0 0; 0 -1.1; 0 0" dur={`${bob}s`} begin={begin} repeatCount="indefinite" />}
          {children}
        </g>
      </g>
    </g>
  );
}

const ring = (cx, cy, rx, ry, n = 40) => Array.from({ length: n }, (_, i) => iso(cx + rx * Math.cos((i / n) * Math.PI * 2), cy + ry * Math.sin((i / n) * Math.PI * 2)));
const pathOf = (screenPts, close) => screenPts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") + (close ? "Z" : "");

/* ======================= Smart Start playground ======================= */
function Playground() {
  const SS = { shirt: "#7fbbea", bottom: "#1f3f7a" };
  const parts = [];
  // soft play surface + sand pit
  parts.push(<polygon key="pad" points={poly([246, -66], [287, -66], [287, -2], [246, -2])} fill="#ffe4b8" stroke="#f6c37a" strokeWidth="1" />);
  parts.push(<polygon key="pad2" points={poly([249, -63], [284, -63], [284, -5], [249, -5])} fill="none" stroke="#ffffff" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.8" />);
  parts.push(<polygon key="sand" points={pts(ring(274, -52, 6, 5))} fill="#f3d59a" stroke="#e2b96a" strokeWidth="0.8" />);
  ["#ef5b5b", "#38b6e8", "#fdc72f"].forEach((c, i) => {
    const [u, v] = iso(271 + i * 3, -53 + (i % 2) * 2, 0.6);
    parts.push(<rect key={"blk" + i} x={u - 1.2} y={v - 1.2} width="2.4" height="2.4" rx="0.4" fill={c} />);
  });

  // slide: ladder + platform + chute (chute runs west, i.e. left on screen)
  const post = (x, y, h, k) => { const [a, b] = iso(x, y, 0), [c, d] = iso(x, y, h); return <line key={k} x1={a} y1={b} x2={c} y2={d} stroke="#003a65" strokeWidth="1.2" strokeLinecap="round" />; };
  parts.push(post(266, -48, 9, "p1"), post(269, -48, 9, "p2"), post(266, -44, 9, "p3"), post(269, -44, 9, "p4"));
  for (let z = 2; z <= 8; z += 2) { const [a, b] = iso(269, -48, z), [c, d] = iso(269, -44, z); parts.push(<line key={"r" + z} x1={a} y1={b} x2={c} y2={d} stroke="#003a65" strokeWidth="0.8" />); }
  parts.push(<polygon key="plat" points={poly([266, -48, 9], [269, -48, 9], [269, -44, 9], [266, -44, 9])} fill="#fdc72f" stroke="#e9b210" strokeWidth="0.6" />);
  parts.push(<polygon key="roof" points={pts([iso(265.5, -48.5, 13), iso(269.5, -48.5, 13), iso(269.5, -43.5, 13), iso(265.5, -43.5, 13)])} fill="#ef5b5b" />);
  parts.push(post(265.5, -48.5, 13, "rp1"), post(269.5, -43.5, 13, "rp2"));
  const [t1u, t1v] = iso(266, -46, 9), [b1u, b1v] = iso(255, -46, 0.5);
  parts.push(<line key="chute" x1={t1u} y1={t1v} x2={b1u} y2={b1v} stroke="#38b6e8" strokeWidth="4" strokeLinecap="round" />);
  parts.push(<line key="chute2" x1={t1u} y1={t1v - 0.6} x2={b1u} y2={b1v - 0.6} stroke="#a8e2fa" strokeWidth="1.4" strokeLinecap="round" />);
  // child sliding down
  parts.push(
    <g key="slider">
      <animateMotion path={`M${t1u.toFixed(1)} ${(t1v - 0.6).toFixed(1)} L${b1u.toFixed(1)} ${(b1v - 0.6).toFixed(1)}`} dur="2.6s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.3;0.7;1" calcMode="linear" />
      <Person pose="sit" wave {...SS} skin={SKIN[1]} />
    </g>
  );
  // child climbing the ladder
  parts.push(<At key="climb" x={270} y={-46} z={4}><Person {...SS} skin={SKIN[2]} girl wave /></At>);

  // swing set (bar runs north-south, child swings east-west)
  const sx = 280, syA = -28, syB = -14, top = 11;
  [[sx - 2.5, syA], [sx + 2.5, syA], [sx - 2.5, syB], [sx + 2.5, syB]].forEach(([x, y], i) => {
    const [a, b] = iso(x, y, 0), [c, d] = iso(sx, y, top);
    parts.push(<line key={"sw" + i} x1={a} y1={b} x2={c} y2={d} stroke="#003a65" strokeWidth="1.2" strokeLinecap="round" />);
  });
  { const [a, b] = iso(sx, syA, top), [c, d] = iso(sx, syB, top); parts.push(<line key="bar" x1={a} y1={b} x2={c} y2={d} stroke="#fdc72f" strokeWidth="1.6" strokeLinecap="round" />); }
  const [mu, mv] = iso(sx, (syA + syB) / 2, top);
  parts.push(
    <g key="swing">
      <animateTransform attributeName="transform" type="rotate" values={`-26 ${mu.toFixed(1)} ${mv.toFixed(1)}; 26 ${mu.toFixed(1)} ${mv.toFixed(1)}; -26 ${mu.toFixed(1)} ${mv.toFixed(1)}`} dur="2.4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" />
      <line x1={mu - 1.6} y1={mv} x2={mu - 1.6} y2={mv + 7.5} stroke="#5a6b80" strokeWidth="0.5" />
      <line x1={mu + 1.6} y1={mv} x2={mu + 1.6} y2={mv + 7.5} stroke="#5a6b80" strokeWidth="0.5" />
      <rect x={mu - 2.2} y={mv + 7.3} width="4.4" height="0.9" rx="0.4" fill="#ef5b5b" />
      <g transform={`translate(${mu.toFixed(1)} ${(mv + 7.6).toFixed(1)})`}><Person pose="sit" {...SS} skin={SKIN[3]} girl /></g>
    </g>
  );

  // two children chasing each other around a loop
  const loop = pathOf(ring(259, -20, 7, 6, 24), true);
  ["0s", "-1.6s"].forEach((b, i) => parts.push(
    <g key={"run" + i}>
      <animateMotion path={loop} dur="3.2s" begin={b} repeatCount="indefinite" />
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 -1.2;0 0" dur="0.4s" repeatCount="indefinite" /><Person {...SS} skin={SKIN[i]} girl={i === 1} /></g>
    </g>
  ));
  // ball game
  const [bu, bv] = iso(256, -58, 0);
  parts.push(<At key="k1" x={251} y={-56}><Person {...SS} skin={SKIN[4]} wave /></At>);
  parts.push(<At key="k2" x={261} y={-61}><Person {...SS} skin={SKIN[1]} girl /></At>);
  parts.push(
    <circle key="ball" cx={bu} cy={bv - 2} r="1.5" fill="#ef5b5b" stroke="#fff" strokeWidth="0.4">
      <animate attributeName="cy" values={`${(bv - 1.6).toFixed(1)};${(bv - 10).toFixed(1)};${(bv - 1.6).toFixed(1)}`} dur="1s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.2 0.6 0.4 1;0.6 0 0.8 0.4" />
    </circle>
  );
  // teacher watching
  parts.push(<At key="teacher" x={249} y={-34}><Person shirt="#e05a7a" bottom="#e05a7a" dress s={1.3} skin={SKIN[2]} girl /></At>);
  return <g className="cm-life">{parts}</g>;
}

/* ======================= Montessori circle time ======================= */
function MontessoriLawn() {
  const MO = { shirt: "#5fb3a1", bottom: "#2f6f63" };
  const parts = [];
  const cx = 32, cy = 16;
  parts.push(<polygon key="mat" points={pts(ring(cx, cy, 15, 12))} fill="#d6efe8" stroke="#9fd3c5" strokeWidth="1" />);
  parts.push(<polygon key="mat2" points={pts(ring(cx, cy, 11, 8.5))} fill="none" stroke="#ffffff" strokeWidth="0.8" strokeDasharray="2 2.5" />);
  // flower bed
  [["#ef5b5b", 4, 30], ["#fdc72f", 4, 24], ["#e05a7a", 4, 18], ["#fdc72f", 54, 4], ["#ef5b5b", 54, 10]].forEach(([c, x, y], i) => {
    const [u, v] = iso(x, y, 0);
    parts.push(<g key={"fl" + i}><circle cx={u} cy={v - 1.2} r="1.3" fill={c} /><circle cx={u} cy={v - 1.2} r="0.45" fill="#fff" /></g>);
  });
  // children sitting in a ring (back half first for correct overlap)
  const kids = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 + 0.3;
    return { x: cx + 10 * Math.cos(a), y: cy + 7.5 * Math.sin(a), i };
  }).sort((p, q) => (p.x - p.y) - (q.x - q.y));
  kids.forEach(({ x, y, i }) =>
    parts.push(<At key={"mk" + i} x={x} y={y} bob={i % 3 === 0 ? 1.6 : 0} begin={`-${i * 0.3}s`}><Person pose="sit" {...MO} skin={SKIN[i % 5]} girl={i % 2 === 0} wave={i === 2 || i === 6} /></At>)
  );
  // teacher in the middle with a picture book
  parts.push(
    <At key="mt" x={cx} y={cy}>
      <Person shirt="#7d6bb3" bottom="#7d6bb3" dress s={1.3} skin={SKIN[1]} girl wave />
      <rect x="2.4" y="-14" width="3.6" height="2.8" fill="#fdc72f" stroke="#003a65" strokeWidth="0.4" />
    </At>
  );
  // a little line of children holding hands, walking with a teacher
  const line = [0, 3.5, 7, 10.5];
  parts.push(
    <At key="walkers" x={0} y={0} walk={[30, 0]} dur={10}>
      <g>
        {line.map((x, i) => {
          const [u, v] = iso(x, -8, 0);
          return <g key={i} transform={`translate(${u.toFixed(1)} ${v.toFixed(1)})`}><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -0.8;0 0" dur="0.5s" begin={`-${i * 0.12}s`} repeatCount="indefinite" /><Person {...MO} skin={SKIN[(i + 2) % 5]} girl={i % 2 === 1} /></g></g>;
        })}
        {(() => { const [u, v] = iso(15, -8, 0); return <g transform={`translate(${u.toFixed(1)} ${v.toFixed(1)})`}><Person shirt="#e05a7a" bottom="#e05a7a" dress s={1.3} skin={SKIN[0]} girl /></g>; })()}
        {(() => { const [a, b] = iso(0, -8, 4.6), [c, d] = iso(15, -8, 4.6); return <line x1={a} y1={b} x2={c} y2={d} stroke="#8a5a3c" strokeWidth="0.5" opacity="0.6" />; })()}
      </g>
    </At>
  );
  return <g className="cm-life">{parts}</g>;
}

/* ======================= Cricket at Super Kings ======================= */
function CricketPlayers() {
  const W = { shirt: "#f4f6fa", bottom: "#e3e8f0", cap: "#003a65" };
  const cx = -230, cy = 215;
  const parts = [];
  // batsman with bat
  parts.push(<At key="bat" x={cx} y={cy - 9}><Person {...W} skin={SKIN[0]} /><line x1="2.2" y1="-5" x2="4.4" y2="-0.6" stroke="#c99a5b" strokeWidth="1.1" strokeLinecap="round" /></At>);
  parts.push(<At key="keep" x={cx} y={cy - 14}><Person pose="sit" {...W} skin={SKIN[2]} /></At>);
  // bowler running in
  parts.push(<At key="bowl" x={cx} y={cy + 13} walk={[0, -7]} dur={2.4}><Person {...W} skin={SKIN[1]} wave /></At>);
  // ball travelling down the pitch
  const [a, b] = iso(cx, cy + 9, 3), [c, d] = iso(cx, cy - 8, 1);
  parts.push(<circle key="ball" r="0.9" fill="#d64534"><animateMotion path={`M${a.toFixed(1)} ${b.toFixed(1)} L${c.toFixed(1)} ${d.toFixed(1)}`} dur="2.4s" keyPoints="0;0;1;1" keyTimes="0;0.55;0.85;1" calcMode="linear" repeatCount="indefinite" /></circle>);
  [[cx + 28, cy + 10], [cx - 30, cy - 12], [cx + 20, cy - 26], [cx - 20, cy + 28]].forEach(([x, y], i) =>
    parts.push(<At key={"f" + i} x={x} y={y} bob={1.8} begin={`-${i * 0.4}s`}><Person {...W} skin={SKIN[(i + 3) % 5]} /></At>)
  );
  return <g className="cm-life">{parts}</g>;
}

/* ======================= students around other buildings ======================= */
function Group({ people }) {
  return <g className="cm-life">{people.map((p, i) => <At key={i} {...p.at}><Person {...p.person} /></At>)}</g>;
}

/* Tree-free zones so trees never grow through play areas or groups */
export const lifeZones = [
  { x0: 243, x1: 290, y0: -70, y1: 2 },     // Smart Start playground
  { x0: -4, x1: 62, y0: -14, y1: 36 },     // Montessori lawn & walking line
  { x0: -230, x1: -186, y0: -60, y1: -24 }, // Matric students
  { x0: -30, x1: 6, y0: -262, y1: -232 },   // Girls school group
  { x0: -12, x1: 28, y0: -176, y1: -156 },  // Nursing students
  { x0: 108, x1: 150, y0: -66, y1: -46 },   // Performing Arts dancers
  { x0: -264, x1: -226, y0: 44, y1: 72 },   // CBSE students
  { x0: -226, x1: -168, y0: -134, y1: -102 },   // Ritz Bistro & Cafe + outdoor tables
];

/* All life groups as depth-sorted scene items */
export function campusLifeItems() {
  const MAT = { shirt: "#9cc3ea", bottom: "#1f3f7a" };
  const GIRL = { shirt: "#a9bccf", bottom: "#2c3e5a", girl: true };
  const NUR = { shirt: "#ffffff", bottom: "#f3a6bf", girl: true, dress: true };
  const CB = { shirt: "#d9e6f3", bottom: "#5a6b80" };
  const DAN = { shirt: "#f08a3c", bottom: "#fdc72f", girl: true, dress: true };
  return [
    { depth: 266 - (-34) + 2, el: <Playground key="life-play" /> },
    { depth: 32 - 16 + 30, el: <MontessoriLawn key="life-mont" /> },
    { depth: -230 - 215 - 199, el: <CricketPlayers key="life-cricket" /> },
    {
      depth: -210 - (-42), el: (
        <g key="life-matric">
          <At x={-224} y={-48} walk={[18, 4]} dur={7}><g><Person {...MAT} skin={SKIN[0]} /><g transform="translate(5 0)"><Person {...MAT} skin={SKIN[3]} girl /></g></g></At>
          <At x={-214} y={-34} walk={[14, -3]} dur={6} begin="-2s"><g><Person {...MAT} skin={SKIN[1]} /><g transform="translate(5 1)"><Person {...MAT} skin={SKIN[4]} /></g><g transform="translate(10 0)"><Person {...MAT} skin={SKIN[2]} girl wave /></g></g></At>
        </g>
      ),
    },
    {
      depth: -14 - (-247), el: (
        <Group key="life-girls" people={[
          { at: { x: -24, y: -246 }, person: { ...GIRL, skin: SKIN[1], wave: true } },
          { at: { x: -18, y: -250 }, person: { ...GIRL, skin: SKIN[3] } },
          { at: { x: -12, y: -244 }, person: { ...GIRL, skin: SKIN[0] } },
          { at: { x: -6, y: -251, bob: 1.4 }, person: { ...GIRL, skin: SKIN[4], wave: true } },
        ]} />
      ),
    },
    {
      depth: 8 - (-166), el: (
        <Group key="life-nursing" people={[
          { at: { x: -2, y: -166 }, person: { ...NUR, skin: SKIN[2] } },
          { at: { x: 6, y: -168 }, person: { ...NUR, skin: SKIN[0], wave: true } },
          { at: { x: 14, y: -164 }, person: { ...NUR, skin: SKIN[4] } },
          { at: { x: 22, y: -167, walk: [-6, 0], dur: 5 }, person: { ...NUR, skin: SKIN[1] } },
        ]} />
      ),
    },
    {
      depth: 128 - (-56), el: (
        <Group key="life-apaa" people={[
          { at: { x: 120, y: -56, bob: 0.9 }, person: { ...DAN, skin: SKIN[1], wave: true } },
          { at: { x: 130, y: -58, bob: 0.9, begin: "-0.45s" }, person: { ...DAN, skin: SKIN[3], wave: true } },
          { at: { x: 140, y: -55, bob: 0.9, begin: "-0.2s" }, person: { ...DAN, skin: SKIN[0], wave: true } },
        ]} />
      ),
    },
    {
      depth: -246 - 58, el: (
        <Group key="life-cbse" people={[
          { at: { x: -256, y: 56 }, person: { ...CB, skin: SKIN[0] } },
          { at: { x: -249, y: 60 }, person: { ...CB, skin: SKIN[2], girl: true, wave: true } },
          { at: { x: -242, y: 55, walk: [10, 6], dur: 6 }, person: { ...CB, skin: SKIN[4] } },
        ]} />
      ),
    },
  ];
}
