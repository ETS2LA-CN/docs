import { SPONSORS } from '@/lib/sponsors';

/**
 * 赞助名单，样式对齐 fumadocs 官方 Sponsors 页：
 * 圆角边框容器 + 网格排布的赞助者条目。数据来自 src/lib/sponsors.ts。
 */
export function SponsorGrid() {
  return (
    <div className="my-6 rounded-lg border bg-fd-card p-4 lg:p-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SPONSORS.map((s, i) => (
          <SponsorCard key={i} name={s.name} amount={s.amount} />
        ))}
      </div>
    </div>
  );
}

export function SponsorCard({ name, amount }: { name: string; amount: number }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-fd-border/60 bg-fd-background/60 px-3 py-2.5 transition-colors hover:bg-fd-accent/60">
      <span className="min-w-0 flex-1 truncate text-sm font-medium">{name}</span>
      <span className="shrink-0 text-sm font-semibold tabular-nums text-fd-muted-foreground">
        ¥{amount}
      </span>
    </div>
  );
}