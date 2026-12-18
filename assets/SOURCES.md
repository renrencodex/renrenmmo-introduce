# 素材来源

本轮以[人人大陆游戏仓库的 v1.16.0 提交](https://github.com/renrencodex/renrenmmo/tree/38fe8fbd8444d09c4f4d4b8ea67782935781a7de)为准。下表路径相对游戏仓库，当前页面展示的图片都可在该提交中找到。素材使用说明见[第三方声明](THIRD_PARTY_NOTICES.md)。

| 站内文件（相对 `public/assets/`） | 来源 | 用途 |
| --- | --- | --- |
| `login-landscape.webp` | `packages/client/public/ui/login-landscape.webp` | 首页及分享预览。游戏登录背景使用 Thomas Cole 的 *The Departure*（1837） |
| `favicon.svg` | `packages/client/public/ui/favicon.svg` | 浏览器、首页和图鉴徽章 |
| `valley-map.webp` | `docs/acceptance/iron-isle/world.webp` | v1.11.0 铁心洲开放后的七桥河谷全图，截取 1140×720 原图中间 600 像素宽的卷轴，标记五条路线 |
| `river-dusk.webp` | `docs/acceptance/nature/river-dusk.webp` | 铁心洲河湾的黄昏与桥面 |
| `chop.webp` | `docs/acceptance/nature/chop.webp` | 林场侧向挥斧伐木 |
| `home-night.webp` | `docs/acceptance/nature/home-night.webp` | 入夜后石溪村的窗灯与门前照明 |
| `mage_staff_1.webp` | `packages/client/public/ui/mage_staff_1.webp` | 初星法杖图标 |
| `quaternius-weapons.webp` | `packages/client/public/ui/quaternius-weapons.webp` | 荒牙月斧使用游戏图集第二行第二格，映射见 `packages/client/src/ui.ts` |
| `catalog/*.webp` | `packages/client/src/assets/monster-portraits/` | 41 张普通怪、精锐及巨龙的等级头像。封面使用 20、25 和 30 级巨龙 |
| `contact/author-wechat.jpg`、`contact/wechat-group.jpg` | `docs/images/` 同名图片 | 作者微信与交流群原图。群二维码过期后，请先加作者微信 |

以上图片均按原文件复制。三张实景取自游戏 v1.15.0 的开发环境验收。此次未引入 3D 源模型、贴图工程或可选动作包。

旧版的 `equipment.webp`（早期装备试穿）、`share.webp`（v0.7.2 村庄分享图）、`world.webp`（`docs/acceptance/river-valley/middle.webp`）、`mobile.webp`（`docs/acceptance/parchment/portrait.webp`）和 `staff-run.jpg` 保留原地址，当前页面不再展示。持杖预览来自 2026-12-14 本地验收的 `test/staff-run-1214/game-1-0.jpg`，SHA-256 为 `2dd95cb45631f0d88419e5a925f05a52fdd316e881bf4ead223aaf99166f3898`。
