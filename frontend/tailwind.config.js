import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
    "pastel",
    "cyberpunk",
    "luxury",
    "dracula",
    "forest",
    "synthwave",
    "valentine",
    "halloween",
    "garden",
    "lofi",
    "wireframe",
    "aqua",
    "night",
    "autumn",
    "business",
    "acid",
    "lemonade",
    "coffee",
    "winter",
    "retro",
    ],
  },
}

