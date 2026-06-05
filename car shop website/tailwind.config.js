/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        "surface-tint": "#ffb4ab", "surface-container-highest": "#333632", "inverse-on-surface": "#2e312e",
        "outline": "#ae8783", "on-tertiary-fixed-variant": "#464747", "on-surface": "#e1e3dd",
        "error-container": "#93000a", "surface-dim": "#111411", "on-secondary-fixed-variant": "#004a75",
        "on-primary-container": "#5c0004", "inverse-primary": "#c00012", "primary-container": "#ff544a",
        "on-error": "#690005", "on-tertiary-fixed": "#1a1c1c", "secondary-fixed-dim": "#95ccff",
        "error": "#ffb4ab", "secondary-fixed": "#cde5ff", "surface-container-low": "#191c19",
        "secondary": "#95ccff", "primary-fixed": "#ffdad6", "on-surface-variant": "#e8bcb7",
        "surface-container": "#1d201d", "on-secondary": "#003352", "tertiary-container": "#909191",
        "surface-variant": "#333632", "on-secondary-fixed": "#001d32", "on-primary-fixed": "#410002",
        "background": "#111411", "surface-container-lowest": "#0c0f0c", "surface": "#111411",
        "tertiary-fixed-dim": "#c6c6c6", "secondary-container": "#04a8ff", "tertiary-fixed": "#e3e2e2",
        "on-primary-fixed-variant": "#93000b", "on-tertiary-container": "#282a2a", "primary-fixed-dim": "#ffb4ab",
        "inverse-surface": "#e1e3dd", "primary": "#ffb4ab", "on-tertiary": "#2f3131",
        "on-secondary-container": "#003a5d", "on-primary": "#690005", "surface-container-high": "#282b27",
        "surface-bright": "#373a36", "tertiary": "#c6c6c6", "outline-variant": "#5e3f3b",
        "on-background": "#e1e3dd", "on-error-container": "#ffdad6"
      },
      borderRadius: { DEFAULT: "0.25rem", lg: "0.5rem", xl: "0.75rem", full: "9999px" },
      spacing: {
        "margin-desktop": "64px", unit: "4px", "margin-mobile": "20px",
        "container-max": "1440px", gutter: "24px"
      },
      fontFamily: {
        "label-bold": ["Montserrat"], "display-lg": ["Rajdhani"], "body-lg": ["Montserrat"],
        "headline-lg": ["Rajdhani"], "technical-mono": ["Space Mono"], "headline-md": ["Rajdhani"],
        "headline-lg-mobile": ["Rajdhani"], "body-md": ["Montserrat"]
      },
      fontSize: {
        "label-bold": ["12px", { lineHeight: "1.0", letterSpacing: "0.1em", fontWeight: "700" }],
        "display-lg": ["72px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-lg": ["48px", { lineHeight: "1.2", fontWeight: "700" }],
        "technical-mono": ["14px", { lineHeight: "1.4", fontWeight: "400" }],
        "headline-md": ["24px", { lineHeight: "1.3", fontWeight: "600" }],
        "headline-lg-mobile": ["32px", { lineHeight: "1.2", fontWeight: "700" }],
        "body-md": ["16px", { lineHeight: "1.5", fontWeight: "400" }]
      }
    }
  },
  plugins: []
}
