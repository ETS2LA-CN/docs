import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SPONSORS } from '@/lib/sponsors';

/**
 * 侧边栏底部常驻的 Sponsors 滚动横条，样式对齐 fumadocs 官方站点：
 * 标题链接 + 无限循环滚动的赞助者列表（内容渲染两份实现无缝衔接，悬停暂停）。
 */
export function SponsorsMarquee() {
  const items = [...SPONSORS, ...SPONSORS];

  return (
    <div className="mt-1">
      <Link
        href="/docs/sponsored"
        className="mb-2 inline-flex items-center gap-1 text-sm font-medium text-fd-muted-foreground transition-colors hover:text-fd-accent-foreground"
      >
        Sponsors
        <ArrowRight aria-hidden className="size-3.5" />
      </Link>
      <div className="fd-marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="fd-marquee-track flex w-max py-0.5">
          {items.map((s, i) => (
            <span
              key={i}
              className="me-2 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-fd-border/60 bg-fd-secondary/50 px-2.5 py-0.5 text-xs"
            >
              <span className="max-w-28 truncate text-fd-muted-foreground">{s.name}</span>
              <span className="font-medium tabular-nums text-fd-primary">¥{s.amount}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}