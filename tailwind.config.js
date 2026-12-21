/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#060912",
        panel: "#0D1325",
        panel2: "#141C34",
        line: "#222C4A",
        volt: "#4D7CFF",
        violet: "#8B5CF6",
        gold: "#FFD24A",
        muted: "#9AA6C4",
      },
      fontFamily: {
        display: ['"Oxanium"', "ui-sans-serif", "system-ui", "sans-serif"],
        body: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(77,124,255,.35), 0 12px 40px -12px rgba(77,124,255,.45)",
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } },
        fade: { from: { opacity: "0", transform: "translateY(6px)" }, to: { opacity: "1", transform: "none" } },
        shimmer: { from: { backgroundPosition: "200% 0" }, to: { backgroundPosition: "-200% 0" } },
      },
      animation: {
        rise: "rise .6s ease-out both",
        shimmer: "shimmer 1.8s linear infinite",
        fade: "fade .35s ease-out both",
      },
    },
  },
  plugins: [],
};
