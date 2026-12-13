import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MdPage } from '@/components/md-page';
import { standaloneSource } from '@/lib/standalone';

export const metadata: Metadata = {
  title: '作者',
};

export default async function AuthorsPage() {
  const page = standaloneSource.getPage(['authors', 'author']);
  if (!page) notFound();

  return <MdPage page={page} />;
}