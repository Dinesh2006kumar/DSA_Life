"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Compass,
  PlaySquare,
  BookOpen,
  Code,
  Search,
  Bookmark,
  Sun,
  Moon,
  Menu,
  X,
  Sparkles,
  GitBranch
} from "lucide-react";

export default function Navbar({ onOpenSearch, onOpenBookmarks, theme, onToggleTheme }) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const navLinks = [
    { label: "Home", href: "/", icon: Compass },
    { label: "Roadmap", href: "/roadmap", icon: GitBranch },
    { label: "Explore DSA", href: "/explore", icon: BookOpen },
    { label: "Visualizers", href: "/visualizers", icon: PlaySquare },
    { label: "Practice", href: "/practice", icon: Code },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 border-b ${
        isScrolled
          ? "bg-cream/90 dark:bg-[#0F1F1D]/90 backdrop-blur-md border-lavender-200/60 dark:border-lavender-900/40 shadow-xs"
          : "bg-cream dark:bg-[#0F1F1D] border-lavender-200/50 dark:border-lavender-900/40"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-lavender-600 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200">
            <span className="font-display font-extrabold text-sm">D</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-display font-bold text-base tracking-tight text-ink dark:text-white">
                DSA
              </span>
              <span className="font-display font-bold text-base tracking-tight text-lavender-700 dark:text-lavender-300">
                Explorer
              </span>
            </div>
            <span className="font-mono text-[9px] text-ink-muted dark:text-zinc-400 uppercase tracking-widest -mt-1">
              Interactive DSA
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-cream-dark/60 dark:bg-zinc-800/80 p-1 rounded-xl border border-lavender-200/50 dark:border-zinc-700">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition duration-150 ${
                  isActive
                    ? "bg-lavender-600 text-white font-semibold shadow-xs"
                    : "text-ink-muted dark:text-zinc-300 hover:text-ink dark:hover:text-white hover:bg-white/60 dark:hover:bg-zinc-700"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Action Icons: Search, Bookmarks, Theme Toggle */}
        <div className="flex items-center gap-2">
          {/* Search Trigger */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono bg-white dark:bg-zinc-800 text-ink-muted dark:text-zinc-400 border border-lavender-200/60 dark:border-zinc-700 hover:border-lavender-400 transition shadow-xs cursor-pointer"
            title="Search DSA topics (Press Ctrl+K or /)"
            aria-label="Search DSA topics"
          >
            <Search className="w-3.5 h-3.5 text-lavender-500" />
            <span className="hidden sm:inline">Search...</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] bg-cream dark:bg-zinc-900 border border-lavender-200 dark:border-zinc-700 rounded font-mono">
              /
            </kbd>
          </button>

          {/* Bookmarks Drawer Trigger */}
          <button
            onClick={onOpenBookmarks}
            className="p-2 rounded-xl text-ink-muted hover:text-ink dark:text-zinc-400 dark:hover:text-white bg-white dark:bg-zinc-800 border border-lavender-200/60 dark:border-zinc-700 hover:border-lavender-400 transition shadow-xs cursor-pointer"
            title="Saved algorithms"
            aria-label="Open saved algorithms"
          >
            <Bookmark className="w-4 h-4" />
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl text-ink-muted hover:text-ink dark:text-zinc-400 dark:hover:text-white bg-white dark:bg-zinc-800 border border-lavender-200/60 dark:border-zinc-700 hover:border-lavender-400 transition shadow-xs cursor-pointer"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-lavender-600" />
            )}
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-ink dark:text-white bg-white dark:bg-zinc-800 border border-lavender-200/60 dark:border-zinc-700"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 bg-cream dark:bg-[#0F1F1D] border-b border-lavender-200/60 dark:border-lavender-900/40 space-y-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition ${
                  isActive
                    ? "bg-lavender-600 text-white font-semibold"
                    : "text-ink-muted dark:text-zinc-300 hover:bg-cream-dark dark:hover:bg-zinc-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
