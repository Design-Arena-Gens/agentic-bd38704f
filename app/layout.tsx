import "./globals.css";
import type { Metadata } from "next";

const title = "Trading Journal Prompt Builder";
const description =
  "Craft structured trading journal prompts tailored to your strategy, psychology, and execution review.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://agentic-bd38704f.vercel.app"),
  openGraph: {
    title,
    description,
    url: "https://agentic-bd38704f.vercel.app",
    siteName: title,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
