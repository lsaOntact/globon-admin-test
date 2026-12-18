/** @type {import('tailwindcss').Config} */

// 디자인 토큰(src/styles/tokens.css)을 Tailwind 유틸리티로 노출.
// 기본 스케일과 충돌하지 않도록 spacing 은 "sp-", radius 는 "radius-" 접두사를 붙임.
const spacing = ["2", "4", "6", "8", "10", "12", "14", "16", "20", "24", "28"];

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          base05: "var(--surface-base-base05)",
          base03: "var(--surface-base-base03)",
          base02: "var(--surface-base-base02)",
          "state-default": "var(--surface-state-default)",
          "state-hover-subtle": "var(--surface-state-hover-subtle)",
        },
        border: {
          default: "var(--border-default)",
          medium: "var(--border-medium)",
        },
        "focus-ring": "var(--focus-ring)",
        text: {
          default: "var(--text-default)",
          secondary: "var(--text-secondary)",
          tertiary: "var(--text-tertiary)",
          "status-active": "var(--text-status-active)",
        },
        gm400: "var(--main-goldminer-solid-gm400)",
        "gwa-10": "var(--greyscale-opacity-gwa-10)",
        "gwa-15": "var(--greyscale-opacity-gwa-15)",
        "em400-20": "var(--emerald-opacity-em400-20)",
        sg400: "var(--sage-solid-sg400)",
        sb400: "var(--sonix-blue-solid-sb400)",
        sb500: "var(--sonix-blue-solid-sb500)",
        "btn-ghost-bg-gray-hover": "var(--button-ghost-bg-gray-hover)",
        "btn-ghost-text-gray": "var(--button-ghost-text-gray-default)",
        "btn-outlined-border-gray": "var(--button-outlined-border-gray)",
        "btn-outlined-text-gray": "var(--button-outlined-text-gray-default)",
      },
      spacing: {
        "sp-nano1": "var(--spacing-nano1)",
        ...Object.fromEntries(
          spacing.map((v) => [`sp-${v}`, `var(--spacing-${v})`])
        ),
      },
      borderRadius: {
        "radius-6": "var(--radius-6)",
        "radius-8": "var(--radius-8)",
        "radius-12": "var(--radius-12)",
        "radius-max": "var(--radius-max)",
      },
      fontFamily: {
        pretendard: "var(--font-family-base)",
      },
      // Figma 텍스트 스타일 (모두 line-height 1.5, letter-spacing 0)
      fontSize: {
        "title-14-bold": ["14px", { lineHeight: "1.5", fontWeight: "700" }],
        "body-14-medium": ["14px", { lineHeight: "1.5", fontWeight: "500" }],
        "body-13-regular": ["13px", { lineHeight: "1.5", fontWeight: "400" }],
        "body-13-medium": ["13px", { lineHeight: "1.5", fontWeight: "500" }],
        "subtitle-12-semibold": [
          "12px",
          { lineHeight: "1.5", fontWeight: "600" },
        ],
        "body-12-regular": ["12px", { lineHeight: "1.5", fontWeight: "400" }],
        "body-12-medium": ["12px", { lineHeight: "1.5", fontWeight: "500" }],
        "body-10-medium": ["10px", { lineHeight: "1.5", fontWeight: "500" }],
      },
    },
  },
  plugins: [],
};
