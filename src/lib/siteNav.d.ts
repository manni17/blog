export interface SiteNavItem {
  id: "experience" | "work" | "case-study" | "writing" | "contact";
  label: string;
  href: string;
}

export declare const SITE_NAV_ITEMS: readonly SiteNavItem[];
export declare function activeNavForPath(urlPath: string): SiteNavItem["id"] | null;
export declare function renderUnifiedNavHtml(
  activeId?: SiteNavItem["id"] | null,
  options?: { withId?: boolean },
): string;
