import "./globals.css";
import AppWrapper from "@/components/layout/AppWrapper";

export const metadata = {
  metadataBase: new URL("https://dsa-learnit.vercel.app"),
  title: {
    default: "DSA LearnIt – Interactive Data Structures and Algorithms",
    template: "%s | DSA LearnIt",
  },
  description:
    "Learn Data Structures and Algorithms through interactive visualizations, step-by-step explanations, complexity analysis, and Java implementations.",
  openGraph: {
    title: "DSA LearnIt – Interactive Data Structures and Algorithms",
    description:
      "Master 18 core DSA topics and 85 algorithms with interactive step-by-step visualizers, Java code, and curated interview practice.",
    url: "https://dsa-learnit.vercel.app",
    siteName: "DSA LearnIt",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DSA LearnIt – Interactive Data Structures and Algorithms",
    description:
      "Interactive DSA learning platform with step-by-step visualizations and Java implementations.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Cinzel:wght@600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Onest:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased font-sans selection:bg-lavender-600 selection:text-white transition-colors duration-200">
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  );
}
