import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'ETS2LA 中文文档';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

export const gitConfig = {
  user: 'ETS2LA-CN',
  repo: 'docs',
  branch: 'main',
};

// 上游项目仓库链接，主页导航栏使用
export const upstreamConfig = {
  github: 'https://github.com/ETS2LA/Euro-Truck-Simulator-2-Lane-Assist',
  mirror: 'https://cnb.cool/ETS2LA-CN/Euro-Truck-Simulator-2-Lane-Assist',
  discord: 'https://ets2la.com/discord',
  kook: 'https://www.kookapp.cn/app/invite/VZaUPP',
};

export function getGitUrl(path = ''): string {
  return `https://github.com/${gitConfig.user}/${gitConfig.repo}/${gitConfig.branch}${path}`;
}

const getContentUrl = createGetUrl(docsContentRoute);

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'content.md'];

  return { segments, url: getContentUrl(segments, page.locale) };
}

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
