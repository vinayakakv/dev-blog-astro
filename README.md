# Vinayaka's Online Space

- Hosted at https://vinayakakv.com.
- Built using https://astro.build/.
- Theme from https://edwardtufte.github.io/tufte-css/

## Running locally

```sh
bun i
bun run dev
```

The homepage embeds [Top Mountain](https://top-mountain.vinayakakv.com/) by
default in both development and production. To test changes to the
[viewer](https://github.com/vinayakakv/top-mountain), start it with `bun run dev`
in its own directory, then run `PUBLIC_TOP_MOUNTAIN_URL=http://localhost:5173/ bun run dev` here.

## Editing projects

Projects are temporarily unpublished. Rename `src/pages/_projects/` to
`src/pages/projects/` to restore the routes. Restore the Work navigation link
and the featured cards separately when ready.

Create one MDX file per project in `src/content/projects/`. The filename sets
the URL, so `search.mdx` appears at `/projects/search/`. Start with frontmatter
like this and write the rest of the page in Markdown or MDX.

```mdx
---
title: My project
category: Independent · WebGL
summary: A short description for the card and the project page.
image: ./images/my-project.webp
imageAlt: A screenshot of the project dashboard.
order: 35
featured: true
draft: false
---

What I built and why.
```

- Set `featured: true` to include the card in Selected work on the homepage.
  It defaults to false. There is no limit on featured projects.
- Lower `order` values appear first on both pages and in Next project navigation.
  Ties use the filename.
- Set `draft: true` to preview a project locally and exclude it from production.
- Put images in `src/content/projects/images/` and set `image` to a path
  relative to the MDX file. Astro processes the asset for both the card and
  detail page. Cards crop to 500:260 and detail pages show the entire image.
- Use `imageAlt` to describe meaningful images. For decorative artwork, omit
  it. Omit `image` for a text-only project.
