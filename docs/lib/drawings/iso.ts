// Generates the isometric illustrations (SVG) of Primula Cloud.
// True isometric projection (30°): x goes down to the right, y down to the left, z up.
// The classes get their colors from styles/drawings.css, so a drawing follows the theme.

type Point = [x: number, y: number, z: number];

/** fill of each face, as a CSS class */
export interface Faces {
  top?: string;
  left?: string;
  right?: string;
}

const C = Math.cos(Math.PI / 6);
const S = 0.5;
const n = (v: number) => String(Math.round(v * 100) / 100);
const esc = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const proj = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) * S - z];

/** one face of a solid: draw on it flat, the matrix projects it */
class Face {
  readonly w: number;
  readonly h: number;
  private readonly scene: Iso;
  private readonly matrix: string;
  private readonly marks: string[] = [];

  constructor(scene: Iso, o: Point, eu: Point, ev: Point, w: number, h: number) {
    const [e, f] = proj(...o);
    const [a, b] = proj(...eu);
    const [c, d] = proj(...ev);
    this.matrix = `matrix(${[a, b, c, d, e, f].map(n).join(' ')})`;
    this.w = w;
    this.h = h;
    this.scene = scene;
    scene.shapes.push(this);
  }

  rect(u: number, v: number, w: number, h: number, cls = 's') {
    this.marks.push(`<rect class="${cls}" x="${n(u)}" y="${n(v)}" width="${n(w)}" height="${n(h)}"/>`);
    return this;
  }

  line(u1: number, v1: number, u2: number, v2: number, cls = 's') {
    this.marks.push(`<line class="${cls}" x1="${n(u1)}" y1="${n(v1)}" x2="${n(u2)}" y2="${n(v2)}"/>`);
    return this;
  }

  circle(u: number, v: number, r: number, cls = 's') {
    this.marks.push(`<circle class="${cls}" cx="${n(u)}" cy="${n(v)}" r="${n(r)}"/>`);
    return this;
  }

  path(d: string, cls = 's') {
    this.marks.push(`<path class="${cls}" d="${d}"/>`);
    return this;
  }

  /** fills a rectangle of the face with diagonal lines */
  hatch(u = 0, v = 0, w = this.w, h = this.h) {
    const id = this.scene.useHatch();
    this.marks.push(`<rect x="${n(u)}" y="${n(v)}" width="${n(w)}" height="${n(h)}" fill="url(#${id})"/>`);
    return this;
  }

  /** a row of identical elements: ports, drive bays */
  row(u: number, v: number, w: number, h: number, count: number, gap: number, cls = 's') {
    for (let i = 0; i < count; i++) this.rect(u + i * (w + gap), v, w, h, cls);
    return this;
  }

  toString() {
    return `<g transform="${this.matrix}">${this.marks.join('')}</g>`;
  }
}

export interface IsoOptions {
  /** alternative text of the drawing */
  title?: string;
  pad?: number;
  /** prefix of the internal ids, needed when a page holds more than one drawing */
  idPrefix?: string;
}

export class Iso {
  readonly shapes: { toString(): string }[] = [];
  readonly title: string;
  private readonly pad: number;
  private readonly idPrefix: string;
  private hatched = false;
  private readonly bounds = [Infinity, Infinity, -Infinity, -Infinity];

  constructor({ title = '', pad = 12, idPrefix = 'pc' }: IsoOptions = {}) {
    this.title = title;
    this.pad = pad;
    this.idPrefix = idPrefix;
  }

  useHatch() {
    this.hatched = true;
    return `${this.idPrefix}-hatch`;
  }

  private include(X: number, Y: number) {
    const b = this.bounds;
    b[0] = Math.min(b[0], X);
    b[1] = Math.min(b[1], Y);
    b[2] = Math.max(b[2], X);
    b[3] = Math.max(b[3], Y);
  }

  private point(x: number, y: number, z: number) {
    const p = proj(x, y, z);
    this.include(...p);
    return p;
  }

  /** box: back corner at (x, y, z), width along x, depth along y, height along z */
  box(x: number, y: number, z: number, w: number, d: number, h: number, o: Faces = {}) {
    for (const a of [0, w]) for (const b of [0, d]) for (const c of [0, h]) this.point(x + a, y + b, z + c);

    const right = new Face(this, [x + w, y + d, z + h], [0, -1, 0], [0, 0, -1], d, h).rect(0, 0, d, h, `s ${o.right ?? 'fr'}`);
    const left = new Face(this, [x, y + d, z + h], [1, 0, 0], [0, 0, -1], w, h).rect(0, 0, w, h, `s ${o.left ?? 'fl'}`);
    const top = new Face(this, [x, y, z + h], [1, 0, 0], [0, 1, 0], w, d).rect(0, 0, w, d, `s ${o.top ?? 'ft'}`);
    return { top, left, right };
  }

  /** cylinder: base centered at (cx, cy, z), radius r, height h */
  cyl(cx: number, cy: number, z: number, r: number, h: number, o: { bands?: number[]; rings?: [number, string][] } = {}) {
    const rx = r * Math.SQRT2 * C;
    const ry = r * Math.SQRT2 * S;
    const [X, yTop] = proj(cx, cy, z + h);
    const yBottom = yTop + h;
    this.include(X - rx, yTop - ry);
    this.include(X + rx, yBottom + ry);

    const arc = `A${n(rx)} ${n(ry)} 0 0 0`;
    let s = `<path class="s fl" d="M${n(X - rx)} ${n(yTop)}V${n(yBottom)}${arc} ${n(X + rx)} ${n(yBottom)}V${n(yTop)}"/>`;
    for (const q of o.bands ?? [])
      s += `<path class="s" d="M${n(X - rx)} ${n(yBottom - q)}${arc} ${n(X + rx)} ${n(yBottom - q)}"/>`;
    s += `<ellipse class="s ft" cx="${n(X)}" cy="${n(yTop)}" rx="${n(rx)}" ry="${n(ry)}"/>`;
    for (const [k, cls] of o.rings ?? [])
      s += `<ellipse class="${cls}" cx="${n(X)}" cy="${n(yTop)}" rx="${n(rx * k)}" ry="${n(ry * k)}"/>`;
    this.shapes.push(s);
    return this;
  }

  /** segment in space: explosion lines, links */
  seg(a: Point, b: Point, cls = 's d') {
    const p = this.point(...a);
    const q = this.point(...b);
    this.shapes.push(`<line class="${cls}" x1="${n(p[0])}" y1="${n(p[1])}" x2="${n(q[0])}" y2="${n(q[1])}"/>`);
    return this;
  }

  /** wireframe outline of a volume */
  wire(x: number, y: number, z: number, w: number, d: number, h: number, part: 'back' | 'front') {
    const edges: Record<typeof part, [Point, Point][]> = {
      back: [
        [[x, y, z], [x + w, y, z]],
        [[x, y, z], [x, y + d, z]],
        [[x, y, z], [x, y, z + h]],
      ],
      front: [
        [[x + w, y, z], [x + w, y + d, z]],
        [[x, y + d, z], [x + w, y + d, z]],
        [[x + w, y + d, z], [x + w, y + d, z + h]],
        [[x + w, y, z], [x + w, y, z + h]],
        [[x, y + d, z], [x, y + d, z + h]],
        [[x, y, z + h], [x + w, y, z + h]],
        [[x, y, z + h], [x, y + d, z + h]],
        [[x + w, y, z + h], [x + w, y + d, z + h]],
        [[x, y + d, z + h], [x + w, y + d, z + h]],
      ],
    };
    for (const [a, b] of edges[part]) this.seg(a, b);
    return this;
  }

  /** ground grid */
  floor(x0: number, y0: number, x1: number, y1: number, step = 24) {
    for (let x = x0; x <= x1; x += step) this.seg([x, y0, 0], [x, y1, 0], 'g');
    for (let y = y0; y <= y1; y += step) this.seg([x0, y, 0], [x1, y, 0], 'g');
    return this;
  }

  /** label with a leader line */
  label(point: Point, text: string, side: 'l' | 'r' = 'r', length = 56) {
    const [X, Y] = this.point(...point);
    const k = side === 'r' ? 1 : -1;
    const X2 = X + k * length;
    const end = X2 + k * (text.length * 7 + 12);
    this.include(end, Y - 10);
    this.include(end, Y + 8);
    this.shapes.push(
      `<g class="l"><circle class="k" cx="${n(X)}" cy="${n(Y)}" r="2.25"/><path class="s" d="M${n(X)} ${n(Y)}H${n(X2)}"/>` +
        `<text class="t" x="${n(X2 + k * 8)}" y="${n(Y + 3.5)}" text-anchor="${side === 'r' ? 'start' : 'end'}">${esc(text)}</text></g>`,
    );
    return this;
  }

  svg() {
    const [x0, y0, x1, y1] = this.bounds;
    const x = Math.floor(x0 - this.pad);
    const y = Math.floor(y0 - this.pad);
    const w = Math.ceil(x1 - x0 + 2 * this.pad);
    const h = Math.ceil(y1 - y0 + 2 * this.pad);

    return [
      `<svg xmlns="http://www.w3.org/2000/svg" class="pc-iso" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}" role="img">`,
      this.title && `<title>${esc(this.title)}</title>`,
      this.hatched &&
        `<defs><pattern id="${this.idPrefix}-hatch" width="4" height="4" patternUnits="userSpaceOnUse"><path class="p" d="M0 4L4 0M-1 1L1 -1M3 5L5 3"/></pattern></defs>`,
      ...this.shapes,
      '</svg>',
    ]
      .filter(Boolean)
      .join('');
  }
}
