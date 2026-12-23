import { useLayoutEffect, useMemo, useRef } from "react";
import Seo from "@/components/Seo";
import { getBlogPostBySlug } from "@/lib/blog";
import { applyUnifiedNav, parseEssayHtml } from "@/lib/parseEssay.mjs";
import { injectEssayPublishLine, publishLine } from "@/lib/publishDates.mjs";
import type { PageMeta } from "@/lib/site";

interface RevealOptions {
  threshold: number;
  rootMargin: string;
}

interface EssayDocumentProps {
  html: string;
  meta: PageMeta;
  back?: { href: string; label: string };
  reveal?: RevealOptions;
}

const EssayDocument = ({ html, meta, reveal }: EssayDocumentProps) => {
  const published = meta.path.startsWith("/blog/")
    ? getBlogPostBySlug(meta.path.slice("/blog/".length))?.date
    : undefined;
  const parsed = useMemo(() => {
    if (meta.path === "/") return parseEssayHtml(html);
    const post = meta.path.startsWith("/blog/") ? getBlogPostBySlug(meta.path.slice("/blog/".length)) : undefined;
    const withDate =
      post?.customLayout === "operating-note"
        ? injectEssayPublishLine(html, publishLine(post.date, post.readingTimeMinutes))
        : html;
    return parseEssayHtml(withDate);
  }, [html, meta.path]);
  const bodyHtml = useMemo(
    () => (meta.path === "/" ? parsed.bodyHtml : applyUnifiedNav(parsed.bodyHtml, meta.path)),
    [parsed.bodyHtml, meta.path],
  );
  const mainRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    document.querySelectorAll("[data-prerender]").forEach((node) => node.remove());
  }, []);

  useLayoutEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in");
        });
      },
      {
        threshold: reveal?.threshold ?? 0.08,
        rootMargin: reveal?.rootMargin ?? "0px 0px -40px 0px",
      },
    );
    root.querySelectorAll(".r").forEach((element) => io.observe(element));

    const progress = root.querySelector<HTMLElement>("#progress");
    const nav = root.querySelector("#nav");

    const onScroll = () => {
      if (progress) {
        const height = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${height > 0 ? (window.scrollY / height) * 100 : 0}%`;
      }
      nav?.classList.toggle("scrolled", window.scrollY > 60);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [bodyHtml, reveal?.rootMargin, reveal?.threshold]);

  return (
    <div className="essay-page">
      <Seo
        title={meta.title}
        description={meta.description}
        path={meta.path}
        type={meta.type}
        published={published}
      />
      <noscript>
        <style>{".r{opacity:1!important;transform:none!important}"}</style>
      </noscript>
      {parsed.links.map((link) => (
        <link key={`${link.rel}:${link.href}`} rel={link.rel} href={link.href} />
      ))}
      <style>{parsed.css}</style>
      <main ref={mainRef} dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </div>
  );
};

export default EssayDocument;
