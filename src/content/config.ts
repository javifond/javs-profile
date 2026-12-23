import { defineCollection, z } from "astro:content";

const titled = z.object({ title: z.string(), text: z.string() });

const page = defineCollection({
  type: "data",
  schema: z.object({
    metaTitle: z.string().max(65),
    metaDescription: z.string().max(160),
    role: z.string(),
    headline: z.string(),
    intro: z.string(),
    contactCta: z.string(),
    projectsCta: z.string(),
    cv: z.string(),
    nav: z.object({
      experience: z.string(),
      projects: z.string(),
      stack: z.string(),
      label: z.string(),
      skip: z.string(),
      language: z.string(),
    }),
    stats: z.array(z.object({ value: z.string(), label: z.string() })),
    pillarsTitle: z.string(),
    pillars: z.array(titled),
    projectsTitle: z.string(),
    experienceTitle: z.string(),
    earlier: z.string(),
    stackTitle: z.string(),
    stack: z.array(z.object({ label: z.string(), items: z.string() })),
    contactTitle: z.string(),
    notFound: z.object({
      title: z.string(),
      text: z.string(),
      back: z.string(),
    }),
  }),
});

const projects = defineCollection({
  type: "data",
  schema: z.array(
    z.object({
      name: z.string(),
      badge: z.string(),
      description: z.string(),
      url: z.string().url(),
      linkLabel: z.string(),
    }),
  ),
});

const experience = defineCollection({
  type: "data",
  schema: z.array(
    z.object({
      title: z.string(),
      dates: z.string(),
      company: z.string(),
      description: z.string(),
      stack: z.array(z.string()),
    }),
  ),
});

const socials = defineCollection({
  type: "data",
  schema: z.array(
    z.object({
      name: z.string(),
      link: z.string().url(),
    }),
  ),
});

export const collections = {
  page,
  projects,
  experience,
  socials,
};
