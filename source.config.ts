import { defineConfig } from 'fumadocs-mdx/config';
import remarkDirective from 'remark-directive';
import { remarkDirectiveAdmonition } from 'fumadocs-core/mdx-plugins';

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkDirective, remarkDirectiveAdmonition],
    remarkImageOptions: {
      // 部分远程图片（tc.ets2la.cn 等）编译期拿不到尺寸（404/超时），
      // 直接隐藏该图而不是中断构建（ignore 会因缺 width 导致 next/image 运行时报错）
      onError: 'hide',
    },
  },
});
