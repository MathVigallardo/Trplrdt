/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'status-available': '#10b981',
        'status-ongoing': '#3b82f6',
        'status-ending': '#f59e0b',
        'status-ended': '#ef4444',
        'status-no-end': '#6b7280',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}