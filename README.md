# 人人大陆介绍专页

《人人大陆》是人人Codex开发的奇幻冒险3D网页MMO。介绍站沿用游戏的深绿与古铜金配色，面向玩家和想在人人Codex上修改游戏的开发者。

| 页面 | 路由 | 内容 |
| --- | --- | --- |
| 游戏介绍 | `/renrenmmo/` | 《裂隙余烬》、北桥物资争夺、个人仓库、温和 PvP、中桥巨龙、联系方式、架构和开源开发教程 |
| 玩家图鉴 | `/renrenmmo/catalog/` | 按章节浏览或搜索角色、怪物、战技、武器、防具、物品与配方。29 张表格支持属性和来源对照 |

## 运行与验证

Node.js 22+、pnpm 10：

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm test
pnpm build
```

开发端口为 5180，根地址也可预览游戏介绍。构建会把两页连同搜索和图像导出到 `out/`。试玩地址由 `NEXT_PUBLIC_PLAY_URL` 配置，填写有效的 HTTPS 游戏地址并重新构建后启用。

## 官网接入

官网源码不在当前工作区，本目录是独立Next.js交付工程，并未修改或部署官网。

1. 将 `app/renrenmmo/`、`app/experience.tsx`、`lib/` 和 `content/PLAYER_CATALOG.md` 一起接入官网 App Router，保留 `public/assets/` 中图片的访问路径。图鉴由构建进程从项目根目录的 `content/` 读取，构建依赖包含 `react-markdown` 和 `remark-gfm`。
2. 介绍页使用 `app/style.css` 的 `.world-page` 样式，接入时省略独立预览用的全局 body 边距。图鉴路由自行引入 `catalog.css`。
3. 将两页的 metadata 和 sitemap 条目合并到官网，保留两条独立的规范网址。
4. 官网导航及首页案例入口链接至 `/renrenmmo/`。玩家可以从介绍页首屏、桌面导航和手机菜单打开图鉴，也可以直接分享图鉴的章节链接。
5. 本项目根页用于独立预览。正式发布沿用官网已有流程。

## 内容与素材

本次内容对应游戏 **v0.15.13**、提交 `0f03e40`。首页介绍八章主线、北桥物资争夺与个人仓库、温和 PvP 掉落、移动战斗、远古巨龙的十一战及传奇附魔。教学内容与两个源码入口保留在 `app/experience.tsx`。[GitHub](https://github.com/renrencodex/renrenmmo) · [Gitee](https://gitee.com/renrencodex/renrenmmo)

图鉴基于游戏提交 `0f03e40` 的 `docs/PLAYER_CATALOG.md`。游戏文档首页仍标为 v0.15.0、8 项战技；本站按同一提交的 `GAME_VERSION` 和 `SKILL_IDS` 修正为 v0.15.13、7 项，其他图鉴内容从游戏文档同步。章节目录、表格和搜索结果都来自本站保存的 Markdown，源码链接指向同一游戏提交。浏览页面只需要本站的静态文件。

同步新版本时，从同一游戏提交更新以下内容，再运行上面的检查。

- 将游戏的 `docs/PLAYER_CATALOG.md` 复制到 `content/PLAYER_CATALOG.md`，按同一提交的源码核对版本与战技数量，在 `lib/game-release.mjs` 更新游戏版本和提交号。
- 对照游戏 README 更新首页介绍、图鉴封面数量和版本说明。游戏的 `packages/client/src/assets/monster-portraits/` 提供图鉴使用的 WebP 头像，同步到 `public/assets/catalog/`。新增物种时核对中文名和文件名映射。
- 更新素材来源、游戏第三方声明和 README 联系二维码。首页村庄、试穿和手机截屏保留为早期实机记录，图鉴头像使用对应版本游戏内的渲染图。见 [素材来源](assets/SOURCES.md) 和 [第三方声明](assets/THIRD_PARTY_NOTICES.md)。

## 后续验收事项

- 需要官网源码才能完成正式导航、首页卡片与主题隔离接入。
- 需要正式游戏网址才能验证试玩入口。
- 尚需专用演示角色补拍战斗、首领、造型截图；当前展示村庄、装备、手机三个真实场景。
- 上手教程依据代码和平台官方文档编写，尚未在一台全新人人Codex电脑上完成端到端实操，未创建教学数据库或更改线上服务。
- 第一次修改需求已提供，未实际修改游戏仓库；其教学验证与前后效果截图尚待独立副本完成。
- 尚未提供真实设备性能及Lighthouse指标，不能把构建通过当作移动端性能验收。

浏览器回归脚本 `scripts/review-browser.mjs` 检查桌面 1440×900、手机 390×844 和 844×390，涵盖介绍页交互、图鉴跳转、搜索、头像加载及表格横向阅读。

## 历史审查记录

审查发现与修复、浏览器回归结果及发布前待办详见 [artifacts/REVIEW.md](artifacts/REVIEW.md)。
