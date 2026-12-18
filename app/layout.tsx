import type { Metadata } from 'next';
import { GAME_VERSION, INTRO_PATH } from '../lib/game-release.mjs';
import './style.css';

const title = '人人大陆｜奇幻冒险3D网页MMO｜人人Codex';
const description = `《人人大陆》${GAME_VERSION}：探索昼夜交替的七桥河谷，到林场伐木、登铁心洲争矿、组队挑战南三桥巨龙。查阅四职业技能与装备图鉴，在人人Codex学习开发页游。`;
export const metadata: Metadata = {
  metadataBase: new URL('https://renrencodex.com'),
  title, description,
  icons: { icon: { url: '/assets/favicon.svg', type: 'image/svg+xml' } },
  alternates: { canonical: INTRO_PATH },
  openGraph: { title, description, url: INTRO_PATH, images: ['/assets/login-landscape.webp'] },
};
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="zh-CN"><body>{children}</body></html> }
