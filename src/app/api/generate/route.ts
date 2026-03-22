// ============================================================
// POST /api/generate
// Generates website content from a user prompt using Claude AI
// ============================================================
import { createClient } from "@/lib/supabase/server";
import { generateSiteContent } from "@/lib/ai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // 1. Verify authentication
    const supabase = createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Check if user is disabled
    const { data: profile } = await supabase
      .from("profiles")
      .select("is_disabled, plan")
      .eq("id", user.id)
      .single();

    if (profile?.is_disabled) {
      return NextResponse.json({ error: "Your account has been suspended." }, { status: 403 });
    }

    // 3. Rate limiting: free plan users get 5 generations per day
    if (profile?.plan === "free") {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const { count } = await supabase
        .from("projects")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .gte("created_at", today.toISOString());

      if ((count ?? 0) >= 5) {
        return NextResponse.json(
          { error: "Daily generation limit reached (5/day on free plan). Upgrade to Pro for unlimited generations." },
          { status: 429 }
        );
      }
    }

    // 4. Parse and validate request body
    const body = await request.json();
    const { prompt } = body;

    if (!prompt || typeof prompt !== "string" || prompt.trim().length < 5) {
      return NextResponse.json(
        { error: "Please provide a valid business description (at least 5 characters)." },
        { status: 400 }
      );
    }

    if (prompt.length > 500) {
      return NextResponse.json(
        { error: "Prompt too long. Please keep it under 500 characters." },
        { status: 400 }
      );
    }

    // 5. Generate content using Claude
    const content = await generateSiteContent(prompt.trim());

    return NextResponse.json({ content }, { status: 200 });

  } catch (error) {
    console.error("[/api/generate] Error:", error);
    const message = error instanceof Error ? error.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
