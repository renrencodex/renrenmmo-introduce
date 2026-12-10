import type { Metadata } from 'next';
import { GAME_VERSION, INTRO_PATH } from '../lib/game-release.mjs';
import './style.css';

const title = '人人大陆｜奇幻冒险3D网页MMO｜人人Codex';
const description = `探索《裂隙余烬》的战士与法师、四人组队、七套防具与公共首领，查阅${GAME_VERSION}玩家图鉴，在人人Codex学习架构、修改玩法和开发页游。`;
export const metadata: Metadata = {
  metadataBase: new URL('https://renrencodex.com'),
  title, description,
  icons: { icon: { url: '/assets/favicon.svg', type: 'image/svg+xml' } },
  alternates: { canonical: INTRO_PATH },
  openGraph: { title, description, url: INTRO_PATH, images: ['/assets/share.webp'] },
};
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="zh-CN"><body>{children}</body></html> }
