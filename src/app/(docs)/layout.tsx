'use client';
import { RootProvider } from 'fumadocs-ui/provider/next';
import SearchDialog from '@/components/search';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <RootProvider search={{ SearchDialog }}>
      <div className="flex flex-col min-h-screen">{children}</div>
    </RootProvider>
  );
}
