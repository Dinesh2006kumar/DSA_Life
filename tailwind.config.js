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
        // New Teal & Mint Design System
        cream: {
          DEFAULT: "#FEFDF5",
          light: "#FEFEF9",
          warm: "#FDF8E8",
          card: "#FFFFFF",
          dark: "#F5F0E0",
        },
        // Remap lavender → teal/mint so every existing lavender-* class gets the new palette
        lavender: {
          50:  "#E8FAF6",
          100: "#D4F5EE",
          200: "#A5E9DD",
          300: "#6FBEB2",
          400: "#5AADA2",
          500: "#4A9E93",
          600: "#34908B",
          700: "#34908B",
          800: "#1A5C58",
          900: "#0F3D3A",
          950: "#0A2927",
          light:  "#A5E9DD",
          medium: "#6FBEB2",
          deep:   "#34908B",
          hover:  "#2A7A76",
          subtle: "#E8FAF6",
          dark:   "#1F6E6A",
        },
        ink: {
          DEFAULT: "#243B38",
          primary: "#243B38",
          secondary: "#64736F",
          muted: "#7A8A86",
          border: "#D4E0DC",
          borderSubtle: "#E5EDE9",
          borderLavender: "#B8DDD5",
        },
        butter: {
          DEFAULT: "#FDF4AF",
          light: "#FEF9D8",
          accent: "#F5E87A",
        },
      },
      fontFamily: {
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
        'soft': '0 2px 10px -2px rgba(36, 59, 56, 0.05), 0 1px 4px -1px rgba(36, 59, 56, 0.03)',
        'lavender': '0 6px 20px -4px rgba(52, 144, 139, 0.2)',
        'lavender-lg': '0 12px 30px -6px rgba(52, 144, 139, 0.3)',
        'card': '0 4px 16px -2px rgba(36, 59, 56, 0.06), 0 2px 6px -1px rgba(36, 59, 56, 0.04)',
        'teal': '0 6px 20px -4px rgba(52, 144, 139, 0.2)',
      }
    },
  },
  plugins: [],
};
