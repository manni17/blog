import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface SiteChromeProps {
  children: ReactNode;
}

const SiteChrome = ({ children }: SiteChromeProps) => (
  <div className="layout">
    <header className="site-header">
      <Link to="/" className="site-brand">
        Muhanad Mukashfi
      </Link>
      <nav className="site-nav" aria-label="Site">
        <Link to="/">Home</Link>
        <Link to="/blog">All writing</Link>
        <Link to="/case-study/ai-governance">Case Study</Link>
        <a href="/#about">Background</a>
        <a href="https://developers.steler.org">Developers</a>
      </nav>
    </header>
    <main className="site-main">{children}</main>
    <footer className="site-footer">
      <span>© 2026 Muhanad Mukashfi · Founder, Steller · Mississauga, Ontario</span>
      <span className="site-footer-links">
        <a href="mailto:mmikashfi@gmail.com">mmikashfi@gmail.com</a>
        <a href="https://github.com/manni17">github.com/manni17</a>
        <a href="https://developers.steler.org">developers.steler.org</a>
      </span>
    </footer>
  </div>
);

export default SiteChrome;
