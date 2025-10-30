/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
      "brand-1": "#0f1c61",
      "brand-2": "#0055a4",
      "brand-3": "#216bb0",
      "brand-4": "#deb408"
},
      spacing: {
      "spacing-1": "1px"
},
      fontFamily: {
        body: ['var(--font-body)'],
        heading: ['var(--font-heading)'],
      }
    },
  },
  plugins: [],
}
