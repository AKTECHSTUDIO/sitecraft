import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import ProjectGrid from "@/components/dashboard/ProjectGrid";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  return (
    <div className="p-6 lg:p-10 max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-surface-900">Projects</h1>
          <p className="text-surface-500 mt-1">
            {projects?.length ?? 0} project{(projects?.length ?? 0) !== 1 ? "s" : ""}
          </p>
        </div>
        <Link href="/dashboard" className="btn-primary">
          <PlusCircle className="w-4 h-4" />
          New Project
        </Link>
      </div>

      <ProjectGrid projects={projects ?? []} />
    </div>
  );
}
