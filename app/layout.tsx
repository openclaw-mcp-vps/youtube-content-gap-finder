import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YouTube Content Gap Finder – Find Profitable Niches with Low Competition",
  description: "Analyze YouTube search volume vs video count to identify underserved topics with high demand but few quality videos. Grow your channel faster."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a9b6399f-5c7f-4803-b7b1-c8d362b34661"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
