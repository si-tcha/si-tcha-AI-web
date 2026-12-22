import { useEffect } from "react";
import { useSiteLanguage } from "../hooks/useSiteLanguage";
import type { SeoPage as Page } from "../data/seoPages";
import englishArticle from "../data/ndviArticle.en.html?raw";
import SeoPage from "./SeoPage";

export default function ArticlePage({ page }: { page: Page }) {
  const { lang, ready } = useSiteLanguage();
  const current = ready ? lang : page.lang;
  useEffect(() => { document.documentElement.lang = current; }, [current]);
  const source = current === "en" ? {
    ...page, lang: "en" as const,
    title: "Understanding NDVI and chlorophyll | Si-Tcha AI",
    heading: "From green leaves to satellite imagery: understanding NDVI with Si-Tcha AI",
    intro: "A green leaf can tell us a lot about a plant. But how can we observe a whole field from home? Explore the link between chlorophyll, satellite images and NDVI in simple terms.",
    articleHtml: englishArticle, cta: "Talk to Si-Tcha AI",
  } : page;
  // Both editorial versions share the native visitor language preference.
  return <div translate="no"><SeoPage page={source} /></div>;
}
