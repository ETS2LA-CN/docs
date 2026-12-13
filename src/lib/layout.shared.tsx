import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import type { LayoutTab } from 'fumadocs-ui/layouts/shared';
import { getLayoutTabs } from 'fumadocs-ui/layouts/shared';
import { BookOpen, History, Info, Newspaper, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { appName, docsRoute, gitConfig, upstreamConfig } from './shared';
import { source } from './source';

/** DocsLayout 共享配置：页面树 + 分区下拉 + 版本下拉（v2/v3 根目录） */
export function docsLayout() {
  const tree = source.getPageTree();
  return {
    tree,
    tabs: [...docTabs(), ...versionTabs(tree)],
    ...baseOptions(),
  };
}

/** 由页面树生成的 v2/v3 版本入口，补上图标并统一标题格式 */
function versionTabs(tree: ReturnType<typeof source.getPageTree>): LayoutTab[] {
  return getLayoutTabs(tree, {
    transform: (tab) => ({
      ...tab,
      title: `${tab.title} 文档`,
      icon: tab.title === 'v2' ? <History className="size-4" /> : <Sparkles className="size-4" />,
    }),
  });
}

/** docs 布局左上角的分区下拉选项，独立页面（/updates 等）复用同一份 */
export function docTabs(): LayoutTab[] {
  return [
    {
      title: '文档',
      description: '使用指南与说明文档',
      url: docsRoute,
      icon: <BookOpen className="size-4" />,
    },
    {
      title: '更新&新闻',
      description: '开发日志与更新公告',
      url: '/updates',
      icon: <Newspaper className="size-4" />,
    },
    {
      title: '作者',
      description: '开发者信息与贡献者名单',
      url: '/authors',
      icon: <Users className="size-4" />,
    },
    {
      title: '关于',
      description: 'ETS2LA 是什么、我们的使命与团队',
      url: '/about',
      icon: <Info className="size-4" />,
    },
    {
      title: '服务隐私政策',
      description: 'ets2la.cn 中文镜像站隐私政策',
      url: '/privacy',
      icon: <ShieldCheck className="size-4" />,
    },
  ];
}

/**
 * 导航项与原站 docs.ets2la.cn 对齐：
 * 主页 / 文档 / 更新&新闻 / 作者 / 关于 / 赞助名单 / 服务隐私政策
 * + 图标链接：GitHub 上游仓库、Discord、KOOK
 */
export function baseOptions(): BaseLayoutProps {
  const docLink = (
    text: string,
    url: string,
    on?: 'nav' | 'menu' | 'all',
  ) => ({
    type: 'main' as const,
    text,
    url,
    active: 'nested-url' as const,
    ...(on ? { on } : {}),
  });

  return {
    nav: {
      // JSX supported
      title: appName,
      url: '/',
    },
    links: [
      // 与左侧分区下拉框重复的项只在顶部导航显示，不进侧边栏
      docLink('文档', docsRoute, 'nav'),
      docLink('更新&新闻', '/updates', 'nav'),
      docLink('作者', '/authors', 'nav'),
      docLink('关于', '/about', 'nav'),
      docLink('赞助名单', '/docs/sponsored', 'nav'),
      docLink('服务隐私政策', '/privacy', 'nav'),
      {
        type: 'icon',
        label: '上游仓库 GitHub',
        url: upstreamConfig.github,
        text: 'GitHub',
        external: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-5">
            <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.06 10.06 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
          </svg>
        ),
      },
      {
        type: 'icon',
        label: 'Discord',
        url: upstreamConfig.discord,
        text: 'Discord',
        external: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-5">
            <path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.6 1.25a18.3 18.3 0 0 0-5.5 0c-.16-.4-.4-.87-.61-1.25a.07.07 0 0 0-.08-.04c-1.71.3-3.35.81-4.88 1.52a.06.06 0 0 0-.04.02C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 6 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1 0-.12c.12-.1.25-.2.37-.3a.07.07 0 0 1 .08-.01c3.93 1.8 8.18 1.8 12.06 0a.07.07 0 0 1 .08 0c.12.11.24.21.37.31a.08.08 0 0 1 0 .13c-.6.35-1.22.64-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.36 1.22 2a.08.08 0 0 0 .08.02 19.8 19.8 0 0 0 6.02-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.68-3.55-13.67a.06.06 0 0 0-.03-.02ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.95-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z" />
          </svg>
        ),
      },
      {
        type: 'icon',
        label: 'KOOK 频道',
        url: upstreamConfig.kook,
        text: 'KOOK',
        external: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-5">
            <path d="M4 3h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-6l-4.5 4v-4H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
          </svg>
        ),
      },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}