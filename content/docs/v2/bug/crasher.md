---
title: 崩溃
---

# 崩溃

本页面总结了可能遇到的崩溃问题及解决方案。

# 游戏

## 崩溃/卡死

尽管 ETS2LA 导致您的游戏崩溃的可能性极小，但我们仍然可以执行一些故障排除步骤，看看我们是否可以找出问题所在。 转到 设置-SDK，尝试卸载并重新安装SDK。 如果重新进入游戏，游戏可以正常运行，那么就是SDK导致的问题。
<Callout type="warn" title="⚠️注意">
当游戏出现重大更新时，建议重新安装一遍SDK，如果你很长时间没有使用 ETS2LA，那么我们也建议你在使用ETS2LA之前重新安装一下SDK。
</Callout>
<Accordions>
<Accordion title="内存不足的小tips (点我展开查看)">

1. 前往[GitHub](https://github.com/Meloong-Git/PCL/releases)下载PCL

![](https://tc.ets2la.cn/25-12/20260531100054539.png)

2. 打开压缩包 并再次打开里面的最新正式版

![](https://tc.ets2la.cn/25-12/20260531100232518.png)

3. 把里面的exe解压出来并打开

![](https://tc.ets2la.cn/25-12/20260531100352403.png)

4. 点击更多

![](https://tc.ets2la.cn/25-12/20260531100544264.png)

5. 点击百宝箱-内存优化 等待一会即可

![](https://tc.ets2la.cn/25-12/20260531100707277.png)
</Accordion>
</Accordions>

## ETS2LA

### 1. 缺少必要的Python子模块

如果在控制台中看到下面这张图中的内容，意味着 ETS2LA 缺少启动所需的 Python 子模块。 这通常发生在安装或更新失败后。要修复该错误，只需在 ETS2LA 安装目录中打开`activate.bat`文件并依次运行以下代码即可。
<Callout type="info" title="修复方法">
cd app

pip install -r requirements.txt

如果上面的命令卡住/失败，可尝试使用下面的命令

pip install -r requirements.txt -i https://pypi.mirrors.ustc.edu.cn/simple

</Callout>
![](https://tc.ets2la.cn/25-12/20251213201502451.png)

### 2. 地图插件运行循环中出错

如果在控制台中看到下面这张图中的内容，意味着 ETS2LA 的地图插件在运行循环中出错。 「MemoryError」表示您的内存或 Windows 虚拟内存出现问题。

您应该搜寻「如何增加页面档案/虚拟内存大小」来取得帮助。我建议将页面档案/虚拟内存大小调整约为 16 到 32GB

![](https://tc.ets2la.cn/25-12/20251213201541914.png)

如果以上方法都无法解决您的问题，请通过[Discord](https://ets2la.com/discord)或者[kook](https://kook.vip/VZaUPP)联系我们。
