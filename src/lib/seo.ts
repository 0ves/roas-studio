import { siteConfig, faqs } from "../data/site";
import { projects } from "../data/projects";
import { creators } from "../components/influencers/data";

export function getBaseSchemas() {
  const organizationId = `${siteConfig.url}/#organization`;
  const websiteId = `${siteConfig.url}/#website`;

  return [
    {
      "@type": "ProfessionalService",
      "@id": organizationId,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/icon-192.png`,
      },
      image: `${siteConfig.url}/og-image.png`,
      description: siteConfig.description,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.location.city,
        addressRegion: siteConfig.location.region,
        addressCountry: siteConfig.location.country,
      },
      areaServed: ["IN", "Global"],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        email: siteConfig.email,
        contactType: "sales",
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      publisher: { "@id": organizationId },
      inLanguage: "en",
    },
  ];
}

export function getHomeSchemas() {
  const organizationId = `${siteConfig.url}/#organization`;

  return [
    {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/#webpage`,
      url: `${siteConfig.url}/`,
      name: `${siteConfig.name} | Digital Growth Agency`,
      description: siteConfig.description,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      about: { "@id": organizationId },
    },
    {
      "@type": "ItemList",
      name: "ROAS STUDIO Core Services",
      itemListElement: [
        "Performance Marketing & Meta Ads",
        "End-to-End Content Production",
        "Social Media & Page Management",
        "Influencer Marketing",
        "Web Dev & AI Automation",
      ].map((serviceName, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: serviceName,
          provider: { "@id": organizationId },
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];
}

export function getWorkSchemas() {
  const organizationId = `${siteConfig.url}/#organization`;

  return [
    {
      "@type": "CollectionPage",
      "@id": `${siteConfig.url}/work/#webpage`,
      url: `${siteConfig.url}/work/`,
      name: `Our Work | ${siteConfig.name}`,
      description:
        "Portfolio of high-converting websites, luxury e-commerce showcases, and corporate platforms engineered by ROAS STUDIO.",
      isPartOf: { "@id": `${siteConfig.url}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteConfig.url}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Our Work",
          item: `${siteConfig.url}/work/`,
        },
      ],
    },
    {
      "@type": "ItemList",
      name: "ROAS STUDIO Portfolio Projects",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          url: project.href,
          image: `${siteConfig.url}${project.image}`,
          datePublished: project.year,
          keywords: project.tags.join(", "),
          creator: { "@id": organizationId },
        },
      })),
    },
  ];
}

export function getInfluencerSchemas() {
  const organizationId = `${siteConfig.url}/#organization`;

  return [
    {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/influencer-marketing/#webpage`,
      url: `${siteConfig.url}/influencer-marketing/`,
      name: `Influencer Marketing | ${siteConfig.name}`,
      description:
        "Connect your brand with vetted Instagram and digital creators who drive authentic engagement, trust, and sales.",
      isPartOf: { "@id": `${siteConfig.url}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteConfig.url}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Influencer Marketing",
          item: `${siteConfig.url}/influencer-marketing/`,
        },
      ],
    },
    {
      "@type": "Service",
      name: "Influencer Marketing & Creator Campaigns",
      provider: { "@id": organizationId },
      areaServed: ["IN", "Global"],
      description:
        "End-to-end creator sourcing, campaign briefing, content production, and ROI tracking across fashion, beauty, lifestyle, food, tech, and fitness.",
    },
    {
      "@type": "ItemList",
      name: "ROAS STUDIO Creator Network",
      numberOfItems: creators.length,
      itemListElement: creators.map((creator, index) => {
        const cleanHandle = creator.username.replace("@", "");
        return {
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Person",
            name: creator.name,
            alternateName: creator.username,
            description: creator.niche,
            image: `${siteConfig.url}${creator.image}`,
            sameAs: [`https://www.instagram.com/${cleanHandle}/`],
          },
        };
      }),
    },
  ];
}
