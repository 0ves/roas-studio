import type { APIRoute } from "astro";
import { siteConfig } from "../data/site";
import { projects } from "../data/projects";

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString();

  const pages = [
    {
      loc: `${siteConfig.url}/`,
      changefreq: "weekly",
      priority: "1.0",
      images: [`${siteConfig.url}/og-image.png`],
    },
    {
      loc: `${siteConfig.url}/work/`,
      changefreq: "weekly",
      priority: "0.9",
      images: projects.map((p) => `${siteConfig.url}${p.image}`),
    },
    {
      loc: `${siteConfig.url}/influencer-marketing/`,
      changefreq: "weekly",
      priority: "0.9",
      images: [`${siteConfig.url}/images/yourlittlehijabi.webp`],
    },
  ];

  const urls = pages
    .map(
      (page) => `  <url>
    <loc>${page.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
${page.images
  .map(
    (img) => `    <image:image>
      <image:loc>${img}</image:loc>
    </image:image>`
  )
  .join("\n")}
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
