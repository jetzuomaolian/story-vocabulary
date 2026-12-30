/** @type {import('tailwindcss').Config} */

import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // =====================================
      // 1. Colors
      // =====================================
      colors: {
        accent: "#0EA5E9",

        light: {
          primary: "#00288E",
          "on-primary": "#FFFFFF",
          "primary-container": "#1E40AF",
          "on-primary-container": "#FFFFFF",

          secondary: "#525C87",
          "on-secondary": "#FFFFFF",
          "secondary-container": "#EFEFFF",
          "on-secondary-container": "#173BAB",

          tertiary: "#611E00",
          "on-tertiary": "#FFFFFF",

          error: "#BA1A1A",
          "on-error": "#FFFFFF",

          background: "#FBF8FF",
          "on-background": "#1A1B22",

          surface: "#FBF8FF",
          "surface-container-lowest": "#FFFFFF",
          "surface-container-low": "#F4F2FC",
          "surface-container": "#EEEDF7",
          "surface-container-high": "#E8E7F1",

          "on-surface": "#1A1B22",
          "on-surface-variant": "#444653",

          outline: "#757684",
          "outline-variant": "#C4C5D5",

          "inverse-surface": "#2F3037",
          "inverse-on-surface": "#F1F0FA",
        },

        dark: {
          primary: "#B8C4FF",
          "on-primary": "#002584",
          "primary-container": "#1E40AF",
          "on-primary-container": "#A8B8FF",

          secondary: "#BBC4F6",
          "on-secondary": "#242E56",
          "secondary-container": "#3B446E",
          "on-secondary-container": "#A9B3E3",

          tertiary: "#FFB59A",
          "on-tertiary": "#5A1B00",

          error: "#FFB4AB",
          "on-error": "#690005",

          background: "#12131A",
          "on-background": "#E3E1EB",

          surface: "#12131A",
          "surface-container-lowest": "#0D0E14",
          "surface-container-low": "#1A1B22",
          "surface-container": "#1E1F26",
          "surface-container-high": "#282A31",

          "on-surface": "#E3E1EB",
          "on-surface-variant": "#C4C5D5",

          outline: "#8E909F",
          "outline-variant": "#444653",

          "inverse-surface": "#E3E1EB",
          "inverse-on-surface": "#2F3037",
        },
      },

      // =====================================
      // 2. Font Family
      // =====================================
      fontFamily: {
        sans: ["DM Sans", "Noto Sans SC", "sans-serif"],
        heading: ["DM Sans", "sans-serif"],
        chinese: ["Noto Sans SC", "sans-serif"],
        mono: ["Space Mono", "monospace"],
      },

      // =====================================
      // 3. Typography
      // =====================================
      fontSize: {
        "headline-lg": [
          "24px",
          {
            fontWeight: "700",
            lineHeight: "32px",
            letterSpacing: "-0.25px",
          },
        ],

        "headline-md": [
          "20px",
          {
            fontWeight: "600",
            lineHeight: "28px",
            letterSpacing: "-0.15px",
          },
        ],

        "title-lg": [
          "18px",
          {
            fontWeight: "600",
            lineHeight: "24px",
            letterSpacing: "0px",
          },
        ],

        "title-md": [
          "16px",
          {
            fontWeight: "600",
            lineHeight: "22px",
            letterSpacing: "0px",
          },
        ],

        "body-lg": [
          "15px",
          {
            fontWeight: "400",
            lineHeight: "22px",
            letterSpacing: "0px",
          },
        ],

        "body-md": [
          "14px",
          {
            fontWeight: "400",
            lineHeight: "20px",
            letterSpacing: "0px",
          },
        ],

        "body-sm": [
          "12px",
          {
            fontWeight: "400",
            lineHeight: "18px",
            letterSpacing: "0px",
          },
        ],

        "label-lg": [
          "14px",
          {
            fontWeight: "500",
            lineHeight: "20px",
            letterSpacing: "0.1px",
          },
        ],

        "label-md": [
          "12px",
          {
            fontWeight: "500",
            lineHeight: "16px",
            letterSpacing: "0.2px",
          },
        ],

        "label-sm": [
          "11px",
          {
            fontWeight: "500",
            lineHeight: "14px",
            letterSpacing: "0.3px",
          },
        ],

        "mono-sm": [
          "12px",
          {
            fontWeight: "400",
            lineHeight: "16px",
            letterSpacing: "0px",
          },
        ],
      },

      // =====================================
      // 4. Spacing
      // =====================================
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "40px",
        "page-margin": "24px",
      },

      // =====================================
      // 5. Border Radius
      // =====================================
      borderRadius: {
        sm: "6px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        full: "9999px",
      },

      // =====================================
      // 6. Motion
      // =====================================
      transitionDuration: {
        "state-change": "100ms",
        "surface-enter": "200ms",
      },

      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },

      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
      },

      // =====================================
      // 7. Layout
      // =====================================
      maxWidth: {
        page: "1280px",
      },
    },
  },
  plugins: [typography],
}satisfies Config;

