import type { APIRoute } from "astro";
import { siteConfig } from "../data/site";
import { projects } from "../data/projects";
import { creators } from "../components/influencers/data";

export const GET: APIRoute = () => {
  const body = `# ${siteConfig.name}

> ${siteConfig.description}

ROAS STUDIO is a digital growth agency based in ${siteConfig.location.city}, ${siteConfig.location.region}, India. We combine conversion-focused web engineering, performance advertising, influencer partnerships, content production, and AI workflow automation.

## Primary Pages

- [Home](${siteConfig.url}/): Overview of ROAS STUDIO's services, brand partners, featured projects, creator network, process, FAQs, and project inquiry form.
- [Our Work](${siteConfig.url}/work/): Portfolio of websites and digital products engineered by ROAS STUDIO.
- [Influencer Marketing](${siteConfig.url}/influencer-marketing/): Curated creator network across fashion, beauty, lifestyle, food, fitness, music, and tech.
- [Full LLM Context](${siteConfig.url}/llms-full.txt): Detailed machine-readable catalog of services, featured projects, creators, and FAQs.

## Featured Portfolio Projects

${projects
  .map(
    (p) =>
      `- [${p.title}](${p.href}) (${p.category}, ${p.year}): ${p.description}`
  )
  .join("\n")}

## Creator Network Highlights (${creators.length} Creators)

${creators
  .slice(0, 6)
  .map((c) => {
    const stat = c.followers
      ? `${c.followers} followers`
      : c.reach && c.reach !== "N/A"
      ? `${c.reach} reach`
      : "Available for collaborations";
    return `- ${c.name} (${c.username}) — ${c.niche} (${stat})`;
  })
  .join("\n")}

## Contact

- Email: ${siteConfig.email}
- Phone / WhatsApp: ${siteConfig.phone} (${siteConfig.whatsappUrl})
- Location: ${siteConfig.location.city}, ${siteConfig.location.region}, India
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
