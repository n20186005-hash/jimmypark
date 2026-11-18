import type { APIRoute } from 'astro';
import { seo } from '../data/attraction';
import { nearbyGuides } from '../data/nearbyGuides';
import { practicalGuides } from '../data/practicalGuides';

/**
 * Sitemap（建置時自動產生）
 *
 * 改為動態端點的目的：
 * 1. URL 一定與實際產生出來的頁面一致，不會出現 sitemap 指向 404；
 * 2. 與 astro.config 的 `trailingSlash: 'never'` 對齊，避免 sitemap 裡的網址
 *    與 Canonical 不一致，造成 Google 判定為重複頁面；
 * 3. lastmod 只在內容實質更新時修改，避免重建時虛報更新日期。
 */
const pages: { path: string; changefreq: string; priority: string; images?: string[] }[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0', images: [`${seo.url}${seo.image}`] },
  { path: '/route', changefreq: 'monthly', priority: '0.9' },
  { path: '/photo-guide', changefreq: 'monthly', priority: '0.9' },
  { path: '/food', changefreq: 'monthly', priority: '0.8' },
  { path: '/postcard', changefreq: 'monthly', priority: '0.7' },
  { path: '/privacy', changefreq: 'yearly', priority: '0.3' },
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.3' },
  { path: '/terms-of-service', changefreq: 'yearly', priority: '0.3' },
  { path: '/cookie-settings', changefreq: 'yearly', priority: '0.3' },
  { path: '/sources', changefreq: 'monthly', priority: '0.6' },
  { path: '/image-credits', changefreq: 'monthly', priority: '0.5' },
  { path: '/nearby', changefreq: 'monthly', priority: '0.9' },
  { path: '/nearby/facilities', changefreq: 'monthly', priority: '0.8' },
  { path: '/guide', changefreq: 'monthly', priority: '0.9' },
  ...practicalGuides.map((guide) => ({ path: `/guide/${guide.slug}`, changefreq: 'monthly', priority: '0.8' })),
  ...nearbyGuides.map((guide) => ({ path: `/nearby/${guide.slug}`, changefreq: 'monthly', priority: '0.8', images: guide.image ? [`${seo.url}/images/${guide.image}`] : [] })),
];

export const GET: APIRoute = () => {
  const lastmod = '2026-11-18';

  const urls = pages
    .map((page) => {
      const loc = `${seo.url}${page.path}`;
      const images = (page.images ?? [])
        .map((image) => `    <image:image>\n      <image:loc>${image}</image:loc>\n    </image:image>`)
        .join('\n');
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${page.changefreq}</changefreq>`,
        `    <priority>${page.priority}</priority>`,
        images,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
