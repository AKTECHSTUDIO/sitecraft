import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-surface-950 flex flex-col items-center justify-center text-center px-6">
      <div className="font-display text-9xl font-bold text-white/10 mb-4">404</div>
      <h1 className="font-display text-3xl font-bold text-white mb-3">Page not found</h1>
      <p className="text-white/40 mb-8 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or you don&apos;t have permission to view it.
      </p>
      <Link href="/dashboard" className="btn-primary">
        Go to Dashboard
      </Link>
    </div>
  );
}
