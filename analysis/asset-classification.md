# 素材分类说明

原始按类型归档在 `source/assets/images`、`source/assets/media`、`source/styles` 和 `source/scripts`；面向重构使用的副本按业务用途归档在 `source/assets/catalog`。

| 分类 | 用途 | 典型文件 |
|---|---|---|
| `brand` | Logo、品牌识别和页脚版权 | `logo.png`, `ComboKids.png`, `copyright_logo.png` |
| `home` | 首页 banner、制造能力、优势和首页展示 | `banner1.jpg`–`banner3.jpg`, `home_advance_img*.png`, `zpc_img*.jpg` |
| `about` | 公司介绍、文化、联系信息图标 | `about_l_img.jpg`, `about_r_img.jpg`, `about_phone.png` |
| `facility` | 工厂、生产流程和工厂视频 | `product_*`, `Combo.mp4` |
| `products` | 产品展示图集 | `show_img*.jpg` |
| `news` | 资质与新闻配图 | `BSCI.jpg`, `ccc.jpg`, `FDA.jpg`, `ISO.jpg` |
| `contact` | 联系页图标、地图标记和微信图 | `contact_icon*.png`, `marker_red_sprite.png` |
| `ui` | 箭头、按钮、轮播、交互状态图 | `jt_*.png`, `btn_*.png`, `product_yf_*.png` |
| `backgrounds` | CSS 背景纹理或区块背景 | `zpc_bg.jpg` |

## 新增生成素材

以下 3 张图用于弥补原站缺失的装饰性视觉，不代表真实产品型号、工厂现场或认证事实：

| 文件 | 建议用途 | 说明 |
|---|---|---|
| `generated/hero-editorial.png` | 首页首屏氛围图 | 右侧留白，适合 opening 标题和蒙版揭示 |
| `generated/catalog-editorial.png` | 产品目录页 Banner | 用于产品叙事和分类页氛围，不替代产品实拍图 |
| `generated/paper-texture.png` | About / FAQ / Contact 背景纹理 | 低对比度纸张与织物质感，可作为滚动模块底图 |

## 资源状态

- 已下载图片：92 个。
- 已下载视频：1 个，`Combo.mp4`，约 24 MB。
- 已下载样式：5 个；脚本：3 个。
- `assets/other` 中的 `saved_resource*`、`getscript`、`api` 和视频播放器文件来自地图/视频运行时，应在重构时重新选型，不建议直接继承。
- 抓取过程中记录了 65 条失败/不可下载引用，完整清单在 `missing-resources.csv`；其中主要是 CSS 背景图、bxSlider 控件图和 Contact 页运行时请求。这批资源需要从原服务器备份、设计源文件或新版设计中补齐。

## 使用建议

1. `catalog` 目录中的文件作为设计和内容盘点输入。
2. 重构时先为产品图补充型号、类别、尺寸、年龄段、认证和是否可定制等结构化字段。
3. 原图保留在 `images`，交付前另生成压缩的 WebP/AVIF 派生图，不覆盖原始下载文件。
4. 生成素材原图保留在 `source/assets/generated`，分类副本保留在 `source/assets/catalog`。
