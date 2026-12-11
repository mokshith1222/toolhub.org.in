import type { Metadata } from "next";
import { OG_IMAGE_URL, SITE_URL } from "./catalog";

export interface PageMetadataOptions {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  noindex?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

export function canonicalUrlForPath(path: string): string {
  if (!path || path === "/") return SITE_URL;
  const cleanPath = path.startsWith("/") ? path.replace(/\/+$/, "") : `/${path.replace(/\/+$/, "")}`;
  return `${SITE_URL}${cleanPath}`;
}

export function createPageMetadata(opts: PageMetadataOptions): Metadata {
  const canonical = canonicalUrlForPath(opts.path);
  const fullTitle = opts.absoluteTitle ? opts.title : `${opts.title} | ToolHub`;
  const ogTitle = opts.ogTitle ?? fullTitle;
  const ogDesc = opts.ogDescription ?? opts.description;
  const shouldIndex = !opts.noindex;

  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical },
    robots: {
      index: shouldIndex,
      follow: true,
      googleBot: {
        index: shouldIndex,
        follow: true,
        ...(shouldIndex
          ? {
              "max-video-preview": -1,
              "max-image-preview": "large",
              "max-snippet": -1,
            }
          : {}),
      },
    },
    openGraph: {
      type: opts.type ?? "website",
      locale: "en_IN",
      siteName: "ToolHub",
      url: canonical,
      title: ogTitle,
      description: ogDesc,
      images: [
        {
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: `${ogTitle} – ToolHub`,
        },
      ],
      ...(opts.type === "article"
        ? {
            publishedTime: opts.publishedTime,
            modifiedTime: opts.modifiedTime ?? opts.publishedTime,
            authors: opts.authors ?? ["Mokshith Naik"],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDesc,
      images: [OG_IMAGE_URL],
    },
  };
}
