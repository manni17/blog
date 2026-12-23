export interface BlogCategory {
  id: string;
  label: string;
}

export declare const ALL_CATEGORY: BlogCategory;
export declare const BLOG_CATEGORIES: BlogCategory[];
export declare const ESSAY_CATEGORIES: Record<string, string>;
export declare function categoryForSlug(slug: string): string | null;
export declare function categoryLabel(id: string): string;
export declare function categoryByLabel(label: string): BlogCategory | null;
export declare function categoryCounts(slugs: string[]): Record<string, number>;
export declare function uncategorizedSlugs(slugs: string[]): string[];
export declare function renderCategoryFiltersHtml(counts: Record<string, number>): string;
export declare const BLOG_FILTER_SCRIPT: string;
