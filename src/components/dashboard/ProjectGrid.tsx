"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { ExternalLink, Pencil, Trash2, Globe, Clock } from "lucide-react";
import { formatDate, cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({ projects: initial }: ProjectGridProps) {
  const [projects, setProjects] = useState(initial);
  const router = useRouter();

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;

    const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      toast.success("Project deleted");
    } else {
      toast.error("Failed to delete project");
    }
  }

  if (projects.length === 0) {
    return (
      <div className="text-center py-16 text-surface-400">
        <Globe className="w-10 h-10 mx-auto mb-3 opacity-30" />
        <p>No projects yet. Generate your first one above!</p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

function ProjectCard({
  project,
  onDelete,
}: {
  project: Project;
  onDelete: (id: string, name: string) => void;
}) {
  const primaryColor = project.content?.primaryColor || "#6471f1";

  return (
    <div className="card group overflow-hidden hover:shadow-md transition-all duration-200">
      {/* Color preview strip */}
      <div
        className="h-24 flex items-center justify-center relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${primaryColor}dd, ${primaryColor}88)` }}
      >
        <div className="text-white font-display font-bold text-center px-4">
          <div className="text-sm opacity-70 mb-0.5">
            {project.content?.tagline || "Business Website"}
          </div>
          <div className="text-lg leading-tight line-clamp-2">
            {project.name}
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <h3 className="font-medium text-surface-900 text-sm line-clamp-1">{project.name}</h3>
            <div className="flex items-center gap-1.5 mt-1">
              <Clock className="w-3 h-3 text-surface-400" />
              <span className="text-xs text-surface-400">{formatDate(project.updated_at)}</span>
            </div>
          </div>
          <span className={cn(
            project.status === "published" ? "badge-published" : "badge-draft"
          )}>
            {project.status}
          </span>
        </div>

        {/* Prompt snippet */}
        {project.prompt && (
          <p className="text-xs text-surface-400 italic line-clamp-2 mb-3 leading-relaxed">
            "{project.prompt}"
          </p>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 pt-3 border-t border-surface-100">
          <Link
            href={`/editor/${project.id}`}
            className="btn-primary !py-1.5 !px-3 text-xs flex-1 justify-center"
          >
            <Pencil className="w-3 h-3" /> Edit
          </Link>
          <Link
            href={`/preview/${project.id}`}
            className="btn-secondary !py-1.5 !px-3 text-xs"
            target="_blank"
          >
            <ExternalLink className="w-3 h-3" />
          </Link>
          <button
            onClick={() => onDelete(project.id, project.name)}
            className="btn-ghost !py-1.5 !px-3 text-xs !text-red-500 hover:!bg-red-50"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
