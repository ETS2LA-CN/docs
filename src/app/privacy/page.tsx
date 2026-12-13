import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MdPage } from '@/components/md-page';
import { standaloneSource } from '@/lib/standalone';

export const metadata: Metadata = {
  title: '服务隐私政策',
};

export default async function PrivacyPage() {
  const page = standaloneSource.getPage(['privacy', 'service-privacy']);
  if (!page) notFound();

  return <MdPage page={page} />;
}