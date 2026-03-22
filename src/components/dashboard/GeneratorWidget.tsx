"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Wand2, Loader2, Sparkles } from "lucide-react";
import TextareaAutosize from "react-textarea-autosize";
import type { SiteContent } from "@/types";

const EXAMPLE_PROMPTS = [
  "Create a website for a beauty salon in Ahmedabad",
  "Build a site for an organic cloud kitchen in Mumbai",
  "Make a landing page for a yoga studio in Bangalore",
  "Design a website for a dental clinic in Pune",
  "Create a portfolio site for a wedding photographer in Delhi",
];

export default function GeneratorWidget() {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"idle" | "generating" | "saving">("idle");

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setStep("generating");

    try {
      // Step 1: Generate content via AI
      const genRes = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      const genData = await genRes.json();

      if (!genRes.ok) {
        throw new Error(genData.error || "Generation failed");
      }

      const content: SiteContent = genData.content;

      // Step 2: Save project to Supabase
      setStep("saving");

      const saveRes = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: content.businessName,
          prompt: prompt.trim(),
          content,
        }),
      });

      const saveData = await saveRes.json();

      if (!saveRes.ok) {
        throw new Error(saveData.error || "Save failed");
      }

      toast.success("Website generated! Opening editor...");
      router.push(`/editor/${saveData.project.id}`);

    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      toast.error(message);
      setLoading(false);
      setStep("idle");
    }
  }

  const stepLabels = {
    idle: "",
    generating: "Generating your website with AI...",
    saving: "Saving your project...",
  };

  return (
    <div className="card p-6 bg-gradient-to-br from-brand-50 to-white border-brand-100">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shadow-sm">
          <Wand2 className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="font-display font-semibold text-surface-900">Generate a Website</h2>
          <p className="text-sm text-surface-500">Describe your business and AI will build it</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleGenerate}>
        <div className="relative">
          <TextareaAutosize
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. Create a website for a beauty salon in Ahmedabad that offers bridal makeup, hair care, and skin treatments..."
            minRows={3}
            maxRows={6}
            disabled={loading}
            className="input resize-none pr-4 pb-14 !bg-white !border-brand-200 focus:!border-brand-400 placeholder:text-surface-400"
          />

          {/* Character count + Submit */}
          <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between">
            <span className={`text-xs ${prompt.length > 450 ? "text-red-500" : "text-surface-400"}`}>
              {prompt.length}/500
            </span>
            <button
              type="submit"
              disabled={loading || !prompt.trim() || prompt.length > 500}
              className="btn-primary !py-2 !px-4 text-xs disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <><Loader2 className="w-3.5 h-3.5 animate-spin" /> {step === "saving" ? "Saving..." : "Generating..."}</>
              ) : (
                <><Sparkles className="w-3.5 h-3.5" /> Generate Site</>
              )}
            </button>
          </div>
        </div>

        {/* Loading step indicator */}
        {loading && (
          <div className="mt-3 flex items-center gap-2 text-sm text-brand-600">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{stepLabels[step]}</span>
          </div>
        )}
      </form>

      {/* Example prompts */}
      {!loading && (
        <div className="mt-4">
          <p className="text-xs text-surface-400 mb-2 font-medium uppercase tracking-wider">Try an example</p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLE_PROMPTS.slice(0, 3).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPrompt(p)}
                className="text-xs px-3 py-1.5 bg-white border border-surface-200 hover:border-brand-300 hover:bg-brand-50 text-surface-600 hover:text-brand-700 rounded-lg transition-all duration-150"
              >
                {p.slice(0, 42)}…
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
