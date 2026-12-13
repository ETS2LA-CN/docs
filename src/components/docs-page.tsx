"use client";

import type { ComponentProps } from 'react';
import { DocsPage as BaseDocsPage } from 'fumadocs-ui/layouts/docs/page';
import {
  TOC,
  TOCPopover,
  TOCProvider,
} from 'fumadocs-ui/layouts/docs/page/slots/toc';
import { SponsorsMarquee } from '@/components/sponsors-marquee';

/** 文档页：右侧目录列底部挂 Sponsors 滚动横条 */
export function DocsPage(props: ComponentProps<typeof BaseDocsPage>) {
  return (
    <BaseDocsPage
      {...props}
      full={props.full ?? true}
      slots={{
        ...props.slots,
        toc: {
          provider: props.slots?.toc?.provider ?? TOCProvider,
          popover: props.slots?.toc?.popover ?? TOCPopover,
          main: (tocProps) => (
            <TOC
              {...tocProps}
              footer={
                <div className="mt-4 border-t border-fd-border pt-3">
                  <SponsorsMarquee />
                </div>
              }
            />
          ),
        },
      }}
    />
  );
}