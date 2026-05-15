import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Key Rotation Reminder — Never forget to rotate API keys again",
  description: "Tracks API key ages, sends rotation reminders, tests key validity, integrates with secret managers, and provides a full audit trail for DevOps teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7a6fcd05-3372-45ca-ab9e-45a169e1e236"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
