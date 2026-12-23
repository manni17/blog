export interface ParsedEssay {
  css: string;
  links: { rel: string; href: string }[];
  bodyHtml: string;
}

export declare function applyUnifiedNav(bodyHtml: string, urlPath: string): string;
export declare function parseEssayHtml(html: string): ParsedEssay;
