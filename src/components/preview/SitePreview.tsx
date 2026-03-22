"use client";

import { useMemo } from "react";
import { generateStaticHTML } from "@/lib/export";
import type { SiteContent } from "@/types";

interface SitePreviewProps {
  content: SiteContent;
}

export default function SitePreview({ content }: SitePreviewProps) {
  // Generate HTML each time content changes (memoized)
  const html = useMemo(() => generateStaticHTML(content), [content]);

  return (
    <div className="w-full h-full flex flex-col">
      {/* Browser chrome mockup */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-surface-800 border-b border-white/5 shrink-0">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-amber-500/50" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
        </div>
        <div className="flex-1 mx-3 bg-white/5 rounded-md px-3 py-1 text-xs text-white/30 font-mono truncate">
          {content.businessName?.toLowerCase().replace(/\s+/g, "-")}.sitecraft.app
        </div>
      </div>

      {/* The iframe preview */}
      <iframe
        srcDoc={html}
        className="flex-1 w-full border-0 bg-white"
        title="Site Preview"
        sandbox="allow-same-origin"
      />
    </div>
  );
}
