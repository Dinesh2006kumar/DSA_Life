/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // New Warm Cream & Lavender-Blue Design System (User Request)
        cream: {
          DEFAULT: "#FFF2E0",
          light: "#FFFBF5",
          warm: "#FCECD4",
          card: "#FFFFFF",
        },
        lavender: {
          light: "#C0C9EE",    // Light Lavender Blue (Primary highlights)
          medium: "#A2AADB",   // Medium Lavender (Selected elements & interactive states)
          deep: "#898AC4",     // Deep Lavender (Strong accents & active navigation)
          hover: "#7B7CB8",
          subtle: "#EFF2FB",
          dark: "#6869A6",
        },
        ink: {
          primary: "#262433",
          secondary: "#5E5B70",
          muted: "#888599",
          border: "#E5DCD0",
          borderSubtle: "#EFE7DC",
          borderLavender: "#D4D9EE",
        },
      },
      fontFamily: {
        // Requested font styles: Salisbury, Art Nouveau, Awesome Lathusia with elegant display serif webfont fallbacks
        display: [
          '"Salisbury"',
          '"Art Nouveau"',
          '"Awesome Lathusia"',
          '"Cinzel Decorative"',
          '"Cinzel"',
          '"Playfair Display"',
          'serif',
        ],
        sans: ['"Onest"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'soft': '0 2px 10px -2px rgba(38, 36, 51, 0.05), 0 1px 4px -1px rgba(38, 36, 51, 0.03)',
        'lavender': '0 6px 20px -4px rgba(137, 138, 196, 0.25)',
        'lavender-lg': '0 12px 30px -6px rgba(137, 138, 196, 0.35)',
        'card': '0 4px 16px -2px rgba(38, 36, 51, 0.06), 0 2px 6px -1px rgba(38, 36, 51, 0.04)',
      }
    },
  },
  plugins: [],
};
