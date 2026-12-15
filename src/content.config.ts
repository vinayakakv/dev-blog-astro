import { glob } from "astro/loaders"
import { defineCollection, getCollection, z } from "astro:content"

const blog = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tldr: z.string(),
    draft: z.boolean().default(false),
  }),
})

export const getPosts = async () =>
  (await getCollection("blog")).filter((post) =>
    import.meta.env.PROD ? !post.data.draft : true,
  )

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.mdx" }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      image: image().optional(),
      imageAlt: z.string().default(""),
      category: z.string().min(1),
      summary: z.string().min(1),
      order: z.number().int(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
})

export const getProjects = async () =>
  (await getCollection("projects"))
    .filter(({ data }) => !import.meta.env.PROD || !data.draft)
    .sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id))

export const collections = { blog, projects }
