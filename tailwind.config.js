
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    // This line tells Tailwind to scan all .js, .ts, .jsx, and .tsx files
    // in the src/ directory for class names to include in the build.
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  // This is the daisyUI plugin configuration.
  // It's required for the 'purple' theme and other daisyUI components.

  plugins: [require("daisyui")],

  // Configure daisyUI themes here.
  daisyui: {
    themes: ["cupcake", "dark", "synthwave", "retro", "dracula", "night", "winter"],
    // You can also add your preferred theme here
    // themes: ["synthwave", "dracula"],
  },
};