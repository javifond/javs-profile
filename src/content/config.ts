import { defineCollection, z } from "astro:content";

const info = defineCollection({
  type: "data",
  schema: z.object({
    name: z.string(),
    role: z.string().optional(),
    company: z.string().optional(),
    description: z.string(),
  }),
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
      current: z.boolean().optional(),
    }),
  ),
});

const socials = defineCollection({
  type: "data",
  schema: z.array(
    z.object({
      name: z.string(),
      link: z.string(),
    }),
  ),
});

const navigation = defineCollection({
  type: "data",
  schema: z.array(
    z.object({
      name: z.string(),
      componentId: z.string(),
    }),
  ),
});

export const collections = {
  info,
  experience,
  socials,
  navigation,
};
