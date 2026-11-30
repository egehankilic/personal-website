function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return "http://localhost:3000";
  try {
    return new URL(raw).href;
  } catch {
    try {
      return new URL(`https://${raw}`).href;
    } catch {
      return "http://localhost:3000";
    }
  }
}

export const site = {
  name: "Egehan Kılıç",
  initials: "EK",
  title: "Software Developer & Koby Co-founder",
  description:
    "Egehan Kılıç (Egehan Kilic) is a software developer in Aachen working on complex, agentic AI systems: LLM agents, RAG pipelines and autonomous engineering workflows, including for EU-regulated, high-stakes domains. He works on Project ETHICA, a €6.2M EU-funded AI research project, and co-founded Koby, an AI startup.",
  url: resolveSiteUrl(),
  email: "egehanantalya@gmail.com",
  social: {
    github: "https://github.com/egehankilic",
    linkedin: "https://www.linkedin.com/in/egehankilic/",
    medium: "https://medium.com/@egehankilic",
  },
} as const;
