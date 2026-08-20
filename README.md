# ComboKids 网站重构资料包

本项目是对 [combokids.com](http://www.combokids.com/index.html) 现有静态站点的下载快照、素材归档和重构前分析。

## 目录

```text
combokids-rebuild/
├─ source/
│  ├─ pages/                 原站 HTML 页面快照
│  ├─ styles/                原站 CSS 文件
│  ├─ scripts/               原站 JavaScript / .dl 文件
│  └─ assets/
│     ├─ images/              按文件类型保存的原始图片集合
│     ├─ catalog/             按业务用途分类后的图片与视频副本
│     ├─ media/               视频等媒体文件
│     ├─ generated/           新生成的装饰性视觉素材
│     └─ other/               地图/播放器等运行时残留
├─ analysis/
│  ├─ site-architecture.md   页面、模块、交互和重构建议
│  ├─ asset-classification.md 素材分类说明
│  ├─ asset-manifest.csv     抓取到的资源清单
│  ├─ classified-assets.csv  分类后的素材清单
│  ├─ page-manifest.csv      页面清单
│  └─ missing-resources.csv  原站引用但当前不可下载的资源
└─ tools/
   ├─ download-site.ps1      可重复执行的抓取脚本
   └─ classify-assets.ps1    素材分类脚本
```

## 快速复现

在 PowerShell 中运行：

```powershell
pwsh -NoProfile -ExecutionPolicy Bypass -File .\tools\download-site.ps1
pwsh -NoProfile -ExecutionPolicy Bypass -File .\tools\classify-assets.ps1
```

当前下载内容用于网站重构参考。上线新站前请确认品牌、产品图片、视频和认证图的使用授权，并重新整理图片版权与多语言文案。

## 重构站点

`app/` 是 React + Vite + TypeScript 重构站点，采用 PC-first 响应式布局，版心约 1700px。页面路由为 `/en` 与 `/zh` 双语版本，包含首页、About、Manufacturing、Products、产品详情、Resources、FAQ 和国际询盘页。

动效基础已接入 GSAP + ScrollTrigger：首屏遮罩揭开、标题位移/压缩归位、滚动标题与卡片 stagger、图片 reveal/parallax，并对 `prefers-reduced-motion` 做了降级处理。询盘表单当前为前端完成态，后续可接入 CRM、邮件 API 或站点函数。

在 PowerShell 中运行：

```powershell
$nodeDir='C:\Users\ALEXELME\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin'
$env:Path="$nodeDir;$env:Path"
cd .\app
pnpm install
pnpm dev
```

生产构建：`pnpm build`；代码检查：`pnpm lint`。可交付构建文件已同步到 `D:\codexnew\outputs\websites\combokids-rebuild\dist`。
