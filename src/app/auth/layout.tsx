import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Auth" };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-950 flex flex-col">
      <nav className="px-6 py-4 border-b border-white/10">
        <Link href="/" className="font-display font-bold text-xl text-white">
          SiteCraft
        </Link>
      </nav>
      <div className="flex-1 flex items-center justify-center p-6">
        {children}
      </div>
    </div>
  );
}
