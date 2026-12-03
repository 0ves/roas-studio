export interface Project {
  number: string;
  title: string;
  category: string;
  filterGroup: "Corporate" | "E-Commerce" | "Brand Showcase";
  description: string;
  year: string;
  image: string;
  url: string;
  href: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    number: "01",
    title: "The Shoe Kicks",
    category: "Luxury Footwear & 3D Atelier",
    filterGroup: "E-Commerce",
    description:
      "Crafted an editorial luxury e-commerce showcase for a bespoke footwear atelier with 3D concept motion, curated silhouettes, and seamless concierge ordering.",
    year: "2026",
    image: "/images/projects/shoekicks.webp",
    url: "theshoekicks.com",
    href: "https://www.theshoekicks.com/",
    tags: ["Luxury E-Commerce", "3D Showcase", "Branding"],
  },
  {
    number: "02",
    title: "Jee Technologies",
    category: "Corporate IT & E-Commerce",
    filterGroup: "Corporate",
    description:
      "Built a conversion-focused IT infrastructure and corporate hardware rental platform featuring laptop sales, enterprise server configurations, and certified green e-waste recycling.",
    year: "2025",
    image: "/images/projects/jee.webp",
    url: "jeetechnologies.com",
    href: "https://jeetechnologies.com/",
    tags: ["Corporate IT", "Rental Catalog", "SEO"],
  },
  {
    number: "03",
    title: "VMP Global Exim",
    category: "International Trade & Export",
    filterGroup: "Corporate",
    description:
      "Designed a trust-first export-import and global sourcing website crafted to engage international buyers and drive qualified B2B trade inquiries.",
    year: "2025",
    image: "/images/projects/vmp.webp",
    url: "vmpglobalexim.com",
    href: "https://vmpglobalexim.com/",
    tags: ["Export-Import", "B2B Lead Gen", "UI/UX"],
  },
  {
    number: "04",
    title: "AG Production",
    category: "Brand Showcase & Signboards",
    filterGroup: "Brand Showcase",
    description:
      "Developed a sleek dark-mode product showcase for a modern commercial signboard company, spotlighting custom illuminated displays and outdoor brand installations.",
    year: "2025",
    image: "/images/projects/agproduction.webp",
    url: "agproduction.vercel.app",
    href: "https://agproduction.vercel.app/",
    tags: ["Dark UI", "Product Showcase", "Web Dev"],
  },
];
