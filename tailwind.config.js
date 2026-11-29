import flowbiteReact from "flowbite-react/plugin/tailwindcss";
const flowbite = require("flowbite/plugin");

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite-react/lib/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js",
    "./.flowbite-react/class-list.json",
    ".flowbite-react\\class-list.json"
  ],

  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1rem",
        lg: "2rem",
        xl: "3rem",
        "2xl": "4rem",
      },
    },

    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        bengali: ["Noto Sans Bengali", "sans-serif"],
      },

      screens: {
        xs: "480px",
      },

      colors: {
        /* ================= SUNSTAR GOLD & DARK PALETTE ================= */
        sunstar: {
          dark: "#0f1013",
          darker: "#090a0c",
          card: "#16181d",
          hover: "#1f2229",
          border: "#282c35",
          gold: "#f3c26b",
          goldHover: "#e5b255",
          goldLight: "#fbe6ba",
          goldDark: "#caa043",
        },

        /* ================= PRIMARY ================= */
        primary: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f3c26b",
          600: "#e5b255",
          700: "#caa043",
          800: "#92400e",
          900: "#78350f",
        },

        /* ================= SECONDARY ================= */
        secondary: {
          DEFAULT: "#16181d",
          hover: "#1f2229",
          light: "#282c35",
        },

        /* ================= TEXT ================= */
        text: {
          DEFAULT: "#f3f4f6",
          light: "#9ba1b0",
          muted: "#6b7280",

          dark: "#ffffff",
          "dark-light": "#d1d5db",

          gold: "#f3c26b",
          orange: "#f3c26b",
        },

        /* ================= HEADER ================= */
        header: {
          bg: "#0f1013",
          text: "#ffffff",
          hover: "#1f2229",
        },

        /* ================= FOOTER ================= */
        footer: {
          bg: "#090a0c",
          border: "#282c35",
          text: "#ffffff",
          muted: "#9ba1b0",
          hover: "#f3c26b",
        },

        /* ================= CARD ================= */
        card: {
          bg: "#16181d",
          hover: "#1f2229",
          border: "#282c35",

          "bg-dark": "#16181d",
          "hover-dark": "#1f2229",
          "border-dark": "#282c35",
        },

        /* ================= SIDEBAR ================= */
        "sidebar-bg": "#0f1013",
        "sidebar-text": "#ffffff",
        "sidebar-hover": "#1f2229",
        "sidebar-active": "#f3c26b",
        "sidebar-border": "#282c35",

        "sidebar-bg-dark": "#090a0c",
        "sidebar-text-dark": "#ffffff",
        "sidebar-hover-dark": "#1f2229",
        "sidebar-active-dark": "#f3c26b",
        "sidebar-border-dark": "#282c35",

        /* ================= NAVBAR ================= */
        "navbar-bg": "#16181d",
        "navbar-text": "#ffffff",
        "navbar-border": "#282c35",
        "navbar-hover": "#1f2229",

        "navbar-bg-dark": "#16181d",
        "navbar-text-dark": "#ffffff",
        "navbar-border-dark": "#282c35",
        "navbar-hover-dark": "#1f2229",

        /* ================= BUTTON ================= */
        button: {
          primary: "#f3c26b",
          "primary-hover": "#e5b255",

          secondary: "#16181d",
          "secondary-hover": "#1f2229",

          light: "#ffffff",
          "light-dark": "#0f1013",

          success: "#16a34a",
          "success-hover": "#15803d",

          danger: "#dc2626",
          "danger-hover": "#b91c1c",
        },

        /* ================= STATUS ================= */
        success: "#16a34a",
        "success-hover": "#15803d",

        warning: "#f59e0b",
        "warning-hover": "#d97706",

        danger: "#ef4444",
        "danger-hover": "#dc2626",

        info: "#0ea5e9",
        "info-hover": "#0284c7",

        /* ================= BREAKING NEWS ================= */
        breaking: {
          bg: "#bb1919",
          text: "#ffffff",
        },

        /* ================= NEWS CATEGORY COLORS ================= */
        category: {
          national: "#bb1919",
          world: "#404040",
          politics: "#8b0000",
          sports: "#ffd230",
          business: "#0066cc",
          technology: "#7fba00",
          entertainment: "#8f1f63",
          health: "#16a34a",
          education: "#2563eb",
        },
      },

      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,.08)",
        article: "0 2px 8px rgba(0,0,0,.12)",
        header: "0 2px 6px rgba(0,0,0,.15)",
      },

      borderRadius: {
        card: "12px",
      },

      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },

      transitionDuration: {
        400: "400ms",
      },
    },
  },

  plugins: [flowbite, flowbiteReact],
};
