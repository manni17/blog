import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import SiteChrome from "@/components/SiteChrome";
import { formatPostDate, getAllBlogPosts } from "@/lib/blog";
import { getPage } from "@/lib/site";

const BlogHome = () => {
  const posts = getAllBlogPosts();
  const page = getPage("blog");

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

      <div className="post-list">
        {posts.map((post) => (
          <article key={post.slug} className="post-card">
            <div className="post-tags">
              {post.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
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
        ))}
      </div>
    </SiteChrome>
  );
};

export default BlogHome;
