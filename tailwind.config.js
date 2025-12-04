module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0b0b0d",
        accentFrom: "#7c5cff",
        accentTo: "#4cc6f0",
        glass: "rgba(255,255,255,0.06)"
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(60% 40% at 10% 10%, rgba(124,92,255,0.12), transparent 15%), radial-gradient(50% 30% at 90% 80%, rgba(76,198,240,0.08), transparent 20%)'
      }
    },
  },
  plugins: [],
}
