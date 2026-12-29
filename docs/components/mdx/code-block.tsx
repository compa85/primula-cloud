'use client';
import { CodeBlock as Base, type CodeBlockProps, Pre } from 'fumadocs-ui/components/codeblock';
import { cn } from '@/lib/cn';

/**
 * The code block of Fumadocs, with the language next to the copy button:
 * https://www.fumadocs.dev/docs/ui/components/codeblock
 *
 * `data-lang` comes from the transformer in `source.config.ts`.
 */
export function CodeBlock({
  'data-lang': lang,
  className,
  children,
  ...props
}: CodeBlockProps & { 'data-lang'?: string }) {
  return (
    <Base
      {...props}
      // without a title the language needs a line of its own
      className={cn('pc-code', !props.title && 'pt-6', className)}
      Actions={({ className, children }) => (
        <div className={cn('flex items-center gap-2', className)}>
          {lang && <span className="pc-code__lang">{lang}</span>}
          {children}
        </div>
      )}
    >
      <Pre className="pc-code__text">{children}</Pre>
    </Base>
  );
}
