import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Seo from "@/components/Seo";
import SiteChrome from "@/components/SiteChrome";
import { formatPostDate, getAllBlogPosts } from "@/lib/blog";
import {
  ALL_CATEGORY,
  BLOG_CATEGORIES,
  categoryForSlug,
  categoryLabel,
} from "@/lib/blogCategories.mjs";
import { getPage } from "@/lib/site";

const FILTERS = [ALL_CATEGORY, ...BLOG_CATEGORIES];

const BlogHome = () => {
  const posts = getAllBlogPosts();
  const page = getPage("blog");
  const [searchParams, setSearchParams] = useSearchParams();

  const requested = searchParams.get("category") ?? ALL_CATEGORY.id;
  const active = FILTERS.some((filter) => filter.id === requested) ? requested : ALL_CATEGORY.id;

  const counts = useMemo(() => {
    const next: Record<string, number> = { all: posts.length };
    for (const category of BLOG_CATEGORIES) next[category.id] = 0;
    for (const post of posts) {
      const id = categoryForSlug(post.slug);
      if (id && id in next) next[id] += 1;
    }
    return next;
  }, [posts]);

  const visible = active === ALL_CATEGORY.id ? posts : posts.filter((post) => categoryForSlug(post.slug) === active);

  const select = (id: string) => {
    const next = new URLSearchParams(searchParams);
    if (id === ALL_CATEGORY.id) next.delete("category");
    else next.set("category", id);
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };

  // Keep the prerendered filter script (if the static HTML is still attached) from fighting React.
  useEffect(() => {
    document.querySelectorAll("script[data-blog-filters]").forEach((node) => node.remove());
  }, []);

  const status =
    active === ALL_CATEGORY.id
      ? `Showing all ${visible.length} essays`
      : `Showing ${visible.length} of ${posts.length} essays in ${categoryLabel(active)}`;

  return (
    <SiteChrome>
      <Seo title={page.title} description={page.description} path={page.path} type={page.type} />
      <div className="blog-hero">
        <p className="blog-eyebrow">Writing · Steller</p>
        <h1 className="blog-title">
          Essays &amp; <em>field notes</em>
        </h1>
        <p className="blog-dek">The Steller Story, and operating notes on agents, jobs, onboarding, and cost.</p>
      </div>

      <div className="post-list post-list-feature">
        <article className="post-card post-card-feature">
          <div className="post-tags">
            <span className="tag tag-case">Case study</span>
          </div>
          <h2 className="post-title">
            <Link to="/case-study/ai-governance">Practical AI Governance &amp; Delivery System</Link>
          </h2>
          <p className="post-excerpt">
            A three-role, air-gapped operating model for building Steller with AI agents, 10 production process controls, and 5 adopted V2 upgrades.
          </p>
          <Link className="post-read" to="/case-study/ai-governance">
            Read the case study →
          </Link>
        </article>
      </div>

      <div className="blog-filters" role="group" aria-label="Filter essays by category">
        <span className="blog-filters-label" aria-hidden="true">
          Filter
        </span>
        {FILTERS.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className="blog-filter"
            data-category={filter.id}
            aria-pressed={active === filter.id}
            onClick={() => select(filter.id)}
          >
            {filter.label} <span className="blog-filter-count">{counts[filter.id] ?? 0}</span>
          </button>
        ))}
      </div>
      <p className="blog-filter-status" role="status" aria-live="polite">
        {status}
      </p>

      <div className="post-list" id="essay-list">
        {visible.map((post) => {
          const category = categoryForSlug(post.slug);
          return (
            <article key={post.slug} className="post-card" data-category={category ?? undefined}>
              <div className="post-tags">
                {post.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
                {category &&
                  !post.tags.some((tag) => tag.toLowerCase() === categoryLabel(category).toLowerCase()) && (
                    <span className="tag tag-category">{categoryLabel(category)}</span>
                  )}
              </div>
              <h2 className="post-title">
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="post-meta">
                {formatPostDate(post.date)} · {post.readingTimeMinutes} min read
              </p>
              <p className="post-excerpt">{post.excerpt}</p>
              <Link className="post-read" to={`/blog/${post.slug}`}>
                Read post →
              </Link>
            </article>
          );
        })}
      </div>
      {visible.length === 0 && <p className="blog-filter-empty">No essays in this category yet.</p>}
    </SiteChrome>
  );
};

export default BlogHome;
