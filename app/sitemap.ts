import type { MetadataRoute } from 'next';
import { CATALOG_PATH, INTRO_PATH } from '../lib/game-release.mjs';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [INTRO_PATH, CATALOG_PATH].map(path => ({ url: new URL(path, 'https://renrencodex.com').href }));
}
