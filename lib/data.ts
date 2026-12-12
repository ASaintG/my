export const siteConfig = {
  name: "Anthony Saint Hernández González",
  shortName: "~/anthony",
  location: "Trujillo, Honduras",
  email: "anthonyhernandez1927@gmail.com",
  github: "https://github.com/ASaintG",
  linkedin:
    "https://www.linkedin.com/in/anthony-hernandez-gonzalez-0521601a5/",
};

export const stack = [
  {
    key: "backend" as const,
    items: ["C#", ".NET", "ASP.NET Core", "Python", "Node.js"],
  },
  {
    key: "frontend" as const,
    items: ["React", "Next.js", "TypeScript", "Vue.js", "Tailwind CSS"],
  },
  {
    key: "databases" as const,
    items: ["SQL Server", "PostgreSQL", "MongoDB", "BigQuery"],
  },
  {
    key: "devops" as const,
    items: ["Docker", "CI/CD (GitHub Actions)", "Azure", "AWS", "VPS (Linux)"],
  },
];

export const featuredProject = {
  href: "#",
};

export const botProject = {
  href: "https://github.com/ASaintG/botw",
  icon: "bot" as const,
};

export const showcaseProjects = [
  { key: "adTech" as const, icon: "database" as const, href: "#" },
  { key: "clinical" as const, icon: "layoutDashboard" as const, href: "#" },
  { key: "orders" as const, icon: "workflow" as const, href: "#" },
  { key: "survey" as const, icon: "webhook" as const, href: "#" },
];

export const socialLinks: Array<{
  label: string;
  handle: string;
  href: string;
  icon: "github" | "linkedin";
}> = [
  {
    label: "GitHub",
    handle: "@ASaintG",
    href: siteConfig.github,
    icon: "github",
  },
  {
    label: "LinkedIn",
    handle: "Anthony Saint Hernández",
    href: siteConfig.linkedin,
    icon: "linkedin",
  },
];
