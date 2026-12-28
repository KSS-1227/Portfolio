import type { Metadata, Viewport } from "next";
import "./globals.css";
import ClientShell from "@/components/ui/ClientShell";

export const viewport: Viewport = { viewportFit: "cover" };

export const metadata: Metadata = {
  metadataBase: new URL("https://karthiksherigara.com"),
  title: "Karthik Sherigara // AI Engineer & Product Builder",
  description:
    "Building intelligent systems through engineering, AI, and product thinking. Portfolio of Karthik Sherigara — AI Engineer, Full Stack Developer, and Machine Learning Enthusiast.",
  keywords: [
    "Karthik Sherigara",
    "AI Engineer",
    "Full Stack Developer",
    "Machine Learning",
    "Deep Learning",
    "GraphRAG",
    "TradeMind",
    "Model Context Protocol",
    "FastAPI",
    "React",
    "Next.js",
    "Python",
    "Computer Engineering",
  ],
  authors: [{ name: "Karthik Sherigara" }],
  creator: "Karthik Sherigara",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://karthiksherigara.com",
    title: "Karthik Sherigara // AI Engineer & Product Builder",
    description:
      "Building intelligent systems through engineering, AI, and product thinking. Cinematic 3D digital experience.",
    siteName: "Karthik Sherigara Portfolio",
    images: [
      {
        url: "/karthik.png",
        width: 1122,
        height: 1402,
        alt: "Karthik Sherigara - AI Engineer & Product Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karthik Sherigara // AI Engineer & Product Builder",
    description:
      "Building intelligent systems through engineering, AI, and product thinking.",
    images: ["/karthik.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Karthik Sherigara",
    jobTitle: ["AI Engineer", "Full Stack Developer", "Builder"],
    description:
      "Building intelligent systems through engineering, AI, and product thinking.",
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "GraphRAG",
      "Model Context Protocol",
      "FastAPI",
      "React",
      "Next.js",
      "Python",
      "LLMs",
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#0F0F10] text-[#F5F5F7] antialiased min-h-screen selection:bg-[#C87D55] selection:text-[#0F0F10]">
        <div className="grain-overlay" />
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
