// Shared isometric helpers for the campus illustration.
// world: x = metres east, y = metres north, z = metres up
export const C30 = Math.cos(Math.PI / 6);
export const S30 = 0.5;
export const iso = (x, y, z = 0) => [(x + y) * C30, (x - y) * S30 - z];
export const pts = (arr) => arr.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");
export const poly = (...corners) => pts(corners.map((c) => iso(...c)));
/* screen offset for a world-space step (used for walking/running animations) */
export const step = (dx, dy) => [((dx + dy) * C30).toFixed(1), ((dx - dy) * S30).toFixed(1)];
