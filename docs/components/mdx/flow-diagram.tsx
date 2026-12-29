import { asMarkdown } from 'fumadocs-core/server';
import type { ReactNode } from 'react';
import { type FlowName, type FlowNode, flows, type Glyph, type Wire } from '@/lib/drawings/flows';

const MODULE = 24;
const RADIUS = 24; // half the side of a node
const LANE = 84; // how far a return wire rises above the node

const glyphs: Record<Glyph, ReactNode> = {
  user: (
    <>
      <circle cy="-4" r="4" />
      <path d="M-8 9a8 8 0 0 1 16 0" />
    </>
  ),
  cloud: <path d="M-5.5 7a5 5 0 0 1-.9-9.9a6.2 6.2 0 0 1 11.9-1.2a5.6 5.6 0 0 1 .5 11.1z" />,
  tunnel: <path d="M-7-4h14M3-8l4 4l-4 4M7 4h-14M-3 0l-4 4l4 4" />,
  routing: <path d="M-9 0h7M-2 0l5-7h6M-2 0h11M-2 0l5 7h6" />,
  service: <path d="M0-9l8 4.5v9l-8 4.5l-8-4.5v-9zM-8-4.5l8 4.5l8-4.5M0 0v9" />,
};

/** Flow diagram: the data lives in `lib/drawings/flows.ts` */
export function FlowDiagram({ name }: { name: FlowName }) {
  const { title, w, h, nodes, wires, zones = [] } = flows[name];

  // the pages for LLMs get the description, like in IsoScene
  if (asMarkdown()) return <p>Drawing: {title}</p>;

  return (
    <svg
      className="pc-flow"
      viewBox={`0 0 ${w * MODULE} ${h * MODULE}`}
      width={w * MODULE}
      height={h * MODULE}
      role="img"
      aria-label={title}
    >
      {zones.map((zone) => (
        <g key={zone.name}>
          <rect
            className="z"
            x={zone.x * MODULE}
            y={zone.y * MODULE}
            width={zone.w * MODULE}
            height={zone.h * MODULE}
          />
          <text className="zl" x={(zone.x + zone.w) * MODULE} y={zone.y * MODULE - 9} textAnchor="end">
            {zone.name}
          </text>
        </g>
      ))}
      {wires.map((wire) => (
        <WirePath
          key={`${wire.from}-${wire.to}-${wire.kind}`}
          wire={wire}
          from={findNode(nodes, wire.from)}
          to={findNode(nodes, wire.to)}
        />
      ))}
      {nodes.map((node) => (
        <g key={node.id} transform={`translate(${node.x * MODULE} ${node.y * MODULE})`}>
          <rect
            className={node.active ? 'n on' : 'n'}
            x={-RADIUS}
            y={-RADIUS}
            width={2 * RADIUS}
            height={2 * RADIUS}
          />
          <g className={node.active ? 'i on' : 'i'}>{glyphs[node.glyph]}</g>
          <text className="t" y={RADIUS + 19}>
            {node.name}
          </text>
          {node.note && (
            <text className="t m" y={RADIUS + 34}>
              {node.note}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function WirePath({ wire, from, to }: { wire: Wire; from: FlowNode; to: FlowNode }) {
  const [x1, y1, x2, y2] = [from.x, from.y, to.x, to.y].map((v) => v * MODULE);

  if (wire.kind === 'return') {
    const start = y1 - RADIUS;
    const end = y2 - RADIUS;
    const lane = Math.min(start, end) - LANE;
    return (
      <>
        <path className="w d" d={`M${x1} ${start}V${lane}H${x2}V${end - 6}`} />
        <path className="w" d={`M${x2 - 5} ${end - 11}l5 6l5-6`} />
        <WireText x={(x1 + x2) / 2} y={lane - 10} text={wire.text} />
      </>
    );
  }

  if (x1 === x2)
    throw new Error(`Flow diagram: "${wire.from}" and "${wire.to}" are in the same column, move one of them sideways`);

  // on the same row the wire is horizontal, otherwise it leaves from the side and drops onto the node
  const dirX = Math.sign(x2 - x1);
  const start = x1 + dirX * RADIUS;
  const cls = wire.kind === 'main' ? 'w b' : 'w';

  if (y1 === y2) {
    const end = x2 - dirX * RADIUS;
    return (
      <>
        <path className={cls} d={`M${start} ${y1}H${end}`} />
        <path className="w" d={`M${end - dirX * 9} ${y1 - 4}l${dirX * 5} 4l${dirX * -5} 4`} />
        <circle className="j" cx={start} cy={y1} r="2.5" />
        <circle className="j" cx={end} cy={y1} r="2.5" />
        <WireText x={(start + end) / 2} y={y1 - 10} text={wire.text} />
      </>
    );
  }

  const dirY = Math.sign(y2 - y1);
  const end = y2 - dirY * RADIUS;
  return (
    <>
      <path className={cls} d={`M${start} ${y1}H${x2}V${end}`} />
      <path className="w" d={`M${x2 - 4} ${end - dirY * 9}l4 ${dirY * 5}l4 ${dirY * -5}`} />
      <circle className="j" cx={start} cy={y1} r="2.5" />
      <circle className="j" cx={x2} cy={end} r="2.5" />
      <WireText x={(start + x2) / 2} y={y1 - 10} text={wire.text} />
    </>
  );
}

function WireText({ x, y, text }: { x: number; y: number; text?: string }) {
  if (!text) return null;
  return (
    <text className="t m" x={x} y={y}>
      {text}
    </text>
  );
}

function findNode(nodes: FlowNode[], id: string) {
  const node = nodes.find((v) => v.id === id);
  if (!node) throw new Error(`Flow diagram: node "${id}" does not exist`);
  return node;
}
