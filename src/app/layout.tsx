import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SiteCraft – AI Website Builder", template: "%s | SiteCraft" },
  description: "Generate beautiful business websites in seconds using AI. No coding required.",
  keywords: ["AI website builder", "website generator", "business website", "no-code"],
  openGraph: {
    title: "SiteCraft – AI Website Builder",
    description: "Generate beautiful business websites in seconds using AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "14px",
              borderRadius: "12px",
              border: "1px solid #e4e4f0",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            },
            success: { iconTheme: { primary: "#059669", secondary: "white" } },
            error: { iconTheme: { primary: "#dc2626", secondary: "white" } },
          }}
        />
      </body>
    </html>
  );
}
