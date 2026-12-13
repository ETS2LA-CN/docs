import type { ComponentType, ReactNode } from 'react';
import type { TOCItemType } from 'fumadocs-core/toc';
import type { MDXComponents } from 'mdx/types';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { DocsBody } from 'fumadocs-ui/layouts/docs/page';
import { DocsPage } from '@/components/docs-page';
import { docsLayout } from '@/lib/layout.shared';
import { getMDXComponents } from '@/components/mdx';

export type MdPageData = {
  data: {
    title: string;
    description?: string;
    toc: TOCItemType[];
    body: ComponentType<{ components?: MDXComponents }>;
  };
};

/**
 * 独立页面（/updates、/authors 等）套用与文档页一致的布局：
 * 侧边栏 + 目录 + 顶部分区下拉框。
 */
export function MdPage({ page, children }: { page: MdPageData; children?: ReactNode }) {
  const MDX = page.data.body;

  return (
    <DocsLayout {...docsLayout()}>
      <DocsPage toc={page.data.toc}>
        <h1 className="text-3xl font-bold tracking-tight">{page.data.title}</h1>
        {page.data.description ? (
          <p className="mt-2 text-sm text-fd-muted-foreground">
            {page.data.description}
          </p>
        ) : null}
        <DocsBody>
          {children ?? <MDX components={getMDXComponents()} />}
        </DocsBody>
      </DocsPage>
    </DocsLayout>
  );
}