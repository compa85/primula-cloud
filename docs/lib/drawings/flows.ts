// Flow diagrams: square nodes and orthogonal wires.
// Positions are in grid modules (24px) and refer to the center of a node.
// A diagram up to 25 modules wide fits the page without scrolling.

export type Glyph = 'user' | 'cloud' | 'tunnel' | 'routing' | 'service';

export interface FlowNode {
  id: string;
  x: number;
  y: number;
  glyph: Glyph;
  name: string;
  note?: string;
  /** the filled node: one per diagram, the one the page is about */
  active?: boolean;
}

export interface Wire {
  from: string;
  to: string;
  /** `main` is thicker, `return` runs above the nodes and is dotted */
  kind?: 'main' | 'return';
  text?: string;
}

export interface Zone {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
}

export interface Flow {
  title: string;
  w: number;
  h: number;
  nodes: FlowNode[];
  wires: Wire[];
  zones?: Zone[];
}

const request: Flow = {
  title: 'Example of a request: user, edge, tunnel, gateway, service',
  w: 25,
  h: 11,
  zones: [{ x: 12, y: 4, w: 12.5, h: 5.5, name: 'cluster' }],
  nodes: [
    { id: 'user', x: 2, y: 6.5, glyph: 'user', name: 'user', note: 'internet' },
    { id: 'edge', x: 7, y: 6.5, glyph: 'cloud', name: 'edge', note: 'cdn' },
    { id: 'tunnel', x: 14, y: 6.5, glyph: 'tunnel', name: 'tunnel', note: 'agent', active: true },
    { id: 'gateway', x: 18.5, y: 6.5, glyph: 'routing', name: 'gateway', note: 'routing' },
    { id: 'service', x: 22.5, y: 6.5, glyph: 'service', name: 'service', note: 'app' },
  ],
  wires: [
    { from: 'tunnel', to: 'edge', kind: 'return', text: 'connection opened from inside' },
    { from: 'user', to: 'edge', kind: 'main' },
    { from: 'edge', to: 'tunnel', kind: 'main', text: 'encrypted' },
    { from: 'tunnel', to: 'gateway' },
    { from: 'gateway', to: 'service' },
  ],
};

export const flows = { request };
export type FlowName = keyof typeof flows;
