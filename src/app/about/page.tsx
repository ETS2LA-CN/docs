import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MdPage } from '@/components/md-page';
import { standaloneSource } from '@/lib/standalone';

export const metadata: Metadata = {
  title: '关于',
};

export default async function AboutPage() {
  const page = standaloneSource.getPage(['about', 'about']);
  if (!page) notFound();

  return <MdPage page={page} />;
}