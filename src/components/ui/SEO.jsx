import { useEffect } from 'react';
import { siteConfig } from '../../data/content';

/**
 * Sets document title and meta tags for SEO on each page.
 */
export default function SEO({ title, description, keywords }) {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} — ${siteConfig.tagline}`;
  const pageDescription = description || siteConfig.description;
  const pageKeywords =
    keywords ||
    'hospital appointment, AI scheduling, doctor booking, healthcare, slot management, no-show prediction';

  useEffect(() => {
    document.title = pageTitle;

    const setMeta = (name, content, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', pageDescription);
    setMeta('keywords', pageKeywords);
    setMeta('og:title', pageTitle, true);
    setMeta('og:description', pageDescription, true);
    setMeta('og:type', 'website', true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', pageTitle);
    setMeta('twitter:description', pageDescription);
  }, [pageTitle, pageDescription, pageKeywords]);

  return null;
}
