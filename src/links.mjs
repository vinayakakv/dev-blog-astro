export const site = "https://vinayakakv.com"

/** @param {string} href */
export function linkAttributes(href) {
  const url = URL.parse(href, site)
  if (url && ["http:", "https:"].includes(url.protocol) && url.origin !== site)
    return { target: "_blank", rel: "noopener noreferrer" }
  return {}
}
