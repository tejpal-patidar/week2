import forms from '@tailwindcss/forms'
import typography from '@tailwindcss/typography'
import sharedPreset from '../shared-ui/tailwind.preset.js'

/** @type {import('tailwindcss').Config} */
export default {
  presets: [sharedPreset],
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
    '../shared-ui/src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        hero: 'linear-gradient(135deg, #4f46e5 0%, #312e81 100%)',
      },
    },
  },
  plugins: [forms, typography],
}
