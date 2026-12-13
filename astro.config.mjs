// @ts-check
import { defineConfig } from "astro/config"
import mdx from "@astrojs/mdx"
import sitemap from "@astrojs/sitemap"
import sectionizeHeadings from "@mdxvac/remark-sectionize-headings"
import remarkMath from "remark-math"
import rehypeKatex from "rehype-katex"
import inspectUrls from "@jsdevtools/rehype-url-inspector"

// Only blog articles use the section-based layout with margin notes.
function blogSections() {
  const sectionize = sectionizeHeadings()
  return (tree, file) => {
    if (!file.path?.replaceAll("\\", "/").includes("content/blog/")) return
    const children = tree.children
    const first = children.findIndex(
      (n) => !["mdxjsEsm", "import", "export"].includes(n.type),
    )
    if (first === -1) return
    // Wrap introductory paragraphs in the same layout as the other sections.
    if (children[first].type !== "heading" || children[first].depth !== 2) {
      children.splice(first, 0, {
        type: "heading",
        depth: 2,
        children: [{ type: "text", value: "" }],
      })
    }
    sectionize(tree)
  }
}

// https://astro.build/config
export default defineConfig({
  site: "https://vinayakakv.com",
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [blogSections, remarkMath],
    rehypePlugins: [
      rehypeKatex,
      // https://peoray.dev/blog/astro-open-link-new-tab
      [
        inspectUrls,
        {
          selectors: ["a[href]"],
          inspectEach(url) {
            url.node.properties.target = "_blank"
          },
        },
      ],
    ],
    extendDefaultPlugins: true,
    syntaxHighlight: "shiki",
    shikiConfig: {
      wrap: true,
      theme: "github-dark-default",
    },
  },
})
