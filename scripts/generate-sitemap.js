import fs from 'fs';
import path from 'path';

// Define the root URL of the portfolio. Since it's not provided, we will use a dummy domain or environment variable.
const SITE_URL = process.env.VITE_SITE_URL || 'https://purnanshpatel.vercel.app'; // Modify domain as needed.

// Define routes that should be included in the sitemap
const routes = [
  '/',
  '/about',
  '/skills',
  '/experience',
  '/projects',
  '/certificates',
  '/contact',
  '/links',
  '/booking'
];

const generateSitemap = () => {
  const currentDate = new Date().toISOString().split('T')[0];

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routes.map(route => `
  <url>
    <loc>${SITE_URL}${route}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${route === '/' ? '1.0' : '0.8'}</priority>
  </url>
  `).join('').trim()}
</urlset>`;

  const publicDir = path.join(process.cwd(), 'public');
  
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Write sitemap.xml
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapContent.trim());
  console.log('✅ sitemap.xml generated successfully!');

  const robotsContent = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

  // Write robots.txt
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsContent);
  console.log('✅ robots.txt generated successfully!');
};

generateSitemap();
