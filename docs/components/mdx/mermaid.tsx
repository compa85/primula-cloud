import { icons as lucide } from '@iconify-json/lucide';
import { useId } from 'react';
import { detectType, render, type RenderOptions } from 'pele';

const options: RenderOptions = {
  fontFamily: 'monospace',
  fontSize: 12,
  // at build time there is no font to measure: in Geist Mono every character is 0.6em wide
  measurer: { width: (text, size) => text.length * size * 0.6 },
  config: {
    flowchart: { curve: 'step' },
    gantt: { fontSize: 11, sectionFontSize: 10, barHeight: 24, barGap: 8 },
    xyChart: { width: 640, height: 320 },
  },
  icons(name) {
    const icon = lucide.icons[name.replace('lucide:', '')];
    if (!icon) throw new Error(`Mermaid: icon "${name}" does not exist, look for one on https://lucide.dev/icons`);
    return icon.body;
  },
};

/**
 * Written as a ```mermaid block. Drawn at build time, so the browser only gets an SVG:
 * https://www.fumadocs.dev/docs/next/markdown/mermaid#pele
 *
 * A diagram with a mistake stops the build. The style is in `styles/drawings.css`.
 */
export function Mermaid({ chart }: { chart: string }) {
  const id = useId();
  // architecture has no layout for phones: at a fixed size it scrolls, like the other drawings
  const responsive = detectType(chart) !== 'architecture';
  // also lay out the chart for phones, the container query shows the one that fits
  const wide = render(chart, { ...options, responsive, idPrefix: id });
  const narrow = render(chart, { ...options, responsive, idPrefix: `${id}narrow`, maxWidth: 320 });

  // the styles read the kind of diagram from `data-diagram`
  if (narrow.width >= wide.width)
    return <div data-diagram={wide.type} dangerouslySetInnerHTML={{ __html: wide.svg }} />;

  return (
    <div className="@container" data-diagram={wide.type}>
      <div className="@max-[600px]:hidden" dangerouslySetInnerHTML={{ __html: wide.svg }} />
      <div className="@min-[600px]:hidden" dangerouslySetInnerHTML={{ __html: narrow.svg }} />
    </div>
  );
}
