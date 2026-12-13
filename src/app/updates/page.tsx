import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MdPage } from '@/components/md-page';
import { standaloneSource } from '@/lib/standalone';

export const metadata: Metadata = {
  title: '更新&新闻',
};

export default async function UpdatesPage() {
  // 文件夹索引页在 loader 里的 slug 不含 "index"
  const page = standaloneSource.getPage(['updates']);
  if (!page) notFound();

  return <MdPage page={page} />;
}