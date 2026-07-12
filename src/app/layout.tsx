import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Grain from "@/components/Grain";
import ScrollProgress from "@/components/ScrollProgress";
import SpaceCanvas from "@/components/SpaceCanvas";
import CommandPalette from "@/components/CommandPalette";

export const metadata: Metadata = {
  metadataBase: new URL("https://shubham-agrahari.dev"),
  title: "Shubham — Building Digital Experiences That Feel Effortless",
  description:
    "Shubham is a software engineer and designer building digital products that feel effortless — clean interfaces, considered interactions, and durable engineering.",
  keywords: ["Shubham", "Shubham Agrahari", "software engineer", "portfolio", "frontend engineer", "product engineer"],
  authors: [{ name: "Shubham" }],
  openGraph: {
    title: "Shubham — Building Digital Experiences That Feel Effortless",
    description:
      "A cinematic portfolio experience by Shubham — software engineer and designer.",
    url: "https://shubham-agrahari.dev",
    siteName: "Shubham",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubham — Building Digital Experiences That Feel Effortless",
    description: "A cinematic portfolio experience by Shubham.",
  },
  icons: {
    icon: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-black text-white selection:bg-white selection:text-black">
        <SpaceCanvas />
        <Grain />
        <ScrollProgress />
        <CustomCursor />
        <CommandPalette />
        <SmoothScroll>
          <div className="relative z-10">{children}</div>
        </SmoothScroll>
      </body>
    </html>
  );
}
