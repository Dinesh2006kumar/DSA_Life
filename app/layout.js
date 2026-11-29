import "./globals.css";
import AppWrapper from "@/components/layout/AppWrapper";

export const metadata = {
  title: "DSA Explorer – Interactive Data Structures and Algorithms",
  description: "Learn Data Structures and Algorithms through warm editorial visual explanations, step-by-step animations, and Java implementations.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased font-sans selection:bg-terracotta-500 selection:text-white transition-colors duration-200">
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  );
}
