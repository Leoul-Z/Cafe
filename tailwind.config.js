/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        mobile: { max: "767px" },
      },
      colors: {
        paper: "#f5f4ef",
        ink: "#161615",
        cobalt: "#2342ff",
        "cobalt-soft": "#e1e7ff",
        muted: "#6b6963",
        tile: "#ecebe4",
      },
      fontFamily: {
        display: ["Archivo", "sans-serif"],
        section: ["Archivo", "sans-serif"],
        item: ["Archivo", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        price: ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        display: ["136px", { lineHeight: "118px", letterSpacing: "-0.04em", fontWeight: "900" }],
        section: ["40px", { lineHeight: "44px", letterSpacing: "-0.03em", fontWeight: "900" }],
        item: ["19px", { lineHeight: "24px", letterSpacing: "-0.015em", fontWeight: "700" }],
        price: ["16px", { lineHeight: "22px", letterSpacing: "-0.01em", fontWeight: "500" }],
        body: ["15px", { lineHeight: "23px", fontWeight: "400" }],
        mono: ["12px", { lineHeight: "16px", letterSpacing: "0.08em", fontWeight: "600" }],
      },
    },
  },
  plugins: [],
};
