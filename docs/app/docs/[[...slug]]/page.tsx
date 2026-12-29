import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  EditOnGitHub,
} from 'fumadocs-ui/layouts/notebook/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getMDXComponents } from '@/components/mdx';
import { TitleBlock } from '@/components/title-block';
import { getPageImageUrl, gitConfig } from '@/lib/shared';
import { source } from '@/lib/source';

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  const { title, description, full, sheet, revision, status } = page.data;

  return (
    <DocsPage toc={toc} full={full}>
      <TitleBlock sheet={sheet} revision={revision} status={status} />
      <DocsTitle className="pc-title">{title}</DocsTitle>
      <DocsDescription className="pc-lead">{description}</DocsDescription>
      <DocsBody className="pc-doc">
        <MDX
          components={getMDXComponents({
            // allows links relative to the file: [Other page](./section/other-page.mdx)
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
      <EditOnGitHub
        className="mt-8 self-start"
        href={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/${gitConfig.contentDir}/${encodeURI(page.path)}`}
      />
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      images: getPageImageUrl(page).url,
    },
  };
}
