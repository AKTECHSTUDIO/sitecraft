// ============================================================
// GET  /api/projects   — list user's projects
// POST /api/projects   — create a new project
// ============================================================
import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import { slugify } from "@/lib/utils";
import { v4 as uuidv4 } from "uuid";

export async function GET() {
  try {
    const supabase = createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data: projects, error } = await supabase
      .from("projects")
      .select("*")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ projects });
  } catch (error) {
    console.error("[GET /api/projects]", error);
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const { name, prompt, content } = body;

    if (!name || !content) {
      return NextResponse.json({ error: "name and content are required" }, { status: 400 });
    }

    // Generate a unique slug
    const baseSlug = slugify(name);
    const uniqueSlug = `${baseSlug}-${uuidv4().slice(0, 8)}`;

    const { data: project, error } = await supabase
      .from("projects")
      .insert({
        user_id: user.id,
        name,
        prompt: prompt || "",
        content,
        status: "draft",
        slug: uniqueSlug,
      })
      .select()
      .single();

    if (error) throw error;

    // Update projects_count in profile
    await supabase.rpc("increment_projects_count", { user_id: user.id });

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/projects]", error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
