import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Slack Thread Priority Scorer — Surface Critical Discussions Instantly",
  description: "AI analyzes Slack threads and assigns priority scores based on keywords, participants, and context to surface critical discussions for engineering managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b5bec646-502b-411b-b927-5b3273f854e2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
