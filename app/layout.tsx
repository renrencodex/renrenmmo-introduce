import type { Metadata } from 'next';
import './style.css';
export const metadata: Metadata = { metadataBase: new URL('https://renrencodex.com'), title: '人人大陆｜开源页游教学与二次开发｜人人Codex', description: '从一款能玩的3D MMO开始，理解架构、运行源码、修改玩法，在人人Codex开发自己的网页游戏。', alternates: { canonical: '/renrenmmo' }, openGraph: { images: ['/assets/share.webp'], title: '人人大陆 · 从冒险者到创造者' } };
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="zh-CN"><body>{children}</body></html> }
