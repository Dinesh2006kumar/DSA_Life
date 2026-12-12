"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";

const GlobalSearchModal = dynamic(
  () => import("@/components/navigation/GlobalSearchModal"),
  { ssr: false }
);
const BookmarksDrawer = dynamic(
  () => import("@/components/navigation/BookmarksDrawer"),
  { ssr: false }
);

export default function AppWrapper({ children }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBookmarksOpen, setIsBookmarksOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    let savedTheme = "light";
    try {
      savedTheme = localStorage.getItem("dsa_theme") || "light";
    } catch {
      savedTheme = "light";
    }
    setTheme(savedTheme);
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try {
      localStorage.setItem("dsa_theme", nextTheme);
    } catch {
      // Ignore storage errors in restricted environments
    }
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenBookmarks={() => setIsBookmarksOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 flex flex-col">{children}</main>

      <Footer />

      {isSearchOpen && (
        <GlobalSearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
        />
      )}

      {isBookmarksOpen && (
        <BookmarksDrawer
          isOpen={isBookmarksOpen}
          onClose={() => setIsBookmarksOpen(false)}
        />
      )}
    </div>
  );
}
