import { createClient } from "@/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import SiteEditor from "@/components/editor/SiteEditor";
import type { Metadata } from "next";

type Props = { params: { id: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Editing Project` };
}

export default async function EditorPage({ params }: Props) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: project, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", params.id)
    .eq("user_id", user.id)
    .single();

  if (error || !project) notFound();

  return <SiteEditor project={project} />;
}
