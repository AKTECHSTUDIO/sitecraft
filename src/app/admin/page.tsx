import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import AdminUsersTable from "@/components/dashboard/AdminUsersTable";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin Panel" };

export default async function AdminPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  // Check admin status
  const { data: profile } = await supabase
    .from("profiles")
    .select("is_admin")
    .eq("id", user.id)
    .single();

  if (!profile?.is_admin) redirect("/dashboard");

  // Fetch all users
  const { data: users } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  // Fetch recent projects
  const { data: recentProjects } = await supabase
    .from("projects")
    .select("id, name, status, created_at, user_id, profiles(email)")
    .order("created_at", { ascending: false })
    .limit(20);

  const totalProjects = await supabase
    .from("projects")
    .select("*", { count: "exact", head: true });

  return (
    <div className="p-6 lg:p-10 max-w-6xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-surface-900">Admin Panel</h1>
        <p className="text-surface-500 mt-1">Manage users and monitor platform activity</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Total Users", value: users?.length ?? 0 },
          { label: "Total Projects", value: totalProjects.count ?? 0 },
          { label: "Published Sites", value: recentProjects?.filter(p => p.status === "published").length ?? 0 },
          { label: "Disabled Accounts", value: users?.filter(u => u.is_disabled).length ?? 0 },
        ].map(({ label, value }) => (
          <div key={label} className="card p-5">
            <div className="text-2xl font-display font-bold text-surface-900">{value}</div>
            <div className="text-sm text-surface-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Users Table */}
      <section>
        <h2 className="font-display text-xl font-semibold text-surface-800 mb-4">All Users</h2>
        <AdminUsersTable initialUsers={users ?? []} />
      </section>
    </div>
  );
}
