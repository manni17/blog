export const SITE_NAV_ITEMS = [
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "work", label: "Work", href: "/#work" },
  { id: "case-study", label: "Case Study", href: "/case-study/ai-governance" },
  { id: "writing", label: "Writing", href: "/blog" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function activeNavForPath(urlPath) {
  if (!urlPath) return null;
  if (urlPath === "/case-study/ai-governance") return "case-study";
  if (urlPath === "/blog" || urlPath.startsWith("/blog/")) return "writing";
  return null;
}

export function renderUnifiedNavHtml(activeId = null, { withId = false } = {}) {
  const idAttr = withId ? ' id="nav"' : "";
  const links = SITE_NAV_ITEMS.map((item) => {
    const active = item.id === activeId;
    const attrs = active ? ' class="is-active" aria-current="page"' : "";
    return `<a href="${item.href}"${attrs}>${item.label}</a>`;
  }).join("");
  return `<header${idAttr} class="site-header site-unified-nav"><a class="site-brand" href="/">Muhanad Mukashfi</a><nav class="site-nav" aria-label="Primary">${links}</nav></header>`;
}
