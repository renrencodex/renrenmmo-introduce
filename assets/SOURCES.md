# 素材来源

本轮以[人人大陆游戏仓库的 v0.28.4 提交](https://github.com/renrencodex/renrenmmo/tree/38ad85f5f1fd0b96481815209fc3975e38905d39)为准。下表路径相对游戏仓库。除开发环境的持杖预览外，当前页面展示的图片都可在该提交中找到。素材使用说明见[第三方声明](THIRD_PARTY_NOTICES.md)。

| 站内文件（相对 `public/assets/`） | 来源 | 用途 |
| --- | --- | --- |
| `login-landscape.webp` | `packages/client/public/ui/login-landscape.webp` | 首页及分享预览。游戏登录背景使用 Thomas Cole 的 *The Departure*（1837） |
| `favicon.svg` | `packages/client/public/ui/favicon.svg` | 浏览器、首页和图鉴徽章 |
| `valley-map.webp` | `docs/acceptance/parchment/world.webp` | 七桥河谷实机全图，页面以 CSS 展示中间的卷轴，并按选定地点显示位置圈 |
| `world.webp` | `docs/acceptance/river-valley/middle.webp` | 七桥河谷开放时的中桥实机画面 |
| `mobile.webp` | `docs/acceptance/parchment/portrait.webp` | 手机竖屏上的羊皮纸地图 |
| `staff-run.jpg` | 2026-12-14 持杖动作验收的 `test/staff-run-1214/game-1-0.jpg` | 三种体型的持杖奔跑预览。该验收原图来自本地工作区，发布副本随介绍站保存 |
| `mage_staff_1.webp` | `packages/client/public/ui/mage_staff_1.webp` | 初星法杖图标 |
| `quaternius-weapons.webp` | `packages/client/public/ui/quaternius-weapons.webp` | 荒牙月斧使用游戏图集第二行第二格，映射见 `packages/client/src/ui.ts` |
| `catalog/*.webp` | `packages/client/src/assets/monster-portraits/` | 41 张普通怪、精锐及巨龙的等级头像。封面使用 20、25 和 30 级巨龙 |
| `contact/author-wechat.jpg`、`contact/wechat-group.jpg` | `docs/images/` 同名图片 | 作者微信与交流群原图。群二维码过期后，请先加作者微信 |

以上图片均按原文件复制。此次未引入 3D 源模型、贴图工程或可选动作包。`staff-run.jpg` 的 SHA-256 为 `2dd95cb45631f0d88419e5a925f05a52fdd316e881bf4ead223aaf99166f3898`。

旧版的 `equipment.webp`（早期装备试穿）与 `share.webp`（v0.7.2 村庄分享图）保留原地址，当前页面不再展示。
