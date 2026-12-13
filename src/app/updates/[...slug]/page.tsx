import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MdPage } from '@/components/md-page';
import { standaloneSource } from '@/lib/standalone';

type Props = {
  params: Promise<{ slug: string[] }>;
};

export async function generateStaticParams() {
  return standaloneSource
    .getPages()
    .filter((page) => page.slugs[0] === 'updates' && page.slugs.length === 2)
    .map((page) => ({ slug: [page.slugs[1]!] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = standaloneSource.getPage(['updates', ...slug]);
  if (!page) return {};

  return {
    title: page.data.title,
    description: page.data.description,
  };
}

export default async function UpdatePostPage({ params }: Props) {
  const { slug } = await params;
  const page = standaloneSource.getPage(['updates', ...slug]);
  if (!page) notFound();

  return <MdPage page={page} />;
}