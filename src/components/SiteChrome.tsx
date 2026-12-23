import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { SITE_NAV_ITEMS, activeNavForPath } from "@/lib/siteNav.mjs";

interface SiteChromeProps {
  children: ReactNode;
}

const SiteChrome = ({ children }: SiteChromeProps) => {
  const { pathname } = useLocation();
  const activeId = activeNavForPath(pathname);

  return (
    <div className="layout">
      <header className="site-header site-unified-nav">
        <Link to="/" className="site-brand">
          Muhanad Mukashfi
        </Link>
        <nav className="site-nav" aria-label="Primary">
          {SITE_NAV_ITEMS.map((item) => {
            const isActive = item.id === activeId;
            const className = isActive ? "is-active" : undefined;
            const ariaCurrent = isActive ? ("page" as const) : undefined;
            if (item.href.startsWith("/#")) {
              return (
                <a key={item.id} href={item.href} className={className} aria-current={ariaCurrent}>
                  {item.label}
                </a>
              );
            }
            return (
              <Link key={item.id} to={item.href} className={className} aria-current={ariaCurrent}>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <main className="site-main">{children}</main>
      <footer className="site-footer">
        <span>© 2026 Muhanad Mukashfi · Mississauga, Ontario</span>
        <span className="site-footer-links">
          <a href="mailto:mmikashfi@gmail.com">mmikashfi@gmail.com</a>
          <a href="https://linkedin.com/in/muhanad-mukashfi" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com/manni17" rel="noopener noreferrer">
            github.com/manni17
          </a>
        </span>
      </footer>
    </div>
  );
};

export default SiteChrome;
