import { useEffect } from "react";

interface PageMetaProps {
  title: string;
  description: string;
}

/**
 * Updates <title> and key meta tags dynamically per-page.
 * Each route gets its own SEO-optimized title and description
 * so social shares and search results show meaningful text.
 */
export default function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
  }, [title, description]);

  return null;
}
