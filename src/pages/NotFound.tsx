import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import SiteChrome from "@/components/SiteChrome";

const NotFound = () => (
  <SiteChrome>
    <Seo
      title="Page not found — Muhanad Mukashfi"
      description="That address is not a page on this site."
      path="/"
      noindex
    />
    <div className="not-found">
      <p className="blog-eyebrow">404 · Not found</p>
      <h1 className="blog-title">
        Page <em>not found</em>
      </h1>
      <p className="blog-dek">That address is not a page on this site.</p>
      <p className="not-found-links">
        <Link to="/">← Home</Link>
        <Link to="/blog">All writing →</Link>
        <Link to="/case-study/ai-governance">Case study →</Link>
      </p>
    </div>
  </SiteChrome>
);

export default NotFound;
