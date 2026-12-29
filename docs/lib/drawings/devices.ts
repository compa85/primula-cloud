import type { Faces, Iso } from './iso';

// The devices. Each one is drawn with its back corner at (x, y, z).
// Draw from bottom to top and from back to front: later shapes cover earlier ones.
type Device = (sc: Iso, x: number, y: number, z: number, faces?: Faces) => void;

export const server: Device = (sc, x, y, z, o) => {
  const f = sc.box(x, y, z, 96, 72, 16, o);
  f.left.row(6, 4, 13, 8, 4, 4).circle(80, 8, 1.6, 'k').circle(87, 8, 1.6);
  f.right.hatch(8, 4, 56, 8).rect(8, 4, 56, 8);
};

export const networkSwitch: Device = (sc, x, y, z, o) => {
  const f = sc.box(x, y, z, 96, 56, 12, o);
  f.left.row(6, 3.5, 5, 5, 10, 2).row(78, 3.5, 5, 5, 2, 2, 's fa');
  f.top.line(6, 50, 90, 50);
};

export const gateway: Device = (sc, x, y, z, o) => {
  const f = sc.box(x, y, z, 96, 56, 12, o);
  f.left.rect(6, 2.5, 9, 7, 's fa').row(22, 3.5, 5, 5, 6, 2).row(72, 3.5, 7, 5, 2, 3);
  f.top.circle(82, 14, 6).line(76, 14, 88, 14).line(82, 8, 82, 20);
};

export const nas: Device = (sc, x, y, z, o) => {
  const f = sc.box(x, y, z, 56, 64, 64, o);
  f.left.row(6, 6, 8.5, 44, 4, 3.33).circle(8, 57, 1.6, 'k').circle(15, 57, 1.6);
  for (let i = 0; i < 4; i++) f.left.line(8 + i * 11.83, 12, 12.5 + i * 11.83, 12);
  f.right.hatch(10, 10, 44, 24).rect(10, 10, 44, 24);
};

export const node: Device = (sc, x, y, z, o) => {
  const f = sc.box(x, y, z, 72, 48, 10, o);
  for (let v = 6; v <= 42; v += 4) f.top.line(8, v, 64, v);
  f.left.row(6, 2.5, 8, 5, 2, 3).circle(36, 5, 2).circle(44, 5, 2).rect(54, 2.5, 12, 5);
};

export const accessPoint: Device = (sc, x, y, z) => {
  sc.cyl(x + 30, y + 30, z, 30, 7, { rings: [[0.42, 's'], [0.1, 'k']] });
};

export const disk: Device = (sc, x, y, z) => {
  sc.cyl(x + 28, y + 28, z, 28, 48, { bands: [16, 32] });
};

export const cloud: Device = (sc, x, y, z, o) => {
  const f = sc.box(x, y, z, 88, 88, 5, o);
  const filled = o?.top === 'fa';
  f.top.path('M26 64A14 14 0 0 1 24 36A19 19 0 0 1 59 31A16.5 16.5 0 0 1 64 64Z', filled ? 's fo so' : 's fl');
};

export const container: Device = (sc, x, y, z, o) => {
  sc.wire(x, y, z, 56, 56, 56, 'back');
  const f = sc.box(x + 10, y + 10, z + 10, 36, 36, 36, { top: 'fa', ...o });
  f.left.line(0, 18, 36, 18);
  f.right.line(0, 18, 36, 18);
  sc.wire(x, y, z, 56, 56, 56, 'front');
};

export const laptop: Device = (sc, x, y, z, o) => {
  const f = sc.box(x, y, z, 64, 44, 3, o);
  f.top.rect(22, 30, 20, 9);
  for (let v = 8; v <= 24; v += 4) f.top.line(8, v, 56, v);
  const screen = sc.box(x, y, z + 3, 64, 3, 40, o);
  screen.left.rect(4, 4, 56, 32, 's fa').line(10, 12, 30, 12, 's so').line(10, 18, 44, 18, 's so').line(10, 24, 24, 24, 's so');
};
