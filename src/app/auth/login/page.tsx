"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { createClient } from "@/lib/supabase/client";
import { Loader2, Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });

    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    toast.success("Welcome back!");
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <h1 className="font-display text-3xl font-bold text-white mb-2">Welcome back</h1>
        <p className="text-white/50 text-sm">Sign in to your SiteCraft account</p>
      </div>

      <div className="card !bg-white/5 !border-white/10 p-8">
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="label !text-white/70">Email address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="input !bg-white/5 !border-white/20 !text-white placeholder:!text-white/30 pl-9"
              />
            </div>
          </div>

          <div>
            <label className="label !text-white/70">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="input !bg-white/5 !border-white/20 !text-white placeholder:!text-white/30 pl-9"
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full justify-center !py-3">
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Signing in...</> : "Sign In"}
          </button>
        </form>
      </div>

      <p className="text-center mt-6 text-white/40 text-sm">
        Don&apos;t have an account?{" "}
        <Link href="/auth/signup" className="text-brand-400 hover:text-brand-300 font-medium">
          Sign up free
        </Link>
      </p>
    </div>
  );
}
