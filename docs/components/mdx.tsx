import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Callout } from './mdx/callout';
import { CodeBlock } from './mdx/code-block';
import { Figure } from './mdx/figure';
import { FlowDiagram } from './mdx/flow-diagram';
import { IsoScene } from './mdx/iso-scene';
import { Mermaid } from './mdx/mermaid';
import { Status } from './mdx/status';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    // the `ref` of an HTML element does not fit the one of the component
    pre: ({ ref: _ref, ...props }) => <CodeBlock {...props} />,
    Callout,
    Figure,
    FlowDiagram,
    IsoScene,
    Mermaid,
    Status,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
