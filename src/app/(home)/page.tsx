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
  Zap,
} from 'lucide-react';
import { GitHubLogo } from '@/components/icons';
import { docsRoute, upstreamConfig } from '@/lib/shared';

const features = [
  {
    icon: Radar,
    title: '游戏数据全面访问',
    description:
      '使用 ETS2 遥测服务器获取实时数据，还可访问游戏道路和预制网络来构建真正的全自动驾驶体验，无需计算昂贵的视觉模型。',
  },
  {
    icon: Route,
    title: '无缝导航',
    description:
      '直接访问游戏内导航路线，无论目的地在何处都能带您到达。适用于任何提取了道路数据的地图模组。',
  },
  {
    icon: Palette,
    title: '现代用户界面',
    description:
      '使用 NextJS 和 shadcn 构建的直观界面，灵感来自现实世界的自动驾驶解决方案。',
  },
  {
    icon: Languages,
    title: '多语言支持',
    description:
      '提供易于使用的翻译框架，任何人都可以将 ETS2LA 翻译成任何语言，翻译状态完全由社区驱动。',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero */}
      <section className="relative flex flex-col items-center gap-8 text-center">
        {/* 背景渐变装饰 */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-0 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fd-primary/5 blur-3xl" />
        </div>

        {/* Logo */}
        <div className="relative">
          <div className="absolute inset-0 -z-10 animate-pulse rounded-full bg-fd-primary/10 blur-2xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/ets2la.svg"
            alt="ETS2LA"
            className="size-24 shrink-0 drop-shadow-lg"
            width={96}
            height={96}
          />
        </div>

        {/* 标题区 */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            ETS2LA 中文维基
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-fd-muted-foreground md:text-xl">
            适用于欧卡2/美卡的辅助驾驶程序/插件
          </p>
        </div>

        {/* 主要操作按钮 */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={docsRoute}
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-fd-primary px-8 text-base font-medium text-fd-primary-foreground shadow-lg shadow-fd-primary/25 transition-all hover:scale-105 hover:shadow-xl hover:shadow-fd-primary/30"
          >
            <Zap className="size-4" />
            快速开始
          </a>
          <a
            href={`${docsRoute}/about`}
            className="inline-flex h-12 items-center rounded-full border-2 border-fd-border bg-fd-background/50 px-8 text-base font-medium backdrop-blur-sm transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
          >
            了解更多
          </a>
        </div>

        {/* 次要链接 */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-fd-muted-foreground">
          <a
            href={`${docsRoute}/updates`}
            className="transition-colors hover:text-fd-foreground"
          >
            更新日志
          </a>
          <span className="text-fd-border">·</span>
          <a
            href={`${docsRoute}/author`}
            className="transition-colors hover:text-fd-foreground"
          >
            作者
          </a>
          <span className="text-fd-border">·</span>
          <a
            href={upstreamConfig.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-fd-foreground"
          >
            <GitHubLogo className="size-4" />
            GitHub
          </a>
          <span className="text-fd-border">·</span>
          <a
            href={upstreamConfig.mirror}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-fd-foreground"
          >
            <ExternalLink className="size-3.5" />
            国内镜像
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-5xl space-y-8">
        <div className="space-y-2 text-center">
          <h2 className="text-3xl font-bold tracking-tight">主要特性</h2>
          <p className="text-fd-muted-foreground">
            为什么选择 ETS2LA?
          </p>
        </div>
        <Cards>
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title} title={title} description={description} icon={<Icon className="size-5" />} />
          ))}
        </Cards>
      </section>

      {/* 声明 */}
      <section className="mx-auto w-full max-w-5xl space-y-6">
        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-bold tracking-tight">使用须知</h2>
          <p className="text-fd-muted-foreground">开始使用前请阅读以下声明</p>
        </div>
        <Callout title="重要" type="warn">
          <AccordionGroup />
        </Callout>
      </section>

      {/* 第三方服务 */}
      <section className="mx-auto w-full max-w-5xl space-y-6">
        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-bold tracking-tight">第三方服务</h2>
          <p className="text-fd-muted-foreground">
            由社区维护的周边项目和工具
          </p>
        </div>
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