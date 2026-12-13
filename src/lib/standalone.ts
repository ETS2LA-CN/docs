import { loader } from 'fumadocs-core/source';
import { defineDocs } from 'fumadocs-mdx/macro';
import { pageSchema } from 'fumadocs-core/source/schema';

/**
 * 独立页面源：src/app 下迁移出来的 mdx（updates / authors / privacy / about），
 * 不挂在文档侧边栏里，由各自的 route page 渲染。
 */
const standalone = defineDocs({
  dir: 'src/app',
  docs: {
    schema: pageSchema,
  },
});

export const standaloneSource = loader({
  baseUrl: '/',
  source: standalone.toFumadocsSource(),
});