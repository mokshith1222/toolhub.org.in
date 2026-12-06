"use client";

import { useEffect } from "react";
import { recordRecentToolSlug } from "@/lib/recentTools";

export default function RecentToolRecorder({ slug }: { slug: string }) {
  useEffect(() => {
    recordRecentToolSlug(slug);
  }, [slug]);

  return null;
}
