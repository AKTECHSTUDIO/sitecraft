import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import GeneratorWidget from "@/components/dashboard/GeneratorWidget";
import ProjectGrid from "@/components/dashboard/ProjectGrid";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, plan")
    .eq("id", user.id)
    .single();

  const firstName = profile?.full_name?.split(" ")[0] || "there";

  return (
    <div className="p-6 lg:p-10 max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-surface-900">
          Hey {firstName} 👋
        </h1>
        <p className="text-surface-500 mt-1">
          {projects?.length
            ? `You have ${projects.length} project${projects.length !== 1 ? "s" : ""}. Create another or edit existing ones.`
            : "Start by generating your first AI-powered website below."}
        </p>
      </div>

      {/* AI Generator */}
      <GeneratorWidget />

      {/* Projects */}
      {projects && projects.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold text-surface-800 mb-5">
            Your Projects
          </h2>
          <ProjectGrid projects={projects} />
        </section>
      )}
    </div>
  );
}
