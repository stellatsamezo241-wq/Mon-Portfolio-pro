/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#0F0F13",
        gold: "#D4A843",
        "gold-glow": "rgba(212, 168, 67, 0.15)",
        cream: "#F5F3EE",
        "slate-card": "#1E1E26",
        "slate-border": "rgba(255, 255, 255, 0.08)",
        "muted-gray": "#A1A1AA",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        '2.5xl': '2.5rem',
        '3xl': '3rem',
        '4xl': '4rem',
      },
      boxShadow: {
        'gold-glow': '0 0 30px rgba(212, 168, 67, 0.2)',
        'card-glow': '0 20px 40px rgba(0, 0, 0, 0.4)',
      }
    },
  },
  plugins: [],
}
