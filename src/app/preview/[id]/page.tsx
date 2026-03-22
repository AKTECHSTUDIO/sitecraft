import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { generateStaticHTML } from "@/lib/export";
import type { Metadata } from "next";

type Props = { params: { id: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = createClient();
  const { data } = await supabase
    .from("projects")
    .select("name, content")
    .eq("id", params.id)
    .single();
  return {
    title: data?.name ?? "Site Preview",
    description: data?.content?.hero?.subheadline ?? "",
  };
}

export default async function PreviewPage({ params }: Props) {
  const supabase = createClient();
  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("id", params.id)
    .single();

  if (!project) notFound();

  const html = generateStaticHTML(project.content);

  // Stream the full HTML directly — this IS the site
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        dangerouslySetInnerHTML={{
          __html: html.replace(/^<!DOCTYPE html>[\s\S]*?<body[^>]*>/, "").replace(/<\/body>[\s\S]*$/, ""),
        }}
      />
    </html>
  );
}
