import Link from "next/link";
import { ArrowRight, Zap, Globe, Palette, Shield } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SiteCraft – AI Website Builder",
  description: "Generate stunning business websites in seconds with AI. Just describe your business.",
};

const features = [
  { icon: Zap, title: "Instant Generation", desc: "Describe your business and get a full website in under 10 seconds." },
  { icon: Palette, title: "Fully Editable", desc: "Customize every section, color, and word to match your brand perfectly." },
  { icon: Globe, title: "One-Click Export", desc: "Download ready-to-deploy static files or publish directly." },
  { icon: Shield, title: "SEO Optimized", desc: "Every generated site includes proper meta tags and semantic HTML." },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface-950">
      {/* Nav */}
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <span className="font-display font-bold text-xl text-white">SiteCraft</span>
        <div className="flex items-center gap-3">
          <Link href="/auth/login" className="text-sm text-white/70 hover:text-white transition-colors">
            Sign in
          </Link>
          <Link href="/auth/signup" className="btn-primary text-sm !py-2">
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-24 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-500/20 border border-brand-500/30 rounded-full text-brand-300 text-xs font-medium mb-8">
          <Zap className="w-3 h-3" />
          Powered by Claude AI
        </div>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.05] mb-6">
          Build your website
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-400">
            with one sentence
          </span>
        </h1>
        <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
          Just describe your business. SiteCraft generates a complete, professional website — hero, about, services, gallery and contact — in seconds.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/auth/signup" className="btn-primary text-base !py-3 !px-8">
            Start building free <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/auth/login" className="btn-secondary text-base !py-3 !px-8 !bg-white/10 !border-white/20 !text-white hover:!bg-white/20">
            Sign in
          </Link>
        </div>
      </section>

      {/* Demo prompt visual */}
      <section className="px-6 max-w-3xl mx-auto mb-20">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-white/80 font-mono text-sm">
          <div className="text-white/40 text-xs mb-3">Try a prompt like...</div>
          {[
            "Create a website for a beauty salon in Ahmedabad",
            "Build a landing page for a cloud kitchen in Mumbai",
            "Make a site for a yoga studio in Bangalore",
          ].map((p) => (
            <div key={p} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
              <span className="text-brand-400">→</span>
              <span>{p}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="w-10 h-10 bg-brand-500/20 rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-brand-400" />
              </div>
              <h3 className="font-display font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-white/30 text-sm">
        © {new Date().getFullYear()} SiteCraft. Built with Next.js, Supabase & Claude AI.
      </footer>
    </div>
  );
}
