import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { docsLayout } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return <DocsLayout {...docsLayout()}>{children}</DocsLayout>;
}