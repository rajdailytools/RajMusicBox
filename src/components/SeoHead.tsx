import { useEffect } from 'react';

const SITE_ORIGIN = 'https://www.rajmusicbox.online';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article' | 'profile';
  ogImage?: string;
  breadcrumbs?: BreadcrumbItem[];
  softwareApp?: {
    name: string;
    description: string;
    category?: string;
  };
  article?: {
    headline: string;
    description: string;
    section?: string;
  };
  faqs?: { question: string; answer: string }[];
  customGraph?: Record<string, unknown>[];
}

function upsertMeta(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  path,
  ogType = 'website',
  ogImage,
  breadcrumbs,
  softwareApp,
  article,
  faqs,
  customGraph,
}: SeoHeadProps) {
  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_ORIGIN}${cleanPath === '/' ? '/' : cleanPath}`;
    const resolvedOgImage = ogImage
      ? ogImage.startsWith('http')
        ? ogImage
        : `${SITE_ORIGIN}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`
      : undefined;

    document.title = title;
    upsertCanonical(canonicalUrl);

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'RajMusicBox');
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    if (resolvedOgImage) {
      upsertMeta('meta[property="og:image"]', 'property', 'og:image', resolvedOgImage);
      upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedOgImage);
    }

    // Route-specific JSON-LD structured data
    const existingScript = document.getElementById('rajmusicbox-route-jsonld');
    if (existingScript) existingScript.remove();

    const graph: Record<string, unknown>[] = [];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: `${SITE_ORIGIN}${item.path.startsWith('/') ? item.path : `/${item.path}`}`,
        })),
      });
    }

    if (softwareApp) {
      graph.push({
        '@type': 'SoftwareApplication',
        name: softwareApp.name,
        applicationCategory: softwareApp.category ?? 'MultimediaApplication',
        operatingSystem: 'Any (Web Browser)',
        url: canonicalUrl,
        description: softwareApp.description,
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        publisher: {
          '@type': 'Organization',
          name: 'RajMusicBox',
          url: SITE_ORIGIN,
        },
      });
    }

    if (article) {
      graph.push({
        '@type': 'Article',
        headline: article.headline,
        description: article.description,
        articleSection: article.section ?? 'Audio & Music Guides',
        mainEntityOfPage: canonicalUrl,
        author: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
          url: `${SITE_ORIGIN}/about-founder/`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'RajMusicBox',
          url: SITE_ORIGIN,
          parentOrganization: {
            '@type': 'Organization',
            name: 'RajToolBox Network',
            url: 'https://www.rajtoolbox.com/',
          },
        },
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    if (customGraph && customGraph.length > 0) {
      graph.push(...customGraph);
    }

    if (graph.length > 0) {
      const script = document.createElement('script');
      script.id = 'rajmusicbox-route-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
      document.head.appendChild(script);
    }

    return () => {
      const cleanupScript = document.getElementById('rajmusicbox-route-jsonld');
      if (cleanupScript) cleanupScript.remove();
    };
  }, [title, description, path, ogType, ogImage, breadcrumbs, softwareApp, article, faqs, customGraph]);

  return null;
}
