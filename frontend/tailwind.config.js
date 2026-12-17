import plugin from "tailwindcss/plugin";

/**
 * Design tokens.
 *
 * The storefront keeps its own palette (ink / brand / sand) and the admin panel
 * brings a second, shadcn-style palette. Both live in CSS variables so the two
 * UIs can share one set of Tailwind class names without fighting:
 * - storefront -> the literal values below (the admin variables are unset, so
 *   every `var(--ui-*, <fallback>)` resolves to the storefront value);
 * - admin panel -> `src/app/admin/admin.css` sets the `--ui-*` variables on
 *   `body:has([data-admin-shell])`, which leaves the storefront untouched.
 */
const token = (name) => `rgb(var(--ui-${name}) / <alpha-value>)`;

/** shadcn/radix enter & exit animations, used by the admin popover and calendar. */
const twAnimate = plugin(({ addUtilities }) => {
  addUtilities({
    "@keyframes enter": {
      from: {
        opacity: "var(--tw-enter-opacity, 0)",
        transform:
          "translate3d(var(--tw-enter-translate-x,0), var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1), var(--tw-enter-scale,1), var(--tw-enter-scale,1))",
      },
    },
    "@keyframes exit": {
      to: {
        opacity: "var(--tw-exit-opacity,0)",
        transform:
          "translate3d(var(--tw-exit-translate-x,0), var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1), var(--tw-exit-scale,1), var(--tw-exit-scale,1))",
      },
    },
    ".animate-in": {
      animationName: "enter",
      animationDuration: "var(--tw-duration,150ms)",
      animationTimingFunction: "var(--tw-easing,cubic-bezier(0.4,0,0.2,1))",
      animationFillMode: "both",
    },
    ".animate-out": {
      animationName: "exit",
      animationDuration: "var(--tw-duration,150ms)",
      animationTimingFunction: "var(--tw-easing,cubic-bezier(0.4,0,0.2,1))",
      animationFillMode: "both",
    },
    ".fade-in-0": { "--tw-enter-opacity": "0" },
    ".fade-out-0": { "--tw-exit-opacity": "0" },
    ".zoom-in-90": { "--tw-enter-scale": ".9" },
    ".zoom-in-95": { "--tw-enter-scale": ".95" },
    ".zoom-out-95": { "--tw-exit-scale": ".95" },
    ".slide-in-from-top-2": { "--tw-enter-translate-y": "-0.5rem" },
    ".slide-in-from-bottom-2": { "--tw-enter-translate-y": "0.5rem" },
    ".slide-in-from-left-2": { "--tw-enter-translate-x": "-0.5rem" },
    ".slide-in-from-right-2": { "--tw-enter-translate-x": "0.5rem" },
    ".slide-in-from-left-52": { "--tw-enter-translate-x": "-13rem" },
    ".slide-in-from-right-52": { "--tw-enter-translate-x": "13rem" },
    ".slide-out-to-left-52": { "--tw-exit-translate-x": "-13rem" },
    ".slide-out-to-right-52": { "--tw-exit-translate-x": "13rem" },
  });
});

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
    "./src/context/**/*.{js,jsx,ts,tsx}",
    "./src/lib/**/*.{js,jsx,ts,tsx}",
    "./src/data/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--ui-font-sans, var(--font-sans))",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "var(--ui-font-display, var(--font-display))",
          "ui-serif",
          "Georgia",
          "serif",
        ],
      },
      colors: {
        ink: {
          DEFAULT: "#0D1F26",
          800: "#12313C",
          700: "#1B4351",
          600: "#2C5E6E",
          500: "#4A7C8B",
        },
        brand: {
          50: "#FFF8EA",
          100: "#FFEFCD",
          400: "#FBBF24",
          500: "#F59E0B",
          600: "#D97706",
          700: "#B45309",
          // The storefront only uses the numbered shades; the flat `brand` colour
          // and its foreground belong to the admin panel.
          DEFAULT: token("brand"),
          foreground: token("brand-foreground"),
        },
        sand: {
          50: "#FAF9F6",
          100: "#F3F1EB",
        },
        // Admin-panel palette. Every value is driven by a CSS variable that only
        // exists inside the admin scope, so these classes never affect the
        // storefront.
        background: token("background"),
        foreground: token("foreground"),
        card: token("card"),
        "card-foreground": token("card-foreground"),
        popover: token("popover"),
        "popover-foreground": token("popover-foreground"),
        primary: token("primary"),
        "primary-foreground": token("primary-foreground"),
        secondary: token("secondary"),
        "secondary-foreground": token("secondary-foreground"),
        muted: token("muted"),
        "muted-foreground": token("muted-foreground"),
        accent: token("accent"),
        "accent-foreground": token("accent-foreground"),
        destructive: token("destructive"),
        "destructive-foreground": token("destructive-foreground"),
        border: token("border"),
        input: token("input"),
        ring: token("ring"),
        sale: token("sale"),
        "sale-foreground": token("sale-foreground"),
        sky: token("sky"),
        lavender: token("lavender"),
        tile: token("tile"),
        success: token("success"),
        "hero-dark": token("hero-dark"),
        "chart-1": "#f54900",
        "chart-2": "#009689",
        "chart-3": "#104e64",
        "chart-4": "#ffb900",
        "chart-5": "#fe9a00",
        sidebar: "#f8fafc",
        "sidebar-foreground": "#020618",
        "sidebar-primary": "#0f172b",
        "sidebar-primary-foreground": "#f8fafc",
        "sidebar-accent": "#f1f5f9",
        "sidebar-accent-foreground": "#0f172b",
        "sidebar-border": "#e2e8f0",
        "sidebar-ring": "#90a1b9",
      },
      borderColor: {
        DEFAULT: "var(--ui-border-color, currentColor)",
      },
      ringOffsetColor: {
        background: "rgb(var(--ui-background, 255 255 255))",
      },
      // The fallbacks are Tailwind's own defaults, so the storefront keeps the
      // exact radii it had before the admin panel was added.
      borderRadius: {
        DEFAULT: "var(--ui-radius, 0.25rem)",
        sm: "var(--ui-radius-sm, 0.125rem)",
        md: "var(--ui-radius-md, 0.375rem)",
        lg: "var(--ui-radius-lg, 0.5rem)",
        xl: "var(--ui-radius-xl, 0.75rem)",
        "2xl": "var(--ui-radius-2xl, 1rem)",
        "3xl": "var(--ui-radius-3xl, 1.5rem)",
        "4xl": "var(--ui-radius-4xl, 2rem)",
      },
      backgroundImage: {
        "Body-Room-Img": "url(/images/body/Room.jpg)",
        "Body-LivingRoom-Img": "url(/images/body/LivingRoom.jpg)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        card: "var(--ui-shadow-card, 0 1px 2px rgba(13,31,38,.05), 0 12px 28px -14px rgba(13,31,38,.22))",
        pop: "0 18px 40px -12px rgba(13,31,38,.28)",
        lift: "var(--ui-shadow-lift, 0 12px 28px -10px rgb(15 17 47 / 25%))",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up .5s ease-out both",
        marquee: "marquee 26s linear infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
      },
    },
  },
  plugins: [twAnimate],
};
