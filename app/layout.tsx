import type { Metadata } from 'next';
import { GAME_VERSION, INTRO_PATH } from '../lib/game-release.mjs';
import './style.css';

const title = '人人大陆｜奇幻冒险3D网页MMO｜人人Codex';
const description = `跟随《裂隙余烬》的故事探索七桥河谷，组队护送物资、挑战南三桥巨龙。查阅${GAME_VERSION}玩家图鉴，对比职业、装备与符文，在人人Codex学习开发页游。`;
export const metadata: Metadata = {
  metadataBase: new URL('https://renrencodex.com'),
  title, description,
  icons: { icon: { url: '/assets/favicon.svg', type: 'image/svg+xml' } },
  alternates: { canonical: INTRO_PATH },
  openGraph: { title, description, url: INTRO_PATH, images: ['/assets/login-landscape.webp'] },
};
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="zh-CN"><body>{children}</body></html> }
