# 人人大陆介绍专页

《人人大陆》是人人Codex开发的奇幻冒险3D网页MMO。介绍站沿用游戏的深绿与古铜金配色，面向玩家和想在人人Codex上修改游戏的开发者。

| 页面 | 路由 | 内容 |
| --- | --- | --- |
| 游戏介绍 | `/renrenmmo/` | 《裂隙余烬》、七桥河谷路线、四职业、组队、军装、采矿、林场、昼夜、巨龙、联系方式和开发教程 |
| 玩家图鉴 | `/renrenmmo/catalog/` | 搜索角色、怪物、装备、物品、技能和规则。45 张表格可对照属性、价格、强化、符文和掉落 |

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

1. 将 `app/renrenmmo/`、`app/experience.tsx`、`app/river-valley.tsx`、`lib/` 和 `content/PLAYER_CATALOG.md` 一起接入官网 App Router，保留 `public/assets/` 中图片的访问路径。图鉴由构建进程从项目根目录的 `content/` 读取，构建依赖包含 `react-markdown` 和 `remark-gfm`。
2. 介绍页使用 `app/style.css` 的 `.world-page` 样式，接入时省略独立预览用的全局 body 边距。图鉴路由自行引入 `catalog.css`。
3. 将两页的 metadata 和 sitemap 条目合并到官网，保留两条独立的规范网址。
4. 官网导航及首页案例入口链接至 `/renrenmmo/`。玩家可以从介绍页首屏、桌面导航和手机菜单打开图鉴，也可以直接分享图鉴的章节链接。
5. 本项目根页用于独立预览。正式发布沿用官网已有流程。

## 内容与素材

介绍站对应游戏 **v1.16.0**，取自 [开发分支提交 `38fe8fb`](https://github.com/renrencodex/renrenmmo/commit/38fe8fbd8444d09c4f4d4b8ea67782935781a7de)。`lib/game-release.mjs` 记录版本、统计、提交和路由。首页教学命令使用该提交创建开发分支，避免默认分支与教程进度不同。源码入口保留 [GitHub](https://github.com/renrencodex/renrenmmo) 和 [Gitee](https://gitee.com/renrencodex/renrenmmo)。

- `app/experience.tsx` 负责首屏、联系二维码、架构图解、开发教程和源码入口。试玩仅在 `NEXT_PUBLIC_PLAY_URL` 指向有效的 HTTPS 地址时显示。
- `app/river-valley.tsx` 提供中桥、南部哨站、北二桥、铁心洲、南三桥五条路线，介绍 v1.10.0 至 v1.16.0 的更新。新版地图及林场、河湾和夜景均取自游戏，见[素材来源](assets/SOURCES.md)和[第三方声明](assets/THIRD_PARTY_NOTICES.md)。
- `content/PLAYER_CATALOG.md` 以游戏图鉴的 42 张表为基础，另从共享定义生成职业散件与军装单件、宝石切割、野外符文单件三张表。463 种物品中有 74 件主手武器。29 套防具包含四职业各七套军装及一套通用拾荒者，24 个职业散件系列另计。每个职业有六项主动技能和两项被动，另有通用跳跃和翻滚。
- 站内图鉴补充操作、组队、每周悬赏、昼夜、林场和铁心洲争矿规则，校正人形 NPC 分类、法力药水战败掉落、锻造铁链用途和法杖说明。武器分享地址按名称生成，如 `/renrenmmo/catalog/#武器-荒牙月斧`。保留旧版北桥、巨龙、铁匠、武器、护甲与阶级套装章节链接。
- 图鉴中的源码和文档链接都指向对应游戏提交。网页从本站静态文件加载，浏览和构建都不依赖游戏仓库或游戏服务。

### 同步新版本

1. 在游戏工作区准备好对应提交和 pnpm 依赖。按同一提交更新 `lib/game-release.mjs`、首页、`content/PLAYER_CATALOG.md` 及测试。与上游图鉴对比时保留仍适用的站内说明，调整失效锚点。
2. 在介绍站根目录运行下面的同步脚本。它只读取游戏仓库，检查游戏提交、共享规则、物品名称、商店价格和站内统计。`--write` 将三张单件表写入站内图鉴，不替换其他章节，省略时只做检查。命令中的路径换成自己的游戏仓库。

```bash
node scripts/sync-catalog-items.mjs /path/to/renrenmmo --write
node scripts/sync-catalog-items.mjs /path/to/renrenmmo
```

3. 对照游戏的 `packages/client/src/assets/monster-portraits/`、`packages/client/public/ui/` 和 `docs/images/` 核对头像、登录背景、装备图标和联系二维码。同步第三方声明与素材来源。更换地图截图时重新校验地图标记坐标。
4. 运行类型检查、测试和生产构建。用 `python3 -m http.server 5181 --bind 127.0.0.1 --directory out` 提供静态预览，另开终端运行 `node scripts/review-browser.mjs`。如未安装 Playwright，可用 `PLAYWRIGHT_MODULE` 和 `CHROMIUM_PATH` 指定已有模块和浏览器，`REVIEW_BASE_URL` 可覆盖预览地址。

## 后续验收事项

- 需要官网源码才能完成正式导航、首页卡片与主题隔离接入。
- 需要正式游戏网址才能验证试玩入口。
- 图库使用开发环境角色与地图，仍可补拍正式战斗和首领实机画面。
- 上手教程依据代码和平台官方文档编写，尚未在一台全新人人Codex电脑上完成端到端实操，未创建教学数据库或更改线上服务。
- 第一次修改需求已提供，未实际修改游戏仓库；其教学验证与前后效果截图尚待独立副本完成。
- 尚未提供真实设备性能及Lighthouse指标，不能把构建通过当作移动端性能验收。

浏览器回归脚本 `scripts/review-browser.mjs` 检查桌面 1440×900、手机 390×844 和 844×390，涵盖地图选择、图鉴跳转、四职业武器、军装、宝石与符文搜索、旧章链接、头像加载及表格横向阅读。

## 审查记录

审查发现与修复、浏览器回归结果及发布前待办详见 [artifacts/REVIEW.md](artifacts/REVIEW.md)。
