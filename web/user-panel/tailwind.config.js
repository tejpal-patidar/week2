import forms from '@tailwindcss/forms'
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
      spacing: {
        sidebar: '16rem',
      },
    },
  },
  plugins: [forms],
}
