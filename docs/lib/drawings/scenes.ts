import { accessPoint, cloud, gateway, nas, networkSwitch, node } from './devices';
import { Iso, type IsoOptions } from './iso';

type Scene = (options?: Pick<IsoOptions, 'idPrefix' | 'pad'>) => Iso;

/** two explosion lines at the corners of a level */
function risers(sc: Iso, x: number, y: number, w: number, d: number, from: number, to: number) {
  sc.seg([x, y + d, from], [x, y + d, to]);
  sc.seg([x + w, y, from], [x + w, y, to]);
}

const stack: Scene = (options) => {
  const sc = new Iso({
    pad: 8,
    ...options,
    title: 'Example of a stack, from the bottom: three nodes, a switch, a gateway, the cloud',
  });
  sc.floor(-144, -72, 144, 72);
  for (let i = 0; i < 3; i++) node(sc, -124 + i * 88, -24, 0, i === 1 ? { top: 'fr' } : {});
  risers(sc, -48, -28, 96, 56, 10, 96);
  networkSwitch(sc, -48, -28, 96);
  risers(sc, -48, -28, 96, 56, 108, 156);
  gateway(sc, -48, -28, 156);
  risers(sc, -44, -44, 88, 88, 168, 228);
  cloud(sc, -44, -44, 228, { top: 'fa' });

  sc.label([44, -44, 230.5], 'CLOUD', 'r', 64);
  sc.label([-48, 28, 162], 'GATEWAY', 'l', 72);
  sc.label([48, -28, 102], 'SWITCH', 'r', 64);
  sc.label([-124, 24, 5], 'NODES', 'l', 40);
  return sc;
};

const network: Scene = (options) => {
  const sc = new Iso({
    pad: 8,
    ...options,
    title: 'Example of a network: a gateway at the top, a switch in the middle, a NAS, a node and an access point below',
  });
  sc.floor(-192, -72, 168, 72);
  nas(sc, -184, -32, 0);
  node(sc, -36, -24, 0);
  accessPoint(sc, 88, -30, 0);
  risers(sc, -48, -28, 96, 56, 10, 112);
  networkSwitch(sc, -48, -28, 112, { top: 'fa' });
  risers(sc, -48, -28, 96, 56, 124, 180);
  gateway(sc, -48, -28, 180);

  sc.label([-48, 28, 186], 'GATEWAY', 'l', 72);
  sc.label([48, -28, 118], 'SWITCH', 'r', 64);
  sc.label([-184, 32, 32], 'NAS', 'l', 32);
  sc.label([-36, 24, 5], 'NODE', 'l', 48);
  sc.label([148, -30, 5], 'ACCESS POINT', 'r', 32);
  return sc;
};

export const scenes = { stack, network };
export type SceneName = keyof typeof scenes;
