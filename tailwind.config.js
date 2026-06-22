/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        neon: {
          purple: "#6C5CE7",
          cyan: "#00CEC9",
          pink: "#FF6B9D",
          yellow: "#FDCB6E",
        },
        bg: {
          dark1: "#1A1A2E",
          dark2: "#16213E",
          dark3: "#0F1626",
        },
      },
      fontFamily: {
        display: ['"ZCOOL KuaiLe"', '"Noto Sans SC"', "sans-serif"],
        sans: ['"Noto Sans SC"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 20px rgba(108, 92, 231, 0.6), 0 0 40px rgba(108, 92, 231, 0.3)",
        "neon-cyan": "0 0 20px rgba(0, 206, 201, 0.6), 0 0 40px rgba(0, 206, 201, 0.3)",
        "neon-pink": "0 0 20px rgba(255, 107, 157, 0.6), 0 0 40px rgba(255, 107, 157, 0.3)",
        "neon-yellow": "0 0 20px rgba(253, 203, 110, 0.6), 0 0 40px rgba(253, 203, 110, 0.3)",
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        pulse_glow: "pulse_glow 2s ease-in-out infinite",
        shake: "shake 0.5s ease-in-out",
        match_success: "match_success 0.6s ease-out forwards",
        card_appear: "card_appear 0.4s ease-out both",
        flash_overlay: "flash_overlay 0.8s ease-out forwards",
        bounce_in: "bounce_in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) both",
        danger_pulse: "danger_pulse 0.8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulse_glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(108, 92, 231, 0.6), 0 0 40px rgba(108, 92, 231, 0.3)" },
          "50%": { boxShadow: "0 0 30px rgba(108, 92, 231, 0.8), 0 0 60px rgba(108, 92, 231, 0.5)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "20%": { transform: "translateX(-8px) rotate(-2deg)" },
          "40%": { transform: "translateX(8px) rotate(2deg)" },
          "60%": { transform: "translateX(-6px) rotate(-1deg)" },
          "80%": { transform: "translateX(6px) rotate(1deg)" },
        },
        match_success: {
          "0%": { transform: "scale(1)", opacity: "1" },
          "30%": { transform: "scale(1.2)", opacity: "1" },
          "60%": { transform: "scale(1.3)", opacity: "0.8" },
          "100%": { transform: "scale(0)", opacity: "0" },
        },
        card_appear: {
          "0%": { transform: "scale(0.5) rotateY(90deg)", opacity: "0" },
          "100%": { transform: "scale(1) rotateY(0)", opacity: "1" },
        },
        flash_overlay: {
          "0%": { opacity: "0" },
          "30%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        bounce_in: {
          "0%": { transform: "scale(0.3)", opacity: "0" },
          "50%": { transform: "scale(1.05)" },
          "70%": { transform: "scale(0.9)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        danger_pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
      },
    },
  },
  plugins: [],
};
