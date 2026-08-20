# ComboKids 现有站点构筑解析

分析对象： [http://www.combokids.com/index.html](http://www.combokids.com/index.html) 的静态下载快照。

## 1. 站点总体结构

这是一个以企业展示和 B2B 询盘为目标的多页面静态站点，不是日用品电商交易系统。页面通过统一的固定顶部导航和统一页脚串联，产品、工厂能力、资质、FAQ 与联系方式构成主要转化链路。

```text
Home
├─ Hero banner / 轮播
├─ Manufacturing / Strength & Abilities
├─ New Products
├─ Develop with Us / Advantage
├─ Benefits / Great Prices / Quality
└─ 联系方式与页脚

About Us
├─ Company / Profile
├─ Culture
├─ Honors
└─ Company Milestones

Facility
├─ TQM / 质量管理
├─ Testing Facilities
├─ Plastic Injection
├─ Warehouse Management
└─ Manufacturing Video

Products
├─ Stroller
├─ Crib
├─ Rocker
├─ High Chair
└─ 产品展示图集 / 分类锚点

News
├─ News Update
├─ 企业动态
└─ BSCI / CCC / FDA / ISO 等资质内容

FAQ ─ 问题折叠列表
Contact ─ 联系信息 + 百度地图
```

## 2. 页面与内容模块

| 页面 | 当前职责 | 重构时建议 |
|---|---|---|
| `index.html` | 品牌第一印象、制造能力、产品和优势展示 | 重新聚焦“产品类别 + 工厂能力 + 询盘 CTA”，减少长段落和重复图片 |
| `About.html` | 公司介绍、文化、荣誉、里程碑 | 采用时间线、数据卡和证书墙，避免纯文字堆叠 |
| `Facility.html` | 质量、检测、注塑、仓储、视频 | 以流程图和可验证数据展示“从材料到出货”的能力 |
| `Products.html` | 产品类别和产品图集 | 变成可筛选的产品目录，补充型号、尺寸、年龄段、认证和下载入口 |
| `News.html` | 新闻、认证与企业更新 | 将新闻与证书拆成两个模块，添加发布日期、详情页和结构化元数据 |
| `FAQ.html` | 常见问题折叠列表 | 按 MOQ、打样、交期、认证、定制、物流分组，并提供询盘入口 |
| `Contact.html` | 电话、邮箱、地址、地图 | 增加表单校验、隐私提示、成功反馈和多渠道联系按钮 |

## 3. 现有技术组成

- 页面：静态 HTML，多页面复制公共头部和页脚。
- 样式：`public.css`、`style.css`、`jquery.bxslider.css`，另含 `hwLayer.css`、`vedio.css`。
- 脚本：jQuery 1.11.3、bxSlider、站点自定义 `index.js.dl`。
- 交互：轮播、移动端菜单、导航下拉、悬停效果、首页标签切换、锚点平滑滚动、FAQ 折叠、表单/分页相关点击行为。
- 媒体：工厂视频 `source/assets/media/Combo.mp4`。
- 地图：Contact 页嵌入百度地图，并抓取到少量地图运行时资源。

## 4. 当前主要问题

1. 视觉层级偏旧：固定 1200px 内容宽度、蓝色高亮、灰色大块背景和大量横向图文区，缺少清晰的首屏价值主张。
2. 信息架构混杂：产品、工厂能力、认证、新闻和企业介绍互相跳转，用户难以快速判断产品范围、合作流程和下一步动作。
3. 国际化不足：页面只有英文主文案，但地址、电话、文案格式、大小写和拼写不统一；“Manufactuer”等文字存在拼写问题。
4. 可维护性较差：公共结构重复在多个 HTML 文件中，脚本使用 `.dl` 后缀，资源引用存在大小写和相对路径不一致。
5. 资源完整性不足：扫描到多项 CSS 背景图和控件图在当前地址返回 404；详情见 `missing-resources.csv`。这会造成 banner、按钮、背景或轮播控件缺失。
6. 交互有占位痕迹：部分导航项使用 `javascript:`，部分子菜单看起来像未完成页面；移动端导航通过负值定位隐藏，响应式策略不够稳健。
7. 转化链路弱：虽然电话、邮箱和询盘入口存在，但产品详情缺少规格、认证和下载资料，Contact 页也缺少清晰的表单反馈和隐私说明。

## 5. 推荐的新站信息架构

```text
Home
Products
  ├─ Strollers
  ├─ Cribs & Co-sleepers
  ├─ Rockers
  └─ High Chairs
Manufacturing
  ├─ Quality System
  ├─ Testing & Certifications
  ├─ Production Process
  └─ Factory Video
About
  ├─ Company
  ├─ Culture
  └─ Milestones
Resources
  ├─ News
  ├─ FAQ
  └─ Catalog / Certifications
Contact / Request a Quote
```

## 6. 重构优先级

### P0：先恢复清晰转化

- 首屏加入明确的品牌定位、产品范围、工厂规模和 `Request a Quote`。
- 统一产品分类，补足每个 SKU 的型号、图集、规格和认证字段。
- 修复所有资源路径，移除失效背景图和残留运行时文件。

### P1：提升信任与国际化

- 重新整理认证、检测设备、质量流程和客户合作流程。
- 建立中英文内容模型，统一电话、地址、邮箱、日期和单位格式。
- 增加 SEO 标题、描述、Open Graph、语义化 heading 和图片 alt 文本。

### P2：提升维护效率

- 将公共 Header、Footer、CTA、Card、Gallery、FAQ 抽成组件。
- 图片统一转 WebP/AVIF，按 hero、卡片、详情图使用不同尺寸。
- 用真正的 `.js` 文件和模块化构建替代 `.dl` 资源，并为表单接入可靠的后端或邮件服务。
