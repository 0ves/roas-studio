import type { APIRoute } from "astro";
import { siteConfig, faqs } from "../data/site";
import { projects } from "../data/projects";
import { creators } from "../components/influencers/data";

export const GET: APIRoute = () => {
  const body = `# ${siteConfig.name} — Complete Machine-Readable Profile

> ${siteConfig.description}

- Canonical Website: ${siteConfig.url}/
- Headquarters: ${siteConfig.location.city}, ${siteConfig.location.region}, India
- Email: ${siteConfig.email}
- Phone / WhatsApp: ${siteConfig.phone} (${siteConfig.whatsappUrl})

## Services

1. **Performance Marketing & Meta Ads**: Data-driven Meta and Google Ads management designed to scale reach, lower acquisition costs, and maximize measurable ROAS.
2. **End-to-End Content Production**: Scripting, shooting, and editing high-retention video assets and viral reels.
3. **Social Media & Page Management**: Daily scheduling, community engagement, and profile optimization.
4. **Influencer Marketing**: Creator sourcing, campaign briefing, execution, and reporting across Instagram and digital communities.
5. **Web Development & AI Automation**: High-converting landing pages, full-stack web apps, and AI-powered lead capture and CRM/WhatsApp automation workflows.

## Delivery Process

1. **Discover**: Business, audience, and competitor research to define growth strategy.
2. **Plan & Design**: UX architecture, visual design system, and campaign roadmap.
3. **Build & Market**: Website engineering, ad campaign launch, creator activations, and AI workflow integration.
4. **Optimize & Scale**: Continuous analytics monitoring, conversion optimization, and scaling.

## Featured Projects (Ordered)

${projects
  .map(
    (p) => `### ${p.number}. ${p.title}
- Live URL: ${p.href}
- Category: ${p.category}
- Year: ${p.year}
- Tags: ${p.tags.join(", ")}
- Summary: ${p.description}`
  )
  .join("\n\n")}

## Influencer & Creator Network (${creators.length} Creators)

${creators
  .map((c) => {
    const clean = c.username.replace("@", "");
    const metric = c.followers
      ? `Followers: ${c.followers}`
      : c.reach && c.reach !== "N/A"
      ? `Reach: ${c.reach}`
      : "Status: Available";
    return `- **${c.name}** (${c.username}) | Category: ${c.category} | Niche: ${c.niche} | ${metric} | Profile: https://www.instagram.com/${clean}/`;
  })
  .join("\n")}

## Frequently Asked Questions

${faqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
