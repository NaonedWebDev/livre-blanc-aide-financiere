module.exports = {
  content: [
    './src/**/*.{html,js,mjs,ts}',
    './scripts/**/*.{js,mjs,ts}'
  ],
  theme: {
    extend: {
      colors: {
        navy: '#111827',
        brand: {
          yellow: '#facc15',
          blue: '#3b82f6',
          teal: '#2a9d8f',
          orange: '#f97316',
          red: '#ef4444',
          purple: '#a855f7'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Arial', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 30px rgba(15, 23, 42, 0.08)'
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
}
