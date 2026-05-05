import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JobPost Optimizer – Attract Better Candidates",
  description: "AI-powered job description analysis that helps you attract qualified candidates and filter out unqualified ones."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="28e32df4-4c93-4156-9413-41cd3b6aa4f8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
