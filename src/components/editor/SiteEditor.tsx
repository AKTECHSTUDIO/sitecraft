"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Save, Eye, Download, ArrowLeft, Loader2, Globe } from "lucide-react";
import SitePreview from "@/components/preview/SitePreview";
import EditorPanel from "@/components/editor/EditorPanel";
import { generateStaticHTML } from "@/lib/export";
import type { Project, SiteContent } from "@/types";

interface SiteEditorProps {
  project: Project;
}

type ViewMode = "split" | "preview" | "code";

export default function SiteEditor({ project: initial }: SiteEditorProps) {
  const router = useRouter();
  const [project, setProject] = useState(initial);
  const [content, setContent] = useState<SiteContent>(initial.content);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [hasChanges, setHasChanges] = useState(false);

  // Update content and mark as changed
  const handleContentChange = useCallback((updated: SiteContent) => {
    setContent(updated);
    setHasChanges(true);
  }, []);

  // Save to Supabase
  async function handleSave() {
    setSaving(true);
    const res = await fetch(`/api/projects/${project.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, name: content.businessName }),
    });

    if (res.ok) {
      const { project: updated } = await res.json();
      setProject(updated);
      setHasChanges(false);
      toast.success("Changes saved!");
    } else {
      toast.error("Failed to save changes");
    }
    setSaving(false);
  }

  // Publish (update status to published)
  async function handlePublish() {
    setPublishing(true);
    const res = await fetch(`/api/projects/${project.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, status: "published" }),
    });

    if (res.ok) {
      const { project: updated } = await res.json();
      setProject(updated);
      setHasChanges(false);
      toast.success("Site published! 🎉");
    } else {
      toast.error("Failed to publish");
    }
    setPublishing(false);
  }

  // Export static HTML file
  function handleExport() {
    const html = generateStaticHTML(content);
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${project.slug || "website"}.html`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("HTML file downloaded!");
  }

  return (
    <div className="flex flex-col h-screen bg-surface-950 overflow-hidden">
      {/* Top bar */}
      <header className="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-surface-900 shrink-0">
        {/* Back */}
        <button
          onClick={() => router.push("/dashboard")}
          className="btn-ghost !text-white/50 hover:!text-white !py-1.5 !px-2"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        {/* Project name */}
        <div className="flex-1 min-w-0">
          <h1 className="font-display font-semibold text-white text-sm truncate">
            {content.businessName}
          </h1>
          <div className="flex items-center gap-2">
            <span className={`text-xs ${
              project.status === "published" ? "text-emerald-400" : "text-white/30"
            }`}>
              {project.status}
            </span>
            {hasChanges && <span className="text-xs text-amber-400">• unsaved changes</span>}
          </div>
        </div>

        {/* View mode toggles */}
        <div className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-lg">
          {(["split", "preview"] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition-all ${
                viewMode === mode
                  ? "bg-white/15 text-white"
                  : "text-white/40 hover:text-white/70"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button onClick={handleExport} className="btn-ghost !text-white/60 hover:!text-white !py-1.5">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline text-xs">Export</span>
          </button>

          <button
            onClick={handleSave}
            disabled={saving || !hasChanges}
            className="btn-secondary !bg-white/10 !border-white/20 !text-white hover:!bg-white/20 !py-1.5 disabled:opacity-40"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span className="hidden sm:inline text-xs">Save</span>
          </button>

          <button
            onClick={handlePublish}
            disabled={publishing || project.status === "published"}
            className="btn-primary !py-1.5 disabled:opacity-40"
          >
            {publishing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Globe className="w-4 h-4" />}
            <span className="hidden sm:inline text-xs">
              {project.status === "published" ? "Published" : "Publish"}
            </span>
          </button>
        </div>
      </header>

      {/* Main editor area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel: editor */}
        {viewMode !== "preview" && (
          <div className="w-full md:w-80 lg:w-96 shrink-0 overflow-y-auto border-r border-white/10 bg-surface-900">
            <EditorPanel content={content} onChange={handleContentChange} />
          </div>
        )}

        {/* Right panel: preview */}
        <div className="flex-1 overflow-hidden bg-surface-800">
          <SitePreview content={content} />
        </div>
      </div>
    </div>
  );
}
