import type { Root } from 'mdast';
import { replaceSource } from 'fumadocs-core/mdx-plugins/stringifier';
import { visit } from 'unist-util-visit';
import type { VFile } from 'vfile';

/**
 * Turns `![alt](./photo.webp "Caption")` into a numbered figure.
 *
 * The image stays inside as it is, so that Remark Image from Fumadocs handles it.
 */
export function remarkFigure() {
  return (tree: Root, file: VFile) => {
    visit(tree, 'paragraph', (node, index, parent) => {
      const [image] = node.children;
      if (node.children.length !== 1 || image.type !== 'image' || !image.title) return;
      if (!parent || index === undefined) return;

      // the markdown version (llms.txt) keeps the original image
      replaceSource(file, node, (s) => s.stringify(node));

      parent.children[index] = {
        type: 'mdxJsxFlowElement',
        name: 'Figure',
        attributes: [{ type: 'mdxJsxAttribute', name: 'caption', value: image.title }],
        children: node.children,
        data: captionData(image.title),
      } as never;
    });

    // figures written by hand: <Figure caption="…">
    visit(tree, 'mdxJsxFlowElement', (node) => {
      if (node.name !== 'Figure' || node.data?.structuredData) return;
      const caption = node.attributes.find((v) => v.type === 'mdxJsxAttribute' && v.name === 'caption');
      if (typeof caption?.value === 'string') node.data = { ...node.data, ...captionData(caption.value) };
    });
  };
}

/** makes the caption searchable: https://www.fumadocs.dev/docs/headless/mdx/structure */
function captionData(content: string) {
  return { structuredData: { contents: [{ heading: undefined, content }] } };
}
