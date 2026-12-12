import { Card, Cards } from 'fumadocs-ui/components/card';
import { Callout } from 'fumadocs-ui/components/callout';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import {
  Radar,
  Route,
  Palette,
  Languages,
  ExternalLink,
  Server,
} from 'lucide-react';
import { GitHubLogo } from '@/components/icons';
import { docsRoute, upstreamConfig } from '@/lib/shared';

const features = [
  {
    icon: Radar,
    title: '游戏数据的全面访问',
    description:
      '与许多其他应用程序一样，我们使用 ETS2 目录中的遥测服务器从游戏中获取实时数据。然而，与其他公司不同的是，我们还可以访问游戏的道路和预制网络来构建真正的全自动驾驶体验，而无需计算昂贵的视觉模型。您现在可以获得那些完美的电影镜头，而无需跳入多人游戏！',
  },
  {
    icon: Route,
    title: '无缝导航',
    description:
      '我们可以直接访问游戏内的导航路线。ETS2LA 将带您到达目的地，无论目的地在何处。只要提取了所述模组或模组组合的道路数据，这适用于任何地图模组。',
  },
  {
    icon: Palette,
    title: '美观且现代的用户界面',
    description:
      '我们使用 NextJS 和 shadcn 制作了一个易于使用且美观的界面，其灵感来自现实世界的自动驾驶解决方案。',
  },
  {
    icon: Languages,
    title: '多语言支持',
    description:
      '我们提供易于使用的翻译框架，将 ETS2LA 翻译成任何语言。任何人都可以做到这一点，翻译状态完全由社区努力驱动！',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero */}
      <section className="flex flex-col items-center gap-6 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/ets2la.svg"
          alt="ETS2LA 图标"
          className="size-20 shrink-0"
          width={80}
          height={80}
        />
        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            ETS2LA 中文维基
          </h1>
          <p className="text-lg text-fd-muted-foreground">
            适用于欧卡2/美卡的辅助驾驶程序/插件
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={docsRoute}
            className="inline-flex h-10 items-center justify-center rounded-md bg-fd-primary px-5 text-sm font-medium text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
          >
            快速开始
          </a>
          <a
            href={`${docsRoute}/author`}
            className="inline-flex h-10 items-center justify-center rounded-md border border-fd-border bg-fd-background px-5 text-sm font-medium transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
          >
            作者
          </a>
          <a
            href={`${docsRoute}/about`}
            className="inline-flex h-10 items-center justify-center rounded-md border border-fd-border bg-fd-background px-5 text-sm font-medium transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
          >
            关于
          </a>
          <a
            href={`${docsRoute}/updates`}
            className="inline-flex h-10 items-center justify-center rounded-md border border-fd-border bg-fd-background px-5 text-sm font-medium transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
          >
            更新&新闻
          </a>
          <a
            href={upstreamConfig.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-fd-border bg-fd-background px-5 text-sm font-medium transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
          >
            <GitHubLogo className="size-4" />
            GitHub 仓库
          </a>
          <a
            href={upstreamConfig.mirror}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-fd-border bg-fd-background px-5 text-sm font-medium transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
          >
            <ExternalLink className="size-4" />
            国内镜像仓库
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-4xl space-y-6">
        <h2 className="text-xl font-semibold">主要特性</h2>
        <Cards>
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title} title={title} description={description} icon={<Icon className="size-5" />} />
          ))}
        </Cards>
      </section>

      {/* 声明 */}
      <section className="mx-auto w-full max-w-4xl space-y-6">
        <h2 className="text-xl font-semibold">声明</h2>
        <Callout title="使用前请阅读" type="warn">
          <AccordionGroup />
        </Callout>
      </section>

      {/* 第三方服务 */}
      <section className="mx-auto w-full max-w-4xl space-y-6">
        <h2 className="text-xl font-semibold">第三方服务</h2>
        <Callout type="info">
          所有人在未取得 ETS2LA 国内镜像站运营者{' '}
          <strong>晚安</strong>（邮箱：support@ets2la.cn）同意的情况下，均不得将任何关于
          ETS2LA 国内镜像站的链接/地址用于第三方服务（包括但不限于 SimHub）。
        </Callout>
        <p className="text-sm text-fd-muted-foreground">
          如果你确实需要在第三方应用中使用 ETS2LA 相关的链接/地址，请自行部署或咨询
          晚安（邮箱：support@ets2la.cn）进行付费服务。
        </p>
        <Cards>
          <Card
            title="前端"
            description="ETS2LA 前端可视化界面"
            href="https://github.com/ETS2LA/frontend/tree/gh-pages"
            external
            icon={<Server className="size-5" />}
          />
          <Card
            title="可视化左侧"
            description="地图可视化（左侧面板）"
            href="https://github.com/ETS2LA/maps/tree/pages"
            external
            icon={<Server className="size-5" />}
          />
          <Card
            title="可视化右侧"
            description="数据可视化（右侧面板）"
            href="https://github.com/ETS2LA/visualization"
            external
            icon={<Server className="size-5" />}
          />
        </Cards>
      </section>
    </div>
  );
}

/** 声明条目（折叠展示，避免页面过长） */
function AccordionGroup() {
  const items = [
    {
      title: '仅支持 Steam 正版游戏',
      body: '目前 ETS2LA 仅支持通过 Steam 购买的正版游戏，学习版不支持。',
    },
    {
      title: '请使用微软原版系统',
      body: '请确保你使用的是由微软提供的原版系统，而非第三方修改过的系统（如魔改版 Windows 等）。笔记本用户如未重装过系统均为微软原版系统，台式机用户需自行分辨是否为原版系统。',
    },
    {
      title: '关闭虚拟组网软件',
      body: '如果你是电脑新手，为了确保能完整/顺利地安装 ETS2LA，请确保你的电脑中没有虚拟组网/虚拟局域网软件正在运行。',
    },
    {
      title: '谨防 CPU 温度墙/功耗墙',
      body: '请确保你的电脑在使用过程中不会出现 CPU 顶到温度墙/功耗墙的情况，否则可能会出现「跑得好好的突然开始画龙、突然方向失效」等问题。',
    },
    {
      title: '不要与 TrucksBook 同时使用',
      body: '如果你正在使用 TrucksBook，请不要使用 ETS2LA，建议删除；目前 TrucksBook 官方已声明不允许使用 ETS2LA，使用者会被封禁账号。',
    },
    {
      title: 'TruckersMP 使用免责',
      body: '如果你正在使用 TruckersMP，你仍然可以继续使用 ETS2LA，但在 TruckersMP 服务器中因使用 ETS2LA 而发生碰撞导致的后果（如账号封禁），ETS2LA 不负任何责任。',
    },
    {
      title: '开源免费，倒卖封 IP',
      body: '这是开源免费项目，如发现有倒卖/安装收费行为，中国镜像站运营负责人有权利封禁你的 IP，如遭遇 IP 封禁请不要提请任何申诉，我们不会受理。',
    },
  ];

  return (
    <Accordions>
      {items.map((item) => (
        <Accordion key={item.title} title={item.title} value={item.title}>
          {item.body}
        </Accordion>
      ))}
    </Accordions>
  );
}